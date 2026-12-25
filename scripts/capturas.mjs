#!/usr/bin/env node
/**
 * Genera recortes de documentos oficiales (PDF) con el fragmento citado resaltado.
 *
 *   npm run capturas -- <slug> [<slug>…]   → hitos con `documento.url` sin imagen
 *   npm run capturas -- <slug> --forzar     → los regenera aunque ya existan
 *
 * En el frontmatter del caso, cada hito puede llevar:
 *
 *   documento:
 *     url: https://…/documento.pdf   # PDF oficial (BOE, Diario de Sesiones, La Moncloa, CSN…)
 *     buscar: ['fragmento literal']   # lo que se resalta; por defecto, la cita del hito
 *     incluir: ['frase de contexto']  # opcional: entra en el recorte sin resaltar
 *     escaneado:                      # solo para PDF sin capa de texto (en lugar de `buscar`)
 *       pagina: 2
 *       recorte: [x0, y0, x1, y1]     # puntos PDF desde la esquina superior izquierda
 *       resaltar: [[x0, y0, x1, y1]]
 *
 * El script descarga el PDF (o su copia en Web Archive si el original no responde),
 * localiza los fragmentos, dibuja la página, resalta el texto, recorta la zona y
 * escribe en el caso `imagen`, `pagina` y `sha256`. La búsqueda ignora espacios,
 * signos y mayúsculas, porque la extracción de texto de los PDF parte palabras.
 *
 * Solo documentos de organismos oficiales o documentos públicos de los partidos
 * (programas, ponencias, códigos éticos): nunca capturas de prensa.
 *
 * Tuits: un hito cuya fuente es un tuit de la cuenta del propio político puede llevar
 * `tuit: {}`. El script abre el visor de inserción de X (sin sesión) en un Chromium sin
 * interfaz, recorta la tarjeta y escribe `imagen` y `capturado`. Busca el navegador en
 * CHROME, en la caché de Playwright (~/.cache/ms-playwright) o en las rutas habituales.
 */
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { createRequire } from 'node:module';
import { parseDocument } from 'yaml';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const DIR_CASOS = 'src/content/casos';
const DIR_MATERIAL = 'investigacion/material';
const DIR_PRUEBAS = 'src/assets/pruebas';
const ESCALA = 2; // píxeles por punto PDF
const MARGEN_X = 14; // puntos a los lados de lo que se recorta
const MARGEN_Y = 6; // arriba y abajo cuando no hay línea vecina (si la hay, se corta a medio camino)
const SEPARACION = 12; // puntos entre los trozos de una cita que sigue en la otra columna
const RESALTE = 'rgba(255, 214, 0, 0.45)';
const UA = { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36' };

const require = createRequire(import.meta.url);
const PDFJS = path.dirname(require.resolve('pdfjs-dist/package.json'));

const args = process.argv.slice(2);
const forzar = args.includes('--forzar');
const slugs = args.filter(a => !a.startsWith('--'));
if (!slugs.length) {
	console.error('Uso: npm run capturas -- <slug> [--forzar]');
	process.exit(1);
}

/** Solo letras y números, en minúscula: así "nucl ear" y "nuclear" coinciden. */
const normalizar = s => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

async function descargar(url) {
	const intentos = [url, `https://web.archive.org/web/2id_/${url}`];
	for (const u of intentos) {
		try {
			const res = await fetch(u, { headers: UA, redirect: 'follow' });
			const buf = Buffer.from(await res.arrayBuffer());
			if (res.ok && buf.subarray(0, 5).toString() === '%PDF-') return { buf, desde: u };
		} catch {
			// se prueba la siguiente opción
		}
	}
	// Último recurso: copia descargada a mano en investigacion/material/ con el mismo nombre de archivo
	// (psoe.es y otras webs bloquean a veces la descarga automática). La huella SHA-256 permite comprobarla.
	const nombre = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '');
	const locales = (await fs.readdir(DIR_MATERIAL, { recursive: true }).catch(() => [])).filter(f => path.basename(f) === nombre);
	for (const f of locales) {
		const buf = await fs.readFile(path.join(DIR_MATERIAL, f));
		if (buf.subarray(0, 5).toString() === '%PDF-') return { buf, desde: `local:${f}` };
	}
	throw new Error(`no se pudo descargar un PDF de ${url}`);
}

/** URL de la copia más reciente en Web Archive, si existe (índice CDX: más fiable que la API de disponibilidad). */
async function copiaArchivada(url) {
	try {
		const cdx = `https://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(url)}&output=json&filter=statuscode:200&limit=-1&fl=timestamp,original`;
		const filas = await (await fetch(cdx, { headers: UA })).json();
		const [ts, original] = filas[1] ?? [];
		return ts ? `https://web.archive.org/web/${ts}/${original}` : undefined;
	} catch {
		return undefined;
	}
}

/**
 * Texto de la página como lista de caracteres significativos, cada uno con el
 * elemento de texto de pdf.js y su posición dentro de él.
 */
async function caracteres(pagina) {
	const { items } = await pagina.getTextContent();
	const chars = [];
	items.forEach((item, i) => {
		if (!item.str) return;
		[...item.str].forEach((c, pos) => {
			const n = normalizar(c);
			for (const ch of n) chars.push({ ch, item: i, pos });
		});
	});
	return { items, chars, texto: chars.map(c => c.ch).join('') };
}

const medidor = createCanvas(1, 1).getContext('2d');
medidor.font = '100px "Liberation Serif", serif';

/**
 * Borde izquierdo de cada carácter de un elemento de texto (y su final), en fracción de su
 * ancho. Se mide con una letra proporcional, como hace pdf.js para seleccionar texto, para no
 * dar a una «i» el mismo ancho que a una «M» (el resalte se desplazaba en las líneas largas).
 */
function fracciones(str) {
	const letras = [...str];
	const total = medidor.measureText(str).width;
	if (!total) return [...letras.keys(), letras.length].map(k => k / (letras.length || 1));
	let prefijo = '';
	return [0, ...letras.map(c => medidor.measureText((prefijo += c)).width / total)];
}

/** Rectángulos (en puntos PDF) que ocupa un tramo de caracteres. */
function rectangulos({ items, chars }, inicio, fin) {
	const porItem = new Map();
	for (let k = inicio; k < fin; k++) {
		const { item, pos } = chars[k];
		const r = porItem.get(item) ?? { desde: pos, hasta: pos };
		r.desde = Math.min(r.desde, pos);
		r.hasta = Math.max(r.hasta, pos);
		porItem.set(item, r);
	}
	return [...porItem].map(([i, { desde, hasta }]) => {
		const it = items[i];
		const [, , c, d, e, f] = it.transform;
		const alto = Math.hypot(c, d) || it.height || 10;
		const borde = fracciones(it.str);
		return {
			x0: e + it.width * borde[desde],
			x1: e + it.width * borde[hasta + 1],
			y0: f - alto * 0.25,
			y1: f + alto * 0.9,
			base: f,
			alto,
		};
	});
}

/** Une los rectángulos de una misma línea en una sola franja (sin huecos en comas o palabras partidas). */
function unirPorLinea(rects) {
	const lineas = [];
	for (const r of rects) {
		const l = lineas.find(l => Math.abs(l.base - r.base) < Math.max(2, r.alto * 0.3));
		if (!l) lineas.push({ ...r });
		else Object.assign(l, { x0: Math.min(l.x0, r.x0), x1: Math.max(l.x1, r.x1), y0: Math.min(l.y0, r.y0), y1: Math.max(l.y1, r.y1), alto: Math.max(l.alto, r.alto) });
	}
	return lineas;
}

/**
 * Límites horizontales de la columna de texto de lo que se muestra: crecen desde la zona con
 * las líneas cercanas que se solapan con ella o quedan a menos de un espacio. En una página a
 * dos columnas, la otra queda fuera del recorte y sus líneas, que pueden ir a otra altura (en
 * los Diarios de Sesiones de Navarra, a media línea), no cortan la cita; con una sola columna,
 * es todo su ancho.
 */
function columna(items, zona) {
	const alto = Math.max(...zona.map(z => z.alto));
	const arriba = Math.max(...zona.map(z => z.base)) + 3 * alto;
	const abajo = Math.min(...zona.map(z => z.base)) - 3 * alto;
	const cerca = items
		.filter(i => i.transform[5] <= arriba && i.transform[5] >= abajo)
		.map(i => [i.transform[4], i.transform[4] + i.width]);
	const holgura = alto * 0.8; // más que un espacio entre palabras, menos que el hueco entre columnas
	let x0 = Math.min(...zona.map(z => z.x0));
	let x1 = Math.max(...zona.map(z => z.x1));
	for (let crece = true; crece; ) {
		crece = false;
		for (const [a, b] of cerca) {
			if (a <= x1 + holgura && b >= x0 - holgura && (a < x0 || b > x1)) {
				[x0, x1] = [Math.min(x0, a), Math.max(x1, b)];
				crece = true;
			}
		}
	}
	return { x0, x1 };
}

/** Busca todos los fragmentos; devuelve la primera página donde aparecen todos. */
async function localizar(pdf, buscar, incluir) {
	for (let n = 1; n <= pdf.numPages; n++) {
		const pagina = await pdf.getPage(n);
		const t = await caracteres(pagina);
		const encontrar = frag => {
			const aguja = normalizar(frag);
			const i = t.texto.indexOf(aguja);
			return i < 0 ? null : rectangulos(t, i, i + aguja.length);
		};
		const resaltes = buscar.map(encontrar);
		if (resaltes.some(r => !r)) continue;
		const contexto = incluir.map(encontrar).filter(Boolean);
		const conTexto = t.items.filter(i => i.str.trim());
		// Una parte por cada columna que toca lo que se muestra: una cita que sigue en la otra
		// columna sale en dos trozos, en orden de lectura, en lugar de la página entera.
		let partes = [];
		for (const [tipo, rects] of [['resaltes', resaltes.flat()], ['contexto', contexto.flat()]]) {
			for (const r of rects) {
				const { x0, x1 } = columna(conTexto, [r]);
				partes.push({ xMin: x0, xMax: x1, resaltes: tipo === 'resaltes' ? [r] : [], contexto: tipo === 'contexto' ? [r] : [] });
			}
		}
		// Se unen las que se solapan (una línea a todo el ancho junta las dos columnas).
		for (let unidas = true; unidas; ) {
			unidas = false;
			const juntas = [];
			for (const p of partes) {
				const q = juntas.find(q => p.xMin < q.xMax && p.xMax > q.xMin);
				if (!q) juntas.push(p);
				else {
					Object.assign(q, { xMin: Math.min(q.xMin, p.xMin), xMax: Math.max(q.xMax, p.xMax) });
					q.resaltes.push(...p.resaltes);
					q.contexto.push(...p.contexto);
					unidas = true;
				}
			}
			partes = juntas;
		}
		return {
			n,
			pagina,
			partes: partes
				.sort((a, b) => a.xMin - b.xMin)
				.map(p => ({
					...p,
					resaltes: unirPorLinea(p.resaltes),
					// Solo las líneas de esa columna sirven para cortar entre líneas.
					lineas: conTexto
						.filter(i => i.transform[4] < p.xMax && i.transform[4] + i.width > p.xMin)
						.map(i => ({ base: i.transform[5], alto: Math.hypot(i.transform[2], i.transform[3]) || i.height || 10 })),
				})),
		};
	}
	return null;
}

/** Parte superior e inferior aproximadas de los glifos de una línea (coordenadas PDF, y hacia arriba). */
const techo = l => l.base + l.alto * 0.78;
const suelo = l => l.base - l.alto * 0.22;

/**
 * Límites verticales del recorte (coordenadas PDF): a medio camino entre lo que se
 * muestra y la línea vecina, para no cortar ninguna línea por la mitad, y como mucho a
 * MARGEN_Y de lo que se muestra.
 */
function limitesVerticales(zona, lineas) {
	const arriba = Math.max(...zona.map(techo));
	const abajo = Math.min(...zona.map(suelo));
	const baseArriba = Math.max(...zona.map(z => z.base));
	const baseAbajo = Math.min(...zona.map(z => z.base));
	const encima = lineas.filter(l => l.base > baseArriba + 1).sort((a, b) => a.base - b.base)[0];
	const debajo = lineas.filter(l => l.base < baseAbajo - 1).sort((a, b) => b.base - a.base)[0];
	// Si la línea vecina está lejos (una cabecera, un cambio de apartado), basta el margen fijo.
	return {
		top: encima ? Math.min((arriba + suelo(encima)) / 2, arriba + MARGEN_Y) : arriba + MARGEN_Y,
		bottom: debajo ? Math.max((abajo + techo(debajo)) / 2, abajo - MARGEN_Y) : abajo - MARGEN_Y,
	};
}

async function recortar({ pagina, partes }) {
	const viewport = pagina.getViewport({ scale: ESCALA });
	const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
	const ctx = canvas.getContext('2d');
	ctx.fillStyle = '#fff';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	await pagina.render({ canvasContext: ctx, viewport, canvas }).promise;

	const aPixeles = r => {
		const [a, b, c, d] = viewport.convertToViewportRectangle([r.x0, r.y0, r.x1, r.y1]);
		return { x: Math.min(a, c), y: Math.min(b, d), w: Math.abs(c - a), h: Math.abs(d - b) };
	};

	ctx.save();
	ctx.globalCompositeOperation = 'multiply';
	ctx.fillStyle = RESALTE;
	for (const r of partes.flatMap(p => p.resaltes).map(aPixeles)) ctx.fillRect(r.x - 2, r.y - 1, r.w + 4, r.h + 2);
	ctx.restore();

	const mx = MARGEN_X * ESCALA;
	const trozos = partes.map(({ resaltes, contexto, lineas, xMin, xMax }) => {
		const zonaPdf = [...resaltes, ...contexto];
		const zona = zonaPdf.map(aPixeles);
		const [cx0] = viewport.convertToViewportPoint(xMin, 0);
		const [cx1] = viewport.convertToViewportPoint(xMax, 0);
		const { top, bottom } = limitesVerticales(zonaPdf, lineas);
		const [, yTop] = viewport.convertToViewportPoint(0, top);
		const [, yBottom] = viewport.convertToViewportPoint(0, bottom);
		const x = Math.max(0, Math.floor(Math.min(cx0, ...zona.map(r => r.x)) - mx));
		const y = Math.max(0, Math.floor(Math.min(yTop, yBottom)));
		const x2 = Math.min(canvas.width, Math.ceil(Math.max(cx1, ...zona.map(r => r.x + r.w)) + mx));
		const y2 = Math.min(canvas.height, Math.ceil(Math.max(yTop, yBottom)));
		return { x, y, w: x2 - x, h: y2 - y };
	});

	// Los trozos de una cita partida entre columnas, uno debajo de otro y separados por una línea fina.
	const separacion = SEPARACION * ESCALA;
	const ancho = Math.max(...trozos.map(t => t.w));
	const alto = trozos.reduce((s, t) => s + t.h, 0) + separacion * (trozos.length - 1);
	const salida = createCanvas(ancho, alto);
	const sctx = salida.getContext('2d');
	sctx.fillStyle = '#fff';
	sctx.fillRect(0, 0, ancho, alto);
	let arriba = 0;
	trozos.forEach((t, i) => {
		if (i) {
			sctx.fillStyle = '#c8c8c8';
			sctx.fillRect(0, arriba - Math.round(separacion / 2), ancho, 1);
		}
		sctx.drawImage(canvas, t.x, t.y, t.w, t.h, 0, arriba, t.w, t.h);
		arriba += t.h + separacion;
	});
	return salida.encode('png');
}

/**
 * PDF escaneado (imágenes sin capa de texto): no hay nada que buscar, así que el
 * recorte y los resaltes se indican a mano en `documento.escaneado`, en puntos PDF
 * medidos desde la esquina superior izquierda de la página.
 */
async function recortarEscaneado(pagina, { recorte, resaltar = [] }) {
	const viewport = pagina.getViewport({ scale: ESCALA });
	const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
	const ctx = canvas.getContext('2d');
	ctx.fillStyle = '#fff';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	await pagina.render({ canvasContext: ctx, viewport, canvas }).promise;

	const px = ([x0, y0, x1, y1]) => ({ x: x0 * ESCALA, y: y0 * ESCALA, w: (x1 - x0) * ESCALA, h: (y1 - y0) * ESCALA });
	ctx.save();
	ctx.globalCompositeOperation = 'multiply';
	ctx.fillStyle = RESALTE;
	for (const r of resaltar.map(px)) ctx.fillRect(r.x, r.y, r.w, r.h);
	ctx.restore();

	const c = px(recorte);
	const x = Math.max(0, Math.floor(c.x));
	const y = Math.max(0, Math.floor(c.y));
	const x2 = Math.min(canvas.width, Math.ceil(c.x + c.w));
	const y2 = Math.min(canvas.height, Math.ceil(c.y + c.h));
	const salida = createCanvas(x2 - x, y2 - y);
	salida.getContext('2d').drawImage(canvas, x, y, x2 - x, y2 - y, 0, 0, x2 - x, y2 - y);
	return salida.encode('png');
}

async function procesarHito(slug, yamlDoc, nodo, etiqueta) {
	const documento = nodo.get('documento', true);
	if (!documento) return false;
	const datos = nodo.toJS(yamlDoc);
	const doc = datos.documento;
	if (doc.imagen && !forzar) {
		console.log(`· ${slug} / ${etiqueta}: ya tiene recorte (usa --forzar para regenerarlo)`);
		return false;
	}
	const escaneado = doc.escaneado;
	const buscar = escaneado ? [] : (doc.buscar ?? (datos.cita ? [datos.cita] : null));
	if (!buscar) throw new Error(`${etiqueta}: un hito sin cita necesita \`documento.buscar\``);

	const { buf, desde } = await descargar(doc.url);
	const pdf = await getDocument({
		data: new Uint8Array(buf),
		standardFontDataUrl: path.join(PDFJS, 'standard_fonts/'),
		cMapUrl: path.join(PDFJS, 'cmaps/'),
		cMapPacked: true,
		// Sin esto, las imágenes JPEG 2000 de algunos escaneados (Consejo de la UE) salen en blanco.
		wasmUrl: path.join(PDFJS, 'wasm/'),
		verbosity: 0,
	}).promise;
	let zona, png;
	if (escaneado) {
		if (escaneado.pagina > pdf.numPages) throw new Error(`${etiqueta}: el PDF solo tiene ${pdf.numPages} páginas`);
		zona = { n: escaneado.pagina };
		png = await recortarEscaneado(await pdf.getPage(escaneado.pagina), escaneado);
	} else {
		zona = await localizar(pdf, buscar, doc.incluir ?? []);
		if (!zona) throw new Error(`${etiqueta}: no se encuentra el texto en ${doc.url}`);
		png = await recortar(zona);
	}
	// Nombre derivado del contenido: reordenar la cronología no puede pisar otro recorte.
	const clave = crypto
		.createHash('sha1')
		.update(JSON.stringify(escaneado ? [doc.url, escaneado] : [doc.url, buscar, doc.incluir ?? []]))
		.digest('hex')
		.slice(0, 12);
	const ruta = path.join(DIR_PRUEBAS, slug, `${clave}.webp`);
	await fs.mkdir(path.dirname(ruta), { recursive: true });
	await fs.writeFile(ruta, await comprimir(png));

	documento.set('imagen', path.relative(DIR_CASOS, ruta));
	documento.set('pagina', zona.n);
	documento.set('sha256', crypto.createHash('sha256').update(buf).digest('hex'));
	const archivo = doc.archivo ?? (await copiaArchivada(doc.url));
	if (archivo) documento.set('archivo', archivo);
	else console.log(`  aviso: ${etiqueta} sin copia en Web Archive; guárdala en https://web.archive.org/save/${doc.url}`);
	const origen = desde === doc.url ? '' : desde.startsWith('local:') ? ` (copia local ${desde.slice(6)})` : ` (desde Web Archive)`;
	console.log(`✓ ${slug} / ${etiqueta}: página ${zona.n}${origen} → ${ruta}`);
	return true;
}

/**
 * WebP sin pérdida: los mismos píxeles que el PNG de origen (son pruebas) en menos de la mitad de espacio.
 * Nunca `nearLossless` ni WebP con pérdida: cambian píxeles y Astro vuelve a comprimir las variantes.
 */
const comprimir = img => sharp(img).webp({ lossless: true, effort: 6 }).toBuffer();

const RE_TUIT = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/(\w+)\/status\/(\d+)/;

/** Chromium sin interfaz: variable CHROME, caché de Playwright o instalación del sistema. */
async function navegador() {
	if (process.env.CHROME) return process.env.CHROME;
	const cache = path.join(os.homedir(), '.cache/ms-playwright');
	const dirs = (await fs.readdir(cache).catch(() => []))
		.filter(d => d.startsWith('chromium_headless_shell-'))
		.sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
	for (const d of dirs) {
		const ruta = path.join(cache, d, 'chrome-headless-shell-linux64/chrome-headless-shell');
		if (existsSync(ruta)) return ruta;
	}
	const sistema = ['/opt/google/chrome/chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome'];
	const encontrado = sistema.find(r => existsSync(r));
	if (!encontrado) throw new Error('no hay Chromium: instala uno con `npx playwright install chromium-headless-shell` o define CHROME');
	return encontrado;
}

async function procesarTuit(slug, nodo, etiqueta) {
	const tuit = nodo.get('tuit', true);
	if (!tuit) return false;
	if (tuit.get?.('imagen') && !forzar) {
		console.log(`· ${slug} / ${etiqueta}: ya tiene captura del tuit (usa --forzar para regenerarla)`);
		return false;
	}
	const url = nodo.getIn(['fuente', 'url']);
	const m = RE_TUIT.exec(url ?? '');
	if (!m) throw new Error(`${etiqueta}: \`tuit\` necesita que la fuente sea un tuit`);
	const id = m[2];
	const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'tuit-'));
	const bruto = path.join(tmp, 'tuit.png');
	try {
		// Visor oficial de inserción, sin sesión ni seguimiento; la hora, en la de Madrid.
		const visor = `https://platform.twitter.com/embed/Tweet.html?id=${id}&lang=es&dnt=true&theme=light&hideThread=true`;
		await promisify(execFile)(
			await navegador(),
			['--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=550,1600',
				'--virtual-time-budget=15000', '--lang=es-ES', `--user-data-dir=${path.join(tmp, 'perfil')}`, `--screenshot=${bruto}`, visor],
			{ env: { ...process.env, TZ: 'Europe/Madrid' }, timeout: 60_000 },
		);
		const { data, info } = await sharp(bruto).trim({ background: '#ffffff', threshold: 8 }).toBuffer({ resolveWithObject: true });
		// Un tuit borrado o un fallo de carga deja una página casi vacía.
		if (info.height < 300) throw new Error(`${etiqueta}: el visor de X no muestra el tuit ${id} (¿borrado?); usa la copia de Web Archive`);
		const ruta = path.join(DIR_PRUEBAS, slug, `tuit-${id}.webp`);
		await fs.mkdir(path.dirname(ruta), { recursive: true });
		await fs.writeFile(ruta, await comprimir(data));
		nodo.set('tuit', { imagen: path.relative(DIR_CASOS, ruta), capturado: new Date().toISOString().slice(0, 10) });
		console.log(`✓ ${slug} / ${etiqueta}: tuit ${id} → ${ruta}`);
		return true;
	} finally {
		await fs.rm(tmp, { recursive: true, force: true });
	}
}

for (const slug of slugs) {
	const ruta = path.join(DIR_CASOS, `${slug}.mdx`);
	const texto = await fs.readFile(ruta, 'utf8');
	const m = texto.match(/^---\n([\s\S]*?)\n---\n/);
	if (!m) throw new Error(`${ruta}: sin frontmatter`);
	const doc = parseDocument(m[1]);

	const hitos = [
		['antes', doc.get('antes', true)],
		['despues', doc.get('despues', true)],
		...(doc.get('cronologia', true)?.items ?? []).map((n, i) => [`cronologia-${i + 1}`, n]),
	];
	let cambios = false;
	for (const [etiqueta, nodo] of hitos) {
		if (!nodo) continue;
		try {
			cambios = (await procesarHito(slug, doc, nodo, etiqueta)) || cambios;
			cambios = (await procesarTuit(slug, nodo, etiqueta)) || cambios;
		} catch (e) {
			console.error(`✗ ${slug} / ${e.message}`);
			process.exitCode = 1;
		}
	}
	if (cambios) {
		await fs.writeFile(ruta, `---\n${doc.toString({ lineWidth: 0, flowCollectionPadding: false })}---\n${texto.slice(m[0].length)}`);
	}
	await limpiar(slug, doc.toString());
}

/** Borra los recortes del caso que ya no usa ningún hito. */
async function limpiar(slug, frontmatter) {
	const dir = path.join(DIR_PRUEBAS, slug);
	const archivos = await fs.readdir(dir).catch(() => []);
	for (const f of archivos) {
		if (/\.(webp|png)$/.test(f) && !frontmatter.includes(`/${slug}/${f}`)) {
			await fs.rm(path.join(dir, f));
			console.log(`  borrado ${path.join(dir, f)} (ya no lo usa ningún hito)`);
		}
	}
}
