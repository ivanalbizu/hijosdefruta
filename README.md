# hijosdefruta

Hemeroteca de contradicciones de políticos españoles: lo que dijeron frente a lo que dijeron o hicieron
después, con la cita literal y la fuente de cada declaración.
Sitio estático hecho con [Astro](https://astro.build), publicado en <https://hijoputismo.com>.

## Comandos

El proyecto usa **npm**: el único lockfile es `package-lock.json`.

| Comando           | Acción                                                  |
| :---------------- | :------------------------------------------------------ |
| `npm install`     | Instala dependencias                                    |
| `npm run dev`     | Servidor local en `localhost:4321` (muestra borradores) |
| `npm run build`   | Valida el contenido y genera el sitio en `./dist/`      |
| `npm run preview` | Sirve el build localmente                               |
| `npm run fuentes` | Comprueba que fuentes, copias archivadas y vídeos siguen vivos |
| `npm run perfiles` | Descarga de Wikimedia Commons la foto o el logo de los perfiles que no la tienen |
| `npm run capturas -- <slug>` | Genera los recortes resaltados de los documentos oficiales de un caso |
| `npm run favicons` | Regenera `favicon.ico`, `apple-touch-icon.png` y los iconos del manifest desde `public/favicon.svg` |
| `npm run clip -- <slug>` | Monta el clip de vídeo para X de un caso a partir de su guion (`--lista`: estado de todos) |
| `npm run rastreo` | Recoge lo nuevo de verificadores, La Moncloa y los canales de los partidos en una bandeja de pistas |

## Añadir un caso

Cada caso es un archivo en `src/content/casos/*.mdx` y se publica en `/casos/<nombre-del-archivo>/`
(y aparece en `/tipos/<tipo>/` según su `tipo`). Las pruebas van en el frontmatter y el
esquema de [`src/content/config.ts`](src/content/config.ts) las valida: **si falta una fuente, una
fecha está mal o la cronología está desordenada, el build falla**.

```yaml
title: 'Titular'
description: 'Resumen del antes y el después'
tipo: promesa-incumplida # falsedad | promesa-incumplida | cambio-de-postura | doble-rasero
temas: [pactos, cataluna] # 0-2 de TEMAS (src/consts.ts), el principal primero; para filtrar en /buscar/
pubDate: 2026-11-09
revisado: 2026-11-09 # última comprobación de citas y enlaces
draft: true # no se publica hasta ponerlo a false
tags: [PSOE, Pedro Sánchez]
antes: # lo que dijo o hizo primero
  fecha: 2019-11-04 # o 2019-11 / 2019 si no se conoce el día
  quien: Pedro Sánchez (candidato del PSOE)
  cita: 'Palabras literales' # o `hecho:` si no es una declaración
  destacado: 'Palabras [...] literales' # opcional: lo que sale en la imagen para redes
  contexto: 'Debate electoral en RTVE'
  fuente:
    url: https://…
    medio: Diario de Sesiones del Congreso
    archivo: https://web.archive.org/… # copia por si el original desaparece
  video: # opcional
    id: XXXXXXXXXXX
    start: 57 # segundo en que empieza la cita
despues: # lo que lo contradice (mismos campos)
cronologia: [] # hitos intermedios (mismos campos), en orden
```

El cuerpo del `.mdx` es opcional y sirve para matices o contexto.

### Cambios en las fuentes

Si una fuente cambia después de publicar el caso (un Diario de Sesiones sustituido por una versión corregida,
un documento movido o retirado), se actualizan los enlaces a la versión vigente, se regenera el recorte
(`npm run capturas -- <slug> --forzar`) y se anota el cambio en `cambiosFuentes`. Se muestra en el caso y en
`/cambios-en-fuentes/`, enlazada desde el pie de página.

```yaml
cambiosFuentes:
  - detectado: 2026-11-17 # cuándo lo vimos
    documento: Diario de Sesiones del Congreso, núm. 212
    original: https://… # dirección con la que se citó
    copiaOriginal: https://web.archive.org/… # copia del original
    actual: https://… # versión vigente, si la hay
    cambio: 'Qué ha cambiado, solo hechos'
    estado: pendiente # pendiente | comprobado (tras comparar el original con la versión actual)
    comprobadoEl: 2026-11-17 # opcional, con estado comprobado
    afectaCita: false # opcional: ¿cambia el texto citado?
```

Los campos no se llaman `url` ni `archivo` para que `npm run fuentes` no compruebe la dirección antigua.

## Archivo de promesas

`src/content/promesa/*.yaml` guarda promesas electorales en el momento en que se hacen, con su
fuente, y se publican en `/promesas`. Campos: `fecha`, `quien`, `partido`, `compromiso` (lo prometido,
tal como lo recoge la fuente), `cita` opcional (literal), `contexto`, `tema`, `campana`, `fuente`,
`video` opcional, `estado` (`pendiente`, `cumplida`, `incumplida`, `parcial`) y `caso` (el slug de la
ficha que la contrasta, cuando la haya).

## Recortes de documentos oficiales

Un hito puede mostrar un recorte del documento original con el fragmento citado resaltado. Se usan
documentos de organismos oficiales (BOE, Diarios de Sesiones, transcripciones de La Moncloa, informes
de organismos públicos) y documentos públicos de los partidos (programas electorales, ponencias,
códigos éticos), **nunca capturas de prensa**.

```yaml
antes:
  cita: '…'
  fuente: { … }
  documento:
    url: https://…/documento.pdf # PDF oficial (puede ser distinto de fuente.url)
    buscar: ['fragmento literal'] # opcional: lo que se resalta; por defecto, la cita
    incluir: ['frase de contexto'] # opcional: entra en el recorte sin resaltar
```

`npm run capturas -- <slug>` descarga el PDF (o su copia en Web Archive), localiza el texto, resalta
el fragmento, guarda el recorte en `src/assets/pruebas/<slug>/` y añade al hito `imagen`, `pagina` y
`sha256`. En una página a dos columnas, el recorte se limita a la columna de la cita; si la cita sigue en la otra
columna, salen los dos trozos, uno debajo de otro. En la ficha se muestra con un enlace a la página del original, la copia archivada y la huella
SHA-256 del PDF, para que cualquiera pueda comprobar que es el mismo documento.

Si el PDF es un escaneado sin capa de texto (p. ej. las declaraciones de bienes del Congreso), no hay
nada que buscar: en lugar de `buscar`, se indica la zona a mano, en puntos PDF desde la esquina
superior izquierda (una página A4 mide 595 × 842), y se revisa el recorte generado:

```yaml
  documento:
    url: https://…/escaneado.pdf
    escaneado:
      pagina: 2
      recorte: [44, 62, 568, 163] # [x0, y0, x1, y1]
      resaltar: [[137, 126, 566, 160]]
```

### Capturas de tuits

Cuando la fuente de un hito es un tuit de la cuenta del propio político (`fuente.url` en
`https://x.com/<cuenta>/status/<id>`, con su copia de Web Archive), se añade `tuit: {}` al hito y
`npm run capturas -- <slug>` abre el visor de inserción de X (sin sesión) en un Chromium sin interfaz,
recorta la tarjeta, la guarda como `src/assets/pruebas/<slug>/tuit-<id>.webp` (WebP sin pérdida, como los recortes) y escribe `imagen` y
`capturado`. La ficha la muestra bajo la cita, que sigue siendo el texto literal. El navegador se busca en
la variable `CHROME`, en la caché de Playwright o en las rutas habituales del sistema. Solo tuits del
propio político o de su partido, nunca de medios.

## Perfiles de políticos y partidos

Cada tag puede tener una ficha en `src/content/perfil/<slug-del-tag>.yaml` (`Pedro Sánchez` →
`pedro-sanchez.yaml`) con su foto o logo, que se muestra en `/tags/<slug>/`, en los tags de las
tarjetas y junto a cada cita. Sin ficha se muestran las iniciales.

```yaml
nombre: Pedro Sánchez # igual que el tag
tipo: persona # persona | partido
partido: psoe # opcional: slug del partido, solo si la afiliación es clara y estable
wikidata: Q6070218 # elemento de Wikidata del que sale la imagen
# nombreCompleto y color (#rrggbb, decorativo) para partidos
```

`npm run perfiles` busca la imagen en Wikidata (P18 para personas, P154 para partidos), la guarda en
`src/assets/perfiles/` y añade al YAML el bloque `imagen` con el archivo de Commons, el autor y la
licencia, que se muestran en la ficha y en `/creditos`. Para usar otra imagen, cambia
`imagen.commons` por el nombre del archivo en Commons y ejecuta `npm run perfiles -- <slug>`.

## Sistema de diseño

Los tokens (color, tipografía, espaciado, radios, sombras) están en
[`src/styles/global.scss`](src/styles/global.scss). Los componentes solo usan los tokens semánticos
(`--color-text`, `--color-antes`…), así que el modo oscuro y los cambios de marca se hacen allí. El
catálogo visual está en `/sistema-diseno` (no se indexa ni sale en el sitemap).

## Imagen para redes

Al compilar se genera `/og/<slug>.png` (1200×630) para cada caso, con el antes y el después
enfrentados ([`src/utils/og.ts`](src/utils/og.ts)). Muestra el campo `destacado` o, si no existe, la
cita recortada. `destacado` solo admite trozos literales de la cita o del hecho unidos con `[...]`:
si contiene algo que no está en el original, el build falla.

## Clips de vídeo para X

`npm run clip -- <slug>` monta un clip de 1080×1350 con el vídeo del antes y el del después de un caso,
con rótulos «Antes»/«Después», subtítulos y la URL del caso al final ([`scripts/clip.mjs`](scripts/clip.mjs)).
Cada clip tiene su guion en `investigacion/clips/<slug>.yaml` (cortes, subtítulos, crédito del canal,
notas y publicaciones), que va en git; los vídeos (`videos/`) y los tramos originales descargados
(`fuentes/`) se quedan fuera. Solo vídeo institucional o de los canales de los partidos. Necesita ffmpeg
y yt-dlp (o el comando en `YTDLP`). El procedimiento, en la skill `clip`.

## Comprobar las fuentes

`npm run fuentes` revisa todas las URLs de las fuentes, sus copias en Web Archive y los vídeos de
YouTube, y termina con error si alguna prueba ha desaparecido (404, dominio caído, vídeo eliminado).
Los fallos que pueden ser puntuales (timeouts, bloqueos anti-bots) se marcan como aviso. Web Archive
limita las peticiones, así que la comprobación completa tarda unos minutos;
`npm run fuentes -- --rapido` se salta las copias archivadas.

## Rastreo diario

`npm run rastreo` lee los RSS de los verificadores (Newtral, Maldita, EFE Verifica, Verificat), de
La Moncloa (Consejo de Ministros y presidente) y de los canales de YouTube de los partidos, y escribe
lo nuevo de los últimos 3 días en `investigacion/rastreo/AAAA-MM-DD.md`. De los verificadores solo
quedan las entradas que nombran en el título a una persona o un partido del alcance (los perfiles más
las listas de `investigacion/rastreo/config.yaml`); lo ya visto se guarda en `visto.json` y no se repite.
La bandeja son pistas, no fuentes: se criban con la skill `/bandeja`.

Opciones: `--dias 7` amplía la ventana, `--simular` imprime la bandeja sin escribir nada y `--shorts`
lista también los shorts de YouTube. Las fuentes y los nombres se cambian en `config.yaml`.

**Vigilancia:** la lista `vigilar` de `config.yaml` guarda lo que puede cambiar en un caso ya publicado (por
ejemplo, si un partido publica las cuentas que no publicaba). Cada pasada mira sus páginas y avisa al principio de
la bandeja si aparece lo que se busca (`aparece`) o si ha llegado la fecha de `revisar`. El aviso se repite hasta que
se cambia la fecha o se borra la entrada.

Criterios de clasificación y de fuentes: página [/metodologia](src/pages/metodologia.astro).

