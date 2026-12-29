// SIN USO desde el 29-12-2026: X prohíbe leer la web con scripts sin su API (ver SKILL.md). Se conserva como referencia.
//
// Se ejecuta en la pestaña de la búsqueda de X (javascript_tool, precedido de `await` si se llama la
// función: `await window.__extraer()`). Baja por la página hasta que no carga nada nuevo y deja los tuits
// en `window.__tuits` (usuario, id, fecha ISO, texto, `citado`: texto del tuit citado y de la tarjeta del
// enlace, `vis`, visualizaciones, y `mg`, «me gusta») y en `window.__tsv`, una línea por tuit. Devuelve solo
// el recuento: la herramienta corta los resultados hacia los 900 caracteres, así que el TSV se lee después
// por trozos (ver SKILL.md). Los retuits y anuncios se saltan.
//
// HTML de X desde diciembre de 2026: los tuits son `article` sin data-testid, el citado es un `article`
// anidado, el texto va en el elemento con `lang` y no hay `<time>` (solo «6min», «1h»): la fecha se saca
// del id, que lleva la marca de tiempo (snowflake). Los «me gusta», de la etiqueta de su botón («7084 Me
// gusta. Me gusta»; con ninguno, «0 Me gusta…»). Las visualizaciones, de la etiqueta del enlace `/analytics`
// («115 visualizaciones»), que la búsqueda dejó de dar el 15-12-2026: se sigue leyendo por si vuelve.
window.__extraer = async () => {
  const vistos = new Map();
  const limpio = el => (el?.innerText ?? "").replace(/\s*\n\s*/g, " ").trim();
  const ruta = a => (a.getAttribute("href") ?? "").replace(/^https?:\/\/[^/]+/, "");
  // Elementos de `art` que no están dentro de un tuit citado.
  const propios = (art, sel) => [...art.querySelectorAll(sel)].filter(e => e.closest("article") === art);
  const fechaDeId = id => new Date(Number((BigInt(id) >> 22n) + 1288834974657n)).toISOString();
  // Cifra que va delante de `unidad` en las etiquetas (aria-label) de los elementos de `art` que casan con
  // `sel`: «7084 Me gusta», «49,6 mil visualizaciones». Cadena vacía si no está.
  const cifra = (art, sel, unidad) => {
    const etiquetas = propios(art, sel).map(e => e.getAttribute("aria-label") ?? "").join(" · ");
    const m = etiquetas.match(new RegExp(`(\\d[\\d.,]*)\\s*(mil)?\\s*(millones?)?\\s*(?:${unidad})`, "i"));
    return m ? Math.round(parseFloat(m[1].replace(/\./g, "").replace(",", ".")) * (m[3] ? 1e6 : m[2] ? 1e3 : 1)) : "";
  };
  // Los tuits traducidos («Traducido del catalán») no llevan el texto en el elemento con `lang` (solo
  // «Mostrar más»): se saca del texto del tuit, sin la cabecera (nombre, usuario, hora), el aviso de la
  // traducción, el citado y las cifras de la barra de acciones.
  const texto = art => {
    const t = propios(art, "[lang]")[0]?.innerText ?? "";
    if (t.replace(/Mostrar más/g, "").trim()) return t;
    const citado = art.querySelector("article")?.innerText ?? "";
    const lineas = art.innerText.replace(citado, "").split("\n").slice(3);
    return lineas
      .filter(l => !/^(Traducido del .*|Mostrar original|[\d.,:]+(\s*mil)?)$/.test(l.trim()))
      .join("\n")
      .trim();
  };
  const leer = () => {
    for (const art of document.querySelectorAll("article")) {
      if (art.parentElement?.closest("article")) continue; // citado, se lee con el suyo
      const cabecera = art.innerText.slice(0, 120);
      if (/\b(reposte[óo]|Reposted|Anuncio|Promocionado|Ad)\b/.test(cabecera.split("\n").slice(0, 2).join(" "))) continue;
      const enlace = propios(art, 'a[href*="/status/"]').map(ruta).find(h => /^\/\w+\/status\/\d+$/.test(h));
      if (!enlace || vistos.has(enlace)) continue;
      const [, usuario, , id] = enlace.split("/");
      const citadoArt = art.querySelector("article");
      const tarjeta = propios(art, 'a[href^="https://t.co"]')
        .filter(a => !a.closest("[lang]"))
        .map(limpio)
        .filter(t => t.length > 15)
        .join(" ");
      const citado = [limpio(citadoArt?.querySelector("[lang]")), tarjeta].filter(Boolean).join(" · ");
      vistos.set(enlace, {
        usuario,
        id,
        fecha: fechaDeId(id),
        texto: texto(art),
        ...(citado && { citado }),
        vis: cifra(art, 'a[href$="/analytics"]', "visualizaci|reproducci"),
        mg: cifra(art, "button", "me gusta|likes?"),
      });
    }
  };
  // La búsqueda tarda en pintar los primeros tuits.
  for (let i = 0; i < 10 && !document.querySelector("article"); i++) await new Promise(r => setTimeout(r, 1000));
  let quietas = 0;
  for (let i = 0; i < 40 && quietas < 3; i++) {
    const antes = vistos.size;
    leer();
    window.scrollBy(0, window.innerHeight * 2);
    await new Promise(r => setTimeout(r, 1500));
    quietas = vistos.size === antes ? quietas + 1 : 0;
  }
  leer();
  window.__tuits = [...vistos.values()];
  // TSV compacto para sacarlo por trozos: sin URL (X las parte en líneas), sin saltos ni tabuladores.
  const c = s =>
    (s ?? "")
      .replace(/https?:\/\/\S*/g, " ")
      .replace(/\S*\w\.\w{2,}\/\S*/g, " ")
      .replace(/(^|\s)\S*\/\S*/g, " ")
      .replace(/…/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  // Si antes se ejecutó la salida de `npm run respuestas -- vistos`, fuera los ya revisados.
  const nuevos = window.__tuits.filter(t => !window.__ya?.has(t.id));
  window.__tsv = nuevos
    .map(t => [t.usuario, t.id, t.fecha.slice(0, 16), c(t.texto), c(t.citado), t.vis, t.mg].join("\t"))
    .join("\n");
  // Si no se leen los «me gusta», la bandeja no puede ordenar por alcance: se avisa en el recuento.
  const sinMg = nuevos.filter(t => t.mg === "").length;
  return `${window.__tuits.length} tuits, ${nuevos.length} nuevos, ${window.__tsv.length} caracteres${sinMg ? `; ${sinMg} sin «me gusta»` : ""}`;
};
// Para las búsquedas siguientes de la misma pasada, en la misma pestaña, basta con:
// window.__ya = new Set(JSON.parse(sessionStorage.__ya ?? "[]")); window.__extraer = eval("(" + sessionStorage.__extraer + ")"); await window.__extraer();
sessionStorage.__extraer = window.__extraer.toString();
if (window.__ya) sessionStorage.__ya = JSON.stringify([...window.__ya]);
await window.__extraer();
