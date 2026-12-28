# hijosdefruta

Hemeroteca de contradicciones de políticos españoles: cada caso enfrenta lo que alguien dijo o hizo
**antes** con lo que dijo o hizo **después**, con la cita literal, la fecha y la fuente de cada parte.
Sitio estático en Astro 4, desplegado en Netlify (<https://hijoputismo.com>) desde `main`.

Comandos, formato de los casos y scripts: [README.md](README.md). Criterios públicos:
[/metodologia](src/pages/metodologia.astro).

## Reglas editoriales (lo más importante del proyecto)

Un solo error o una cita sacada de contexto desacredita toda la web.

- Toda cita literal sale de la **fuente primaria** (Diario de Sesiones, transcripciones de La
  Moncloa, BOE, vídeo institucional), nunca de un titular. Si no se puede verificar, se descarta o se
  deja en `draft: true`.
- Alcance: los partidos que votaron la investidura de noviembre de 2023 y los que fueron en sus listas (PSOE,
  Sumar y sus partidos, Podemos, ERC, Junts, EH Bildu, PNV, BNG, Coalición Canaria; en Navarra, Geroa Bai y
  Contigo-Zurekin) y, desde el 28-12-2026, Adelante Andalucía, estén en el Gobierno o en la oposición. Lista
  completa en la skill `/candidatos`.
- Cada caso tiene un `tipo` (falsedad, promesa incumplida, cambio de postura, doble rasero): no todo
  es "mentira". En la interfaz se habla de **casos**.
- No se atribuyen delitos ni se informa sobre procesos judiciales abiertos; las resoluciones se citan tal
  cual. De una causa abierta solo se puede citar una declaración del propio político ya publicada, para
  contrastarla con lo que dijo en público, con un contexto neutro y sin resumir la investigación.
- Se incluye la justificación del político cuando la hay.
- Datos de perfiles (cargo, partido): solo lo que sea claro y estable. Ante la duda, se deja vacío.
- Las imágenes de personas y partidos vienen de Wikimedia Commons, siempre con autor y licencia.
- Los recortes de documentos (`documento` en un hito, `npm run capturas`) solo de organismos oficiales
  (BOE, Diarios de Sesiones, La Moncloa, informes de organismos públicos) y de documentos públicos de los
  partidos (programas electorales, ponencias, códigos éticos). **Nunca capturas de prensa.**
  El recorte es la prueba visible; lo que la hace verificable es el enlace a la página, la copia en Web
  Archive y la huella SHA-256 del PDF.
- Los tuits del propio político (o de su partido) pueden llevar su captura (`tuit: {}` en el hito,
  `npm run capturas`), tomada del visor de inserción de X; la cita literal y el enlace con copia en Web
  Archive siguen siendo obligatorios.
- Si una fuente cambia después de publicar (404, versión corregida, documento retirado), se anota en
  `cambiosFuentes` del caso con la fecha de detección y la copia del original, sin valoraciones; sale en el
  caso y en `/cambios-en-fuentes/` (enlace en el pie). Formato en el README.

## Estructura

```
src/content/
  casos/*.mdx       casos (antes, despues, cronologia; esquema en config.ts)
  promesa/*.yaml    archivo de promesas electorales (/promesas)
  perfil/*.yaml     ficha de cada tag: persona o partido, imagen y crédito
  config.ts         esquemas Zod: el build falla si falta una fuente o una fecha no cuadra
src/assets/perfiles/  fotos y logos descargados por `npm run perfiles`
src/assets/pruebas/   recortes de documentos oficiales generados por `npm run capturas`
src/utils/
  casos.ts          consultas y formato: getCasos, getTags, getHitos, resumenHito…
  perfiles.ts       getPerfiles (Map por slug), getPerfil(quien), nombreSinCargo
  busqueda.ts       índice y filtro de texto de /buscar/ y WebMCP; sinonimos.ts, sus grupos de sinónimos
  og.ts             imagen 1200×630 para redes (satori + sharp)
src/layouts/        Base (html, skip link, header, footer) → Default (página con cabecera) y CasoPost
src/components/     ver "Componentes"
scripts/            fuentes.mjs (comprueba enlaces), perfiles.mjs (descarga imágenes), capturas.mjs (recortes de PDF),
                    rastreo.mjs (bandeja diaria de pistas en investigacion/rastreo/),
                    clip.mjs (clips de vídeo para X; guiones en investigacion/clips/, vídeos fuera de git)
```

- Las URLs de los casos son `/casos/<slug>/` y las de tags `/tags/<slug>/`, con el slug de
  `slugifyStr` (`Pedro Sánchez` → `pedro-sanchez`). El archivo del perfil se llama igual que el slug.
- Cada tipo de `TIPOS` (`consts.ts`) tiene su página `/tipos/<tipo>/` con la definición y sus casos,
  y el índice `/tipos/`. `TipoBadge` enlaza ahí. Los cruces persona × tipo no son páginas: van a
  `/buscar/?quien=<slug>&tipo=<tipo>`.
- Cada caso lleva cero, uno o dos `temas` de `TEMAS` (`consts.ts`, con nombre neutro y la descripción que
  sirve de criterio). De momento solo sirven para filtrar: `/buscar/?tema=<tema>`; no salen en la ficha.
- Un `quien` como "Pedro Sánchez (presidente del Gobierno)" se separa en nombre y cargo con
  `nombreSinCargo`; el nombre sirve para buscar su perfil.
- `getCasos()` ordena por la fecha de `despues` (más reciente primero) e incluye borradores solo
  en `astro dev`.

## Sistema de diseño

Todo en [src/styles/global.scss](src/styles/global.scss), con capas
`reset, tokens, theme, base, layout, components, util`. Catálogo visual en `/sistema-diseno`.

- **Los componentes solo usan tokens semánticos** (`--color-text`, `--color-surface`,
  `--color-antes`, `--color-despues`, `--tipo-<tipo>-fg/bg`, `--estado-<estado>-fg/bg`), nunca hex
  sueltos ni la paleta primitiva. El modo oscuro redefine los semánticos en `@mixin tema-oscuro`.
- Escalas: `--text-xs…4xl`, `--space-1…20` (múltiplos de 4 px), `--radius-sm/md/lg/full`,
  `--shadow-sm/md`, `--container`, `--measure`, `--target-min` (44 px), `--altura-cabecera` (la cabecera
  fija: 89 px en móvil, 65 desde md). El `scroll-padding-top` de `html` ya la descuenta para los saltos con
  `#`, `scrollIntoView` y el foco: no pongas `scroll-margin-top` en los destinos (se sumaría).
- Azul = antes, rojo = después. Siempre acompañados del texto "Antes"/"Después": el color nunca es la
  única pista.
- Tipografías: Inter (interfaz) y Source Serif 4 cursiva solo para citas (clase `.cita`).
- Clases compartidas: `.container`, `.page`, `.section`, `.section-header`, `.grid-cards`, `.surface`,
  `.prose`, `.eyebrow`, `.lead`, `.meta`, `.btn .btn--primary/--secondary`, `.link-arrow`, `.sr-only`, `.tabla-datos` (tabla de cifras en el cuerpo de un caso, con `caption`, `scope`, fila `.destacada` y `.nota` de fuentes). Dentro del HTML de un `.mdx`, los enlaces externos van con `<ExtLink href>` (disponible sin importar); los `<a>` a mano no abren en otra pestaña.
- Las imágenes OG (`og.ts`) usan su propia paleta en hex, alineada con los tokens del tema oscuro.

### Componentes

| Componente | Uso |
| --- | --- |
| `CasoCard` | Tarjeta de caso con antes/después; `nivel` del título y `destacada` para portada. Enlace extendido desde el título. |
| `Hito` | Una declaración o hecho: fecha, avatar, cita, recorte del documento, vídeo, contexto y fuente. |
| `Tuit` | Captura de un tuit del propio político bajo la cita, con la fecha de la captura. |
| `Documento` | Recorte de un documento oficial con el fragmento resaltado, enlace a la página, copia archivada y SHA-256. |
| `Avatar` | Foto circular (persona), logo apaisado sobre blanco (partido) o iniciales. Decorativo por defecto (`alt=""`). |
| `Tags` | Chips con mini-avatar que enlazan a `/tags/<slug>/`. |
| `PerfilCard` | Persona o partido en los índices. |
| `TipoBadge`, `EstadoBadge` | Insignias de tipo de caso (enlaza a `/tipos/<tipo>/`; `enlace={false}` dentro de otro enlace) y de estado de promesa. |
| `Compartir` | Web Share si existe (oculta las redes); si no, enlaces a WhatsApp, Telegram, X, Bluesky y Facebook sin scripts de terceros. «Copiar enlace» siempre. Solo título y URL. |
| `ExtLink` | Enlace externo: nueva pestaña, icono y aviso para lectores de pantalla. Úsalo para toda URL externa. |
| `Paginacion` | Anterior/siguiente y números de página (`utils/paginacion.ts`, 12 por página). La página 1 es la base (`/casos/`, `/tags/<slug>/`, `/tipos/<tipo>/`); el resto, `<base>pagina/<n>/`. |
| `CambiosFuentes` | Cambios detectados en las fuentes de un caso; con `caso`, enlaza a él (página `/cambios-en-fuentes/`). |
| `Cronologia`, `Fuentes`, `Fecha`, `Media`, `Logo` | Línea de tiempo, lista de fuentes, fechas con precisión variable, YouTube, marca. |

## Accesibilidad (requisitos, no extras)

- Contraste AA en claro y oscuro para todo texto; bordes de controles ≥ 3:1
  (`--color-border-control`). Al añadir un color, comprobar el contraste en los dos temas.
- Un solo `h1` por página y sin saltos de nivel; las tarjetas reciben el nivel por prop.
- Foco visible global (`:focus-visible`); no quitar `outline` sin alternativa.
- Navegación con `aria-current`, migas con `aria-label`, listas con `aria-label` cuando no hay título.
- Imágenes junto a un nombre: `alt=""`. Imagen principal de una ficha: texto alternativo y crédito.
- Respetar `prefers-reduced-motion`.

## Convenciones

- Código, comentarios, nombres y textos en español.
- En el código el concepto es **caso** (`Caso`, `getCasos`, `CasoCard`, colección `casos`); "mentira"
  solo aparece en textos visibles.
- Fechas en formato largo español con `formatFecha` (en UTC) y precisión de día, mes o año.
- Cifras (norma de la RAE): en los textos propios (título, descripción, `hecho`, `compromiso`, tablas,
  cuerpo), las de más de cuatro cifras se separan en grupos de tres con espacio fino que no se parte
  (U+202F): «3 121 418»; las de cuatro, sin separador: «1568». Años, páginas y números de norma, nunca.
  En las citas literales (`cita`, `destacado` que sale de ella, lo que va entre «») se respeta la forma
  de la fuente: con punto si la fuente usa punto; si usa espacio, el espacio va como U+202F para que no
  se parta. `buscar` e `incluir` de los recortes pueden llevar espacios normales. El build falla si un
  texto visible (frontmatter de casos y promesas, cuerpo de los casos) separa los miles con un espacio
  normal (`utils/cifras.ts`).
- npm es el único gestor (`package-lock.json`). Versiones exactas para fuentes, satori y sharp.
- `npm run build` ejecuta `astro check`: debe terminar con 0 errores antes de commitear.

## Búsqueda

`/buscar/` genera todas las tarjetas en el build con su índice en atributos `data-*` (tema, tipo, tags,
años, texto normalizado con `textoBusqueda`) y un script las filtra; sin JavaScript se ven todas.
Los filtros van en la URL (`?q=&tema=&tipo=&quien=&anio=`) y el número de resultados se anuncia con
`role="status"`. Si el archivo crece mucho (cientos de casos), pasar a Pagefind. El botón «Ver N casos»
lleva a la lista y deja el foco en el número de resultados (en el móvil el formulario ocupa la pantalla);
sin JavaScript se oculta, porque entonces no hay filtro.

La lógica de texto está en `utils/busqueda.ts`, compartida con la herramienta WebMCP: sin tildes ni
mayúsculas, cifras sin separador de miles («1.600» = «1600»), cada palabra al principio de una palabra
del texto («ico» no encuentra «político»), consulta en singular aproximado y cifras enteras. Los
sinónimos y siglas van en `utils/sinonimos.ts` (solo equivalencias claras): el índice de un caso recibe
todo el grupo si contiene uno de sus términos.
