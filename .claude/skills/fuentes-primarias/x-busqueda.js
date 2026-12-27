// Lee los tuits de una búsqueda de X (pestaña «Más reciente») con Claude in Chrome.
// Uso: navegar a
//   https://x.com/search?q=from%3A<cuenta>%20since%3AAAAA-MM-DD%20until%3AAAAA-MM-DD%20(<palabra>%20OR%20<palabra>)&f=live
// y ejecutar este archivo con javascript_tool tantas veces como haga falta: cada llamada desplaza unas 22 vueltas
// (menos de 45 s, el límite de javascript_tool) y guarda lo leído en window.__T. Termina cuando quietos=4.
// Para volcar el resultado, cambiar VOLCAR a true en la última llamada y leer la página con get_page_text
// (la salida de javascript_tool se corta hacia los 1000 caracteres).
//
// HTML de X desde diciembre de 2026 (el mismo que lee /respuestas, extraer.js): los tuits son `article` sin
// data-testid, el texto va en los elementos con `lang` (el segundo es el del tuit citado, detrás de «##») y no hay
// `<time>`: la fecha, en UTC, sale del id, que lleva la marca de tiempo.
const CUENTA = 'sanchezcastejon';
const VOLCAR = false;
const FILTRO = null; // p. ej. /Puigdemont|indult/i para volcar solo los que contienen de verdad las palabras

for (let w = 0; w < 15 && !document.querySelector('article'); w++) await new Promise(r => setTimeout(r, 1000));
window.__T = window.__T || {};
window.__q = window.__q || 0;
const fechaDeId = id => new Date(Number((BigInt(id) >> 22n) + 1288834974657n)).toISOString().slice(0, 16);
let prev = Object.keys(window.__T).length;
for (let i = 0; i < 22 && window.__q < 4 && !VOLCAR; i++) {
  document.querySelectorAll('article').forEach(a => {
    if (a.parentElement?.closest('article')) return; // citado: se lee con el suyo
    const l = [...a.querySelectorAll('a')].map(x => x.getAttribute('href') ?? '').find(h => /^\/\w+\/status\/\d+$/.test(h));
    if (!l) return;
    const [, usuario, , id] = l.split('/');
    const texto = [...a.querySelectorAll('[lang]')].map(e => e.innerText.replace(/\s+/g, ' ').trim()).join(' ## ');
    // Los retuits se marcan: la frase es de otro, aunque salga en la búsqueda de la cuenta.
    window.__T[id] = fechaDeId(id) + ' | ' + (usuario.toLowerCase() === CUENTA.toLowerCase() ? '' : `RT @${usuario} `) + texto.slice(0, 420);
  });
  window.scrollBy(0, 2500);
  await new Promise(r => setTimeout(r, 1300));
  const n = Object.keys(window.__T).length;
  window.__q = n === prev ? window.__q + 1 : 0;
  prev = n;
}
const error = document.body.innerText.includes('Algo salió mal');
if (VOLCAR) {
  const e = Object.entries(window.__T).filter(([, v]) => !FILTRO || FILTRO.test(v)).sort((a, b) => (a[1] < b[1] ? 1 : -1));
  const art = document.createElement('article');
  for (const linea of [String(e.length), ...e.map(([id, v]) => `${v} |${id}`)]) {
    const p = document.createElement('p');
    p.textContent = linea;
    art.appendChild(p);
  }
  document.body.replaceChildren(art);
}
const fechas = Object.values(window.__T).map(x => x.slice(0, 10)).sort();
`${fechas.length} tuits · quietos=${window.__q} · de ${fechas[0]} a ${fechas.at(-1)} · error=${error}`;
