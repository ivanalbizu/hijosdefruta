#!/usr/bin/env node
/**
 * Monta un clip corto (1080×1350, 4:5) con el antes y el después de un caso, para publicarlo en X.
 *
 *   npm run clip -- <slug>              → investigacion/clips/videos/<slug>.mp4
 *   npm run clip -- <slug>--<variante>  → otra versión del mismo caso (guion <slug>--<variante>.yaml)
 *   npm run clip -- <slug> --portada    → solo la portada para Instagram (videos/<slug>-portada.png)
 *   npm run clip -- --lista             → casos con vídeo: guion, clip generado y publicaciones
 *
 * Organización de investigacion/clips/:
 *
 *   <nombre>.yaml          guion (en git): con él se rehace el clip cuando haga falta
 *   videos/<nombre>.mp4    clip terminado (fuera de git), con <nombre>.huella: los tramos con que se hizo
 *   fuentes/<id>-<desde>-<hasta>.mp4
 *                          tramos originales descargados de YouTube (fuera de git). No se borran: si el
 *                          canal retira el vídeo, son la copia para rehacer el clip.
 *
 * El guion:
 *
 *   caso: <slug>                    # opcional; por defecto, el nombre del archivo hasta «--»
 *   tramos:
 *     - hito: antes                 # antes, despues o cronologia.N (índice desde 0)
 *       etiqueta: despues           # opcional: antes, despues, justificacion (gris) o contexto (amarillo); la cronología
 *                                   # sale como «ANTES» si no se indica
 *       video: UtjkfKtSnhM          # opcional: id de YouTube si el hito del caso no lleva vídeo (el mismo
 *                                   # acto y la misma frase, en un canal institucional o de un partido)
 *       desde: 3166.8               # segundos del vídeo de YouTube del hito (video.id)
 *       hasta: 3184.0
 *       lugar: Consell Nacional del PSC
 *       credito: Canal del PSC en YouTube (PSCtv)  # obligatorio: canal que publicó el vídeo
 *       congelar: 1.5               # opcional: s de último fotograma en silencio, para leer la frase final
 *       ampliar: 0.8                # opcional: se queda con esa fracción de arriba, centrada (quita
 *                                   # los subtítulos incrustados del Canal Parlamento)
 *       nota: Subtítulos traducidos del catalán     # opcional, al pie
 *       subtitulos:                  # segundos desde el inicio del tramo; texto verificado,
 *         - { t: 0.2, texto: '…' }   # nunca la transcripción automática sin revisar
 *         - { t: 9.8, texto: '…', destacado: true }
 *     - hito: despues               # tramo de documento, cuando el hito es un hecho con recorte oficial
 *       documento: true             # usa documento.imagen del hito (npm run capturas); sin sonido
 *       duracion: 8                 # s; si el recorte es alto, se desplaza hasta abajo
 *       zona: [0, 700]              # opcional: columnas del recorte (px, x0–x1) que se amplían al ancho
 *       franja: [0, 300]            # opcional: filas del recorte (px, y0–y1); p. ej. solo el texto
 *                                   # de un tuit, sin la tarjeta del enlace (tuit.imagen vale igual)
 *       credito: Congreso de los Diputados, votación nominal
 *       subtitulos: [ … ]           # resumen fiel del `hecho`, sin añadir nada
 *     - hito: cronologia.2          # tramo de texto, para un hito sin vídeo ni recorte (p. ej. una nota
 *       etiqueta: contexto          # de prensa del Supremo en HTML): tarjeta con un fragmento literal
 *       texto: '«no justifican…»'   # del `hecho` o la `cita` del hito (se comprueba); sin sonido
 *       duracion: 10
 *       credito: Poder Judicial, nota del Tribunal Supremo del 11 de junio de 2026
 *       subtitulos: [ … ]
 *
 *   portada:                        # opcional: texto de la portada de Instagram si el destacado solo
 *     antes: 'dijimos que no…'      # no se entiende; literal de los subtítulos (se comprueba), con […]
 *     despues: '…'                  # entre trozos. Sin él: destacados (vídeo) o resumen (documento)
 *
 *   publicaciones:                  # se anotan a mano al publicar
 *     - { fecha: 2026-12-08, cuenta: hijoputismo_com, url: https://x.com/… }
 *
 * Cada tramo lleva arriba «ANTES»/«DESPUÉS» con su color, la fecha, el nombre y el lugar; el vídeo en
 * el centro, con el crédito del canal; y los subtítulos debajo, porque en X casi todo se ve sin sonido.
 * Entre tramos, una pausa de rótulo; al final, el título del caso y su URL. Con el clip sale también la
 * portada para Instagram: el primer «antes» y el último «después» con sus subtítulos destacados.
 *
 * Solo vídeo institucional (Congreso, Senado, La Moncloa) o de los canales de los propios partidos:
 * los cortes de televisión pueden acabar en reclamaciones de derechos en X.
 *
 * Necesita ffmpeg (con libx264) y yt-dlp. Si yt-dlp no está en el PATH, pon el comando en YTDLP, por
 * ejemplo YTDLP="<venv>/bin/python -P -m yt_dlp" (ver la skill transcribir). El procedimiento
 * completo, en la skill clip (.claude/skills/clip/SKILL.md).
 */
import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import YAML from "yaml";
import satori from "satori";
import sharp from "sharp";

const run = promisify(execFile);
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CLIPS = path.join(RAIZ, "investigacion/clips");
const SALIDA = path.join(CLIPS, "videos");
const CACHE = path.join(CLIPS, "fuentes");
const CASOS = path.join(RAIZ, "src/content/casos");

const W = 1080;
const H = 1350;
const VIDEO_Y = 300;
const VIDEO_H = 608; // 1080 × 9/16
const SUB_Y = 980;
const SUB_H = 250;
const FPS = 30;
const PAUSA = 1.4; // rótulo entre tramos (s)
const CIERRE = 3.5; // tarjeta final (s)

// Misma paleta que las imágenes OG (src/utils/og.ts), alineada con el tema oscuro.
const C = {
  fondo: "#0f1219",
  texto: "#ffffff",
  secundario: "#a3acc7",
  antes: "#7c8cff",
  despues: "#ff6b6b",
  justificacion: "#c9cfe0", // gris claro: la respuesta del político, sin color de bando
  contexto: "#f2cc5b", // amarillo del resaltado de los recortes: un hecho de otro (un tribunal, un organismo), sin bando
  tarjeta: "#1b2130",
};
const COLOR_TIPO = {
  "falsedad": "#8a1c1c",
  "promesa-incumplida": "#8a4b00",
  "cambio-de-postura": "#4a3a8a",
  "doble-rasero": "#005f5f",
};
const NOMBRE_TIPO = {
  "falsedad": "Falsedad",
  "promesa-incumplida": "Promesa incumplida",
  "cambio-de-postura": "Cambio de postura",
  "doble-rasero": "Doble rasero",
};
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** Fecha larga en español con la precisión del caso (día, mes o año). */
function fechaLarga(valor) {
  const s = valor instanceof Date ? valor.toISOString().slice(0, 10) : String(valor);
  const [a, m, d] = s.split("-");
  if (d) return `${Number(d)} de ${MESES[Number(m) - 1]} de ${a}`;
  if (m) return `${MESES[Number(m) - 1]} de ${a}`;
  return a;
}
const sinCargo = quien => quien.replace(/\s*\(.*\)\s*$/, "");

// ---------- Dibujo (satori + sharp, como og.ts) ----------

let fuentes;
const cargarFuentes = () =>
  (fuentes ??= Promise.all(
    [400, 700].map(async weight => ({
      name: "Inter",
      weight,
      style: "normal",
      data: await fs.readFile(path.join(RAIZ, `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`)),
    }))
  ));

// Inter no tiene la barra horizontal U+2015 (la raya de los Diarios de Sesiones): sale como raya U+2014.
const div = (style, children) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children: typeof children === "string" ? children.replaceAll("―", "—") : children },
});

async function png(arbol, ancho, alto, archivo) {
  const svg = await satori(arbol, { width: ancho, height: alto, fonts: await cargarFuentes() });
  await sharp(Buffer.from(svg)).png().toFile(archivo);
  return archivo;
}

const insignia = tipo =>
  div(
    { background: COLOR_TIPO[tipo], color: C.texto, padding: "6px 14px", borderRadius: 4, fontSize: 22, fontWeight: 700, letterSpacing: 1 },
    NOMBRE_TIPO[tipo].toUpperCase()
  );
const marca = div({ fontSize: 26, fontWeight: 700, color: C.secundario }, "hijoputismo.com");

/** Fondo de un tramo: cabecera, hueco del vídeo, crédito y nota. */
function fondoTramo({ caso, etiqueta, color, hito, lugar, credito, prefijo, nota, texto }) {
  return div({ width: W, height: H, flexDirection: "column", position: "relative", background: C.fondo, fontFamily: "Inter", padding: "40px 56px 0" }, [
    div({ width: W - 112, justifyContent: "space-between", alignItems: "center" }, [insignia(caso.tipo), marca]),
    div({ marginTop: 30, borderLeft: `10px solid ${color}`, paddingLeft: 24, flexDirection: "column" }, [
      div({ alignItems: "baseline" }, [
        div({ fontSize: 60, fontWeight: 700, letterSpacing: 3, color }, etiqueta),
        div({ fontSize: 34, fontWeight: 700, color: C.texto, marginLeft: 24 }, fechaLarga(hito.fecha)),
      ]),
      div({ width: W - 146, fontSize: 28, color: C.secundario, marginTop: 6 }, `${sinCargo(hito.quien)}${lugar ? ` · ${lugar}` : ""}`),
    ]),
    // El vídeo se superpone en VIDEO_Y; aquí solo queda su hueco (o la tarjeta del tramo de texto).
    texto ? tarjetaTexto(texto, color) : null,
    div({ position: "absolute", top: VIDEO_Y + VIDEO_H + 12, left: 56, fontSize: 22, color: C.secundario }, `${prefijo}: ${credito}`),
    nota
      ? div({ position: "absolute", top: SUB_Y + SUB_H + 14, left: 56, width: W - 112, fontSize: 23, lineHeight: 1.3, color: C.secundario }, nota)
      : null,
  ].filter(Boolean));
}

/** Tarjeta del tramo de texto, en el hueco del vídeo: el fragmento literal del hito, sin imitar un documento. */
const tarjetaTexto = (texto, color) =>
  // Sin padding en la caja: satori lo suma al ancho en lugar de descontarlo.
  div({ position: "absolute", top: VIDEO_Y, left: 56, width: W - 112, height: VIDEO_H, alignItems: "center", background: C.tarjeta, borderLeft: `8px solid ${color}`, borderRadius: 8 }, [
    div({ width: W - 112 - 8 - 96, marginLeft: 48, fontSize: texto.length > 160 ? 38 : 44, lineHeight: 1.35, color: C.texto }, texto),
  ]);

/** Subtítulo sobre fondo transparente; el destacado, en el color del tramo. */
const subtitulo = (texto, color) =>
  div({ width: W, height: SUB_H, alignItems: "center", justifyContent: "center", fontFamily: "Inter" }, [
    div({ width: W - 128, justifyContent: "center", fontSize: 50, fontWeight: 700, lineHeight: 1.25, color, textAlign: "center" }, texto),
  ]);

const rotulo = ({ etiqueta, color, hito }) =>
  div({ width: W, height: H, flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.fondo, fontFamily: "Inter" }, [
    div({ fontSize: 110, fontWeight: 700, letterSpacing: 6, color }, etiqueta),
    div({ fontSize: 44, fontWeight: 700, color: C.texto, marginTop: 16 }, fechaLarga(hito.fecha)),
  ]);

const cierre = ({ caso, slug }) =>
  div({ width: W, height: H, flexDirection: "column", justifyContent: "center", background: C.fondo, fontFamily: "Inter", padding: "0 72px" }, [
    div({}, [insignia(caso.tipo)]),
    div({ width: W - 144, fontSize: 50, fontWeight: 700, lineHeight: 1.25, color: C.texto, marginTop: 32 }, caso.title),
    div({ display: "flex", height: 10, marginTop: 48, width: 240 }, [div({ flex: 1, background: C.antes }), div({ flex: 1, background: C.despues })]),
    div({ fontSize: 30, color: C.secundario, marginTop: 40 }, "Cita literal, fecha y fuente de cada parte:"),
    div({ width: W - 144, fontSize: slug.length > 40 ? 30 : 36, fontWeight: 700, color: C.texto, marginTop: 12 }, `hijoputismo.com/casos/${slug}/`),
  ]);

/** Subtítulos de un tramo unidos en un solo texto, tal como se oyen o se leen en el clip. */
const textoTramo = tramo => (tramo.subtitulos ?? []).map(s => s.texto.trim()).join(" ");

/** Sin la coma o el punto final; en las citas, las comillas cierran el texto. */
const sinPuntoFinal = texto => texto.trim().replace(/[,.;:]$/, "");

/**
 * Texto por defecto de un tramo para la portada. Documento: el resumen entero (es un hecho, no una cita,
 * y un trozo empezaría a mitad de frase). Vídeo: los subtítulos destacados; los seguidos se unen y, si
 * entre dos hay subtítulos sin destacar, el salto se marca con […].
 */
function destacadosDe(tramo) {
  if (tramo.documento) return sinPuntoFinal(textoTramo(tramo));
  let texto = "";
  let anterior = -2;
  (tramo.subtitulos ?? []).forEach((s, i) => {
    if (!s.destacado) return;
    texto += texto ? (i === anterior + 1 ? " " : " […] ") : "";
    texto += s.texto.trim();
    anterior = i;
  });
  return sinPuntoFinal(texto);
}

/**
 * Texto elegido a mano en `portada.antes` / `portada.despues` del guion, cuando el destacado solo no se
 * entiende (p. ej. le falta el «no» de la frase). Cada trozo separado por […] tiene que estar, literal y
 * en orden, en los subtítulos del tramo: la portada nunca puede decir algo que no se oye en el clip.
 */
function textoElegido(tramo, texto, cita) {
  const completo = textoTramo(tramo);
  const trozos = texto.split("[…]").map(t => sinPuntoFinal(t)).filter(Boolean);
  let desde = 0;
  for (const trozo of trozos) {
    const i = completo.indexOf(trozo, desde);
    if (i < 0) throw new Error(`portada: «${trozo}» no está en los subtítulos del tramo ${tramo.hito}`);
    desde = i + trozo.length;
  }
  // En una cita, […] marca lo omitido; en el resumen propio de un documento, los trozos son frases.
  return cita ? sinPuntoFinal(texto) : trozos.join(". ");
}

/** Texto comparable con la cita del hito: sin mayúsculas, tildes, puntuación ni espacios repetidos. */
const comparable = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/**
 * Si el bloque de la portada es una cita (va entre comillas): siempre en un tramo de vídeo; en uno de
 * documento o de texto, solo si cada trozo está literal en la `cita` del hito (p. ej. una transcripción de La
 * Moncloa o el Diario de Sesiones). Un `hecho` resumido nunca lleva comillas.
 */
function esCita(tramo, hito, texto) {
  if (!tramo.documento && tramo.texto === undefined) return true;
  if (!hito?.cita) return false;
  const cita = comparable(hito.cita);
  return texto.split("[…]").map(comparable).filter(Boolean).every(t => cita.includes(t));
}

/** El signo de porcentaje no se separa de su cifra al partir la línea. */
const sinCortes = texto => texto.replace(/ %/g, "\u00a0%");

/** Tamaño de letra de la portada según el texto más largo: que quepa sin dejar de leerse en la rejilla. */
const letraPortada = largo => (largo <= 60 ? 64 : largo <= 100 ? 54 : largo <= 140 ? 48 : 42);

/**
 * Zona de la portada que se ve en la rejilla del perfil. Instagram ajusta la portada de un reel a 9:16
 * (la amplía hasta llenar el alto y recorta los lados) y la rejilla la recorta después a 3:4: de los
 * 1080×1350 solo se ve el centro, unos 760×1010 px. Todo el texto va dentro, con 20 px de margen.
 */
const SEGURA = { x: 180, y: 190 };

/**
 * Portada para Instagram (1080×1350): el primer «Antes» y el último «Después» del guion, con sus
 * destacados o el texto de `portada`. Los tramos de vídeo van entre comillas (son citas); los de
 * documento, solo si su texto está literal en la cita del hito (`esCita`).
 */
function portada({ caso, bloques }) {
  const ancho = W - 2 * SEGURA.x;
  const letra = letraPortada(Math.max(...bloques.map(b => b.texto.length)));
  const bloque = ({ etiqueta, color, hito, texto, cita }) =>
    div({ borderLeft: `8px solid ${color}`, paddingLeft: 24, flexDirection: "column" }, [
      div({ alignItems: "baseline" }, [
        div({ fontSize: 36, fontWeight: 700, letterSpacing: 2, color }, etiqueta),
        div({ fontSize: 28, fontWeight: 700, color: C.texto, marginLeft: 16 }, fechaLarga(hito.fecha)),
      ]),
      div({ width: ancho - 32, fontSize: letra, fontWeight: 700, lineHeight: 1.18, color, marginTop: 12 }, cita ? `«${sinCortes(texto)}»` : sinCortes(texto)),
    ]);
  // Caja interior de tamaño fijo (satori suma el padding al alto en lugar de descontarlo).
  return div({ width: W, height: H, alignItems: "center", justifyContent: "center", background: C.fondo, fontFamily: "Inter" }, [
    div({ width: ancho, height: H - 2 * SEGURA.y, flexDirection: "column" }, [
      // La marca va abajo: arriba a la derecha la tapa el icono de reel de la rejilla.
      div({}, [insignia(caso.tipo)]),
      // El nombre es el de quien habla: si el «antes» es un documento (p. ej. un informe del Gobierno), el del «después».
      div({ fontSize: 40, fontWeight: 700, color: C.texto, marginTop: 24 }, sinCargo((bloques.find(b => b.cita) ?? bloques[0]).hito.quien)),
      div({ flex: 1, flexDirection: "column", justifyContent: "center", gap: 64 }, bloques.map(bloque)),
      marca,
    ]),
  ]);
}

// ---------- Vídeo ----------

const X264 = ["-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", String(FPS)];
const AAC = ["-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2"];

async function descargar(id, desde, hasta) {
  const archivo = path.join(CACHE, `${id}-${desde}-${hasta}.mp4`);
  try {
    await fs.access(archivo);
    return archivo;
  } catch {}
  const [cmd, ...pre] = (process.env.YTDLP ?? "yt-dlp").split(" ");
  await run(cmd, [
    ...pre, "-q", "--no-warnings", "--js-runtimes", `node:${process.execPath}`,
    "-f", "bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]", "--merge-output-format", "mp4",
    "--download-sections", `*${desde}-${hasta}`, "--force-keyframes-at-cuts",
    "-o", archivo, `https://www.youtube.com/watch?v=${id}`,
  ], { maxBuffer: 1 << 26 });
  return archivo;
}

async function duracion(archivo) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", archivo]);
  return Number(stdout.trim());
}

/** Imagen fija con silencio, para el rótulo y el cierre. */
async function tarjeta(imagen, segundos, salida) {
  await run("ffmpeg", [
    "-y", "-v", "error", "-loop", "1", "-framerate", String(FPS), "-t", String(segundos), "-i", imagen,
    "-f", "lavfi", "-t", String(segundos), "-i", "anullsrc=r=48000:cl=stereo",
    ...X264, ...AAC, "-shortest", salida,
  ]);
  return salida;
}

/** Superpone los subtítulos sobre la cadena [b0] (entradas desde el índice `primera`). */
function capasSubtitulos(subs, entradas, filtros, primera, total) {
  subs.forEach((s, i) => {
    entradas.push("-i", s.imagen);
    const hasta = Math.min(s.hasta, total);
    filtros.push(`[b${i}][${i + primera}:v]overlay=0:${SUB_Y}:enable='between(t,${s.t},${hasta})'[b${i + 1}]`);
  });
}

/**
 * Tramo de vídeo. `congelar` (s) mantiene el último fotograma en silencio con el último subtítulo, para
 * que se pueda leer cuando la frase acaba justo al cortar.
 */
async function tramoVideo({ fondo, video, subs, salida, congelar = 0, ampliar }) {
  const dur = await duracion(video);
  const total = dur + congelar;
  const entradas = ["-loop", "1", "-framerate", String(FPS), "-i", fondo, "-i", video];
  const filtros = [
    `[1:v]${ampliar ? `crop=iw*${ampliar}:ih*${ampliar}:(iw-iw*${ampliar})/2:0,` : ""}scale=${W}:${VIDEO_H},setsar=1,fps=${FPS}${congelar ? `,tpad=stop_mode=clone:stop_duration=${congelar}` : ""}[v]`,
    `[0:v][v]overlay=0:${VIDEO_Y}:shortest=1[b0]`,
  ];
  capasSubtitulos(subs, entradas, filtros, 2, total);
  filtros.push(
    `[1:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo,` +
      `afade=t=in:d=0.15,afade=t=out:st=${Math.max(0, dur - 0.06).toFixed(2)}:d=0.06` +
      `${congelar ? `,apad=pad_dur=${congelar}` : ""}[a]`
  );
  await run("ffmpeg", [
    "-y", "-v", "error", ...entradas, "-filter_complex", filtros.join(";"),
    "-map", `[b${subs.length}]`, "-map", "[a]", "-t", total.toFixed(3), ...X264, ...AAC, salida,
  ], { maxBuffer: 1 << 26 });
  return salida;
}

/**
 * Tramo de documento: el recorte oficial del hito (documento.imagen) en el hueco del vídeo, en silencio.
 * Si es más alto que el hueco, baja despacio de arriba abajo: 1 s quieto arriba, desplazamiento y 2 s
 * quieto abajo (donde suele estar el fragmento resaltado).
 */
/** Tramo de texto: el fondo ya lleva la tarjeta; solo se superponen los subtítulos, en silencio. */
async function tramoTexto({ fondo, subs, salida, segundos }) {
  const entradas = ["-loop", "1", "-framerate", String(FPS), "-t", String(segundos), "-i", fondo];
  const filtros = ["[0:v]setsar=1[b0]"];
  capasSubtitulos(subs, entradas, filtros, 1, segundos);
  await run("ffmpeg", [
    "-y", "-v", "error", ...entradas, "-f", "lavfi", "-t", String(segundos), "-i", "anullsrc=r=48000:cl=stereo",
    "-filter_complex", filtros.join(";"), "-map", `[b${subs.length}]`, "-map", `${subs.length + 1}:a`,
    "-t", String(segundos), ...X264, ...AAC, salida,
  ], { maxBuffer: 1 << 26 });
  return salida;
}

async function tramoDocumento({ fondo, imagen, subs, salida, segundos, tmp, zona, franja }) {
  const doc = path.join(tmp, `${path.basename(salida, ".mp4")}-doc.png`);
  let base = sharp(imagen);
  if (zona || franja) {
    const { width: an, height: al } = await base.metadata();
    const [x0, x1] = zona ?? [0, an];
    const [y0, y1] = franja ?? [0, al];
    base = sharp(await base.extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).toBuffer());
  }
  const { width: ancho0, height: alto0 } = await base.metadata();
  // Alto: ocupa todo el ancho y se desplaza. Bajo: tarjeta blanca con margen, centrada sobre el fondo.
  const alto = Math.round((alto0 * W) / ancho0) > VIDEO_H;
  const ancho = alto ? W : W - 80;
  let lienzo = sharp(await base.resize({ width: ancho }).flatten({ background: "#ffffff" }).png().toBuffer());
  if (!alto) lienzo = lienzo.extend({ top: 24, bottom: 24, left: 0, right: 0, background: "#ffffff" });
  const { height } = await lienzo.png().toFile(doc);
  const mover = Math.max(0, height - VIDEO_H);
  const recorte = mover
    ? `crop=${W}:${VIDEO_H}:0:'${mover}*clip((t-1)/${Math.max(0.1, segundos - 3)},0,1)'`
    : `pad=${W}:${VIDEO_H}:(ow-iw)/2:(oh-ih)/2:${C.fondo}`;
  const entradas = ["-loop", "1", "-framerate", String(FPS), "-t", String(segundos), "-i", fondo,
    "-loop", "1", "-framerate", String(FPS), "-t", String(segundos), "-i", doc];
  const filtros = [`[1:v]${recorte},setsar=1[d]`, `[0:v][d]overlay=0:${VIDEO_Y}[b0]`];
  capasSubtitulos(subs, entradas, filtros, 2, segundos);
  await run("ffmpeg", [
    "-y", "-v", "error", ...entradas, "-f", "lavfi", "-t", String(segundos), "-i", "anullsrc=r=48000:cl=stereo",
    "-filter_complex", filtros.join(";"), "-map", `[b${subs.length}]`, "-map", `${subs.length + 2}:a`,
    "-t", String(segundos), ...X264, ...AAC, salida,
  ], { maxBuffer: 1 << 26 });
  return salida;
}

// ---------- Principal ----------

function hitoDe(caso, ref) {
  if (ref === "antes" || ref === "despues") return caso[ref];
  const m = /^cronologia\.(\d+)$/.exec(ref);
  if (m && caso.cronologia?.[Number(m[1])]) return caso.cronologia[Number(m[1])];
  throw new Error(`hito desconocido: ${ref}`);
}

/** Clase del tramo (antes, despues o justificacion), con su rótulo y su color. */
function claseDe(tramo) {
  const clase = tramo.etiqueta ?? (tramo.hito === "despues" ? "despues" : "antes");
  const etiqueta = { antes: "ANTES", despues: "DESPUÉS", justificacion: "JUSTIFICACIÓN", contexto: "CONTEXTO" }[clase];
  if (!etiqueta) throw new Error(`etiqueta desconocida: ${clase}`);
  const color = { antes: C.antes, despues: C.despues, justificacion: C.justificacion, contexto: C.contexto }[clase];
  return { clase, etiqueta, color };
}

/** Portada de Instagram del guion: el primer tramo «antes» y el último «después» que tengan destacados. */
async function generarPortada({ guion, caso, nombre }) {
  const tramos = guion.tramos.map(t => ({ ...claseDe(t), tramo: t, texto: destacadosDe(t) })).filter(t => t.texto);
  const antes = tramos.find(t => t.clase === "antes");
  const despues = tramos.findLast(t => t.clase === "despues");
  if (!antes || !despues) throw new Error("la portada necesita un tramo «antes» y otro «después» con subtítulos destacados");
  const elegido = { antes: guion.portada?.antes, despues: guion.portada?.despues };
  const bloques = [antes, despues].map(t => {
    const hito = hitoDe(caso, t.tramo.hito);
    const cita = esCita(t.tramo, hito, elegido[t.clase] ?? t.texto);
    return { ...t, hito, cita, texto: elegido[t.clase] ? textoElegido(t.tramo, elegido[t.clase], cita) : t.texto };
  });
  for (const b of bloques)
    if (/\d \d{3}(?!\d)/.test(b.texto)) throw new Error(`portada «${b.texto}»: los miles van con espacio fino (U+202F)`);
  const archivo = await png(portada({ caso, bloques }), W, H, path.join(SALIDA, `${nombre}-portada.png`));
  console.log(path.relative(RAIZ, archivo));
  return archivo;
}

const leerCaso = async slug =>
  YAML.parse((await fs.readFile(path.join(CASOS, `${slug}.mdx`), "utf8")).split(/^---\s*$/m)[1]);
/** Canal del vídeo para la lista: el paréntesis final de video.titulo, si no es una fecha. */
const canal = hito => {
  const m = /\(([^()]+)\)\s*$/.exec(hito.video?.titulo ?? "")?.[1];
  return m && !/^\d/.test(m) ? m : hito.video?.titulo;
};
/** Huella de lo que cambia el vídeo (tramos), para que anotar publicaciones no lo dé por desactualizado. */
const huella = guion => createHash("sha256").update(JSON.stringify(guion.tramos)).digest("hex").slice(0, 16);
const existe = archivo => fs.stat(archivo).catch(() => null);

/** Casos con vídeo en algún hito, con sus guiones, clips y publicaciones. */
async function lista() {
  const guiones = (await fs.readdir(CLIPS)).filter(f => f.endsWith(".yaml"));
  const porCaso = new Map();
  for (const f of guiones) {
    const nombre = f.replace(/\.yaml$/, "");
    const guion = YAML.parse(await fs.readFile(path.join(CLIPS, f), "utf8"));
    const caso = guion.caso ?? nombre.split("--")[0];
    const v = await existe(path.join(SALIDA, `${nombre}.mp4`));
    const generada = await fs.readFile(path.join(SALIDA, `${nombre}.huella`), "utf8").catch(() => "");
    const estado = !v ? "sin generar" : generada.trim() !== huella(guion) ? "desactualizado" : "generado";
    const pubs = (guion.publicaciones ?? []).map(p => `${String(p.fecha instanceof Date ? p.fecha.toISOString() : p.fecha).slice(0, 10)} @${p.cuenta}`);
    porCaso.set(caso, [...(porCaso.get(caso) ?? []), `  ${nombre}: ${estado}${pubs.length ? ` · publicado ${pubs.join(", ")}` : " · sin publicar"}`]);
  }
  const sinGuion = [];
  for (const f of (await fs.readdir(CASOS)).filter(f => f.endsWith(".mdx")).sort()) {
    const slug = f.replace(/\.mdx$/, "");
    const caso = await leerCaso(slug);
    if (caso.draft) continue;
    const hitos = [["antes", caso.antes], ["despues", caso.despues], ...(caso.cronologia ?? []).map((h, i) => [`cronologia.${i}`, h])];
    const conVideo = hitos.filter(([, h]) => h?.video?.id).map(([k, h]) => `${k} (${canal(h)})`);
    if (porCaso.has(slug)) console.log(`${slug}\n${porCaso.get(slug).join("\n")}`);
    else if (conVideo.length) sinGuion.push(`  ${slug}: ${conVideo.join("; ")}`);
  }
  console.log(`\nCasos con vídeo y sin guion (${sinGuion.length}):\n${sinGuion.join("\n")}`);
}

async function main() {
  const nombre = process.argv[2];
  if (!nombre) {
    console.error("Uso: npm run clip -- <slug>[--<variante>] | --lista");
    process.exit(1);
  }
  if (nombre === "--lista") return lista();
  const guion = YAML.parse(await fs.readFile(path.join(CLIPS, `${nombre}.yaml`), "utf8"));
  const slug = guion.caso ?? nombre.split("--")[0];
  const caso = await leerCaso(slug);
  if (process.argv.includes("--portada")) {
    await fs.mkdir(SALIDA, { recursive: true });
    return void (await generarPortada({ guion, caso, nombre }));
  }

  const tmp = path.join(SALIDA, `.${nombre}`);
  await fs.mkdir(CACHE, { recursive: true });
  await fs.mkdir(tmp, { recursive: true });

  const partes = [];
  for (const [n, tramo] of guion.tramos.entries()) {
    const hito = hitoDe(caso, tramo.hito);
    const esTexto = typeof tramo.texto === "string";
    const esDocumento = Boolean(tramo.documento);
    const imagenDoc = hito.documento?.imagen ?? hito.tuit?.imagen;
    const idVideo = tramo.video ?? hito.video?.id;
    if (esTexto) {
      const fragmento = comparable(tramo.texto);
      if (!fragmento || ![hito.hecho, hito.cita].some(t => t && comparable(t).includes(fragmento)))
        throw new Error(`texto del tramo ${tramo.hito}: no está literal en el hecho ni en la cita del hito`);
    } else if (esDocumento ? !imagenDoc : !idVideo)
      throw new Error(`${tramo.hito} no tiene ${esDocumento ? "documento.imagen ni tuit.imagen" : "video.id"}`);
    if ((esDocumento || esTexto) && !tramo.duracion) throw new Error(`falta «duracion» en el tramo ${tramo.hito}`);
    const { etiqueta, color } = claseDe(tramo);
    if (!tramo.credito) throw new Error(`falta «credito» (canal del vídeo) en el tramo ${tramo.hito}`);
    const credito = tramo.credito;

    const fijo = esDocumento || esTexto;
    const video = fijo ? null : await descargar(idVideo, tramo.desde, tramo.hasta);
    const dur = fijo ? tramo.duracion : (await duracion(video)) + (tramo.congelar ?? 0);
    const prefijo = esTexto ? "Fuente" : !esDocumento ? "Vídeo" : hito.documento?.imagen ? "Documento" : "Tuit";
    const fondo = await png(fondoTramo({ caso, etiqueta, color, hito, lugar: tramo.lugar, credito, prefijo, nota: tramo.nota, texto: esTexto ? tramo.texto : null }), W, H, path.join(tmp, `fondo-${n}.png`));

    const subs = [];
    for (const [i, s] of (tramo.subtitulos ?? []).entries()) {
      if (/\d \d{3}(?!\d)/.test(s.texto))
        throw new Error(`subtítulo «${s.texto}»: los miles van con espacio fino (U+202F), no con espacio normal`);
      if (s.t >= dur) throw new Error(`subtítulo «${s.texto}» empieza en ${s.t} s y el tramo dura ${dur.toFixed(1)} s`);
      const siguiente = tramo.subtitulos[i + 1]?.t ?? dur;
      const imagen = await png(subtitulo(s.texto, s.destacado ? color : C.texto), W, SUB_H, path.join(tmp, `sub-${n}-${i}.png`));
      subs.push({ imagen, t: s.t, hasta: siguiente });
    }

    if (n > 0) {
      const img = await png(rotulo({ etiqueta, color, hito }), W, H, path.join(tmp, `rotulo-${n}.png`));
      partes.push(await tarjeta(img, PAUSA, path.join(tmp, `rotulo-${n}.mp4`)));
    }
    const salidaTramo = path.join(tmp, `tramo-${n}.mp4`);
    partes.push(
      esTexto
        ? await tramoTexto({ fondo, subs, salida: salidaTramo, segundos: tramo.duracion })
        : esDocumento
        ? await tramoDocumento({ fondo, imagen: path.resolve(CASOS, imagenDoc), subs, salida: salidaTramo, segundos: tramo.duracion, tmp, zona: tramo.zona, franja: tramo.franja })
        : await tramoVideo({ fondo, video, subs, salida: salidaTramo, congelar: tramo.congelar ?? 0, ampliar: tramo.ampliar })
    );
  }
  const img = await png(cierre({ caso, slug }), W, H, path.join(tmp, "cierre.png"));
  partes.push(await tarjeta(img, CIERRE, path.join(tmp, "cierre.mp4")));

  const salida = path.join(SALIDA, `${nombre}.mp4`);
  const entradas = partes.flatMap(p => ["-i", p]);
  const concat = partes.map((_, i) => `[${i}:v][${i}:a]`).join("") + `concat=n=${partes.length}:v=1:a=1[v][a]`;
  await run("ffmpeg", [
    "-y", "-v", "error", ...entradas, "-filter_complex", concat, "-map", "[v]", "-map", "[a]",
    ...X264, ...AAC, "-movflags", "+faststart", salida,
  ], { maxBuffer: 1 << 26 });
  await fs.rm(tmp, { recursive: true });
  await fs.writeFile(path.join(SALIDA, `${nombre}.huella`), huella(guion));
  await generarPortada({ guion, caso, nombre });

  console.log(`${path.relative(RAIZ, salida)} (${(await duracion(salida)).toFixed(1)} s)`);
  console.log(`Enlace para la respuesta propia: https://hijoputismo.com/casos/${slug}/`);
}

main().catch(e => {
  console.error(e.stderr || e.message);
  process.exit(1);
});
