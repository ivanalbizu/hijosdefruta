---
name: fuentes-primarias
description: Localiza, descarga, lee y archiva fuentes primarias para hijosdefruta (Diarios de Sesiones del Congreso y del Senado, votaciones, La Moncloa, BOE, INE y otros datos oficiales, resoluciones judiciales de CENDOJ, el Supremo, InfoCuria o EUR-Lex, documentos de partidos y copias de Web Archive). Úsala al buscar la fuente de una cita o un dato, al descargar o leer un PDF oficial, al guardar o comprobar copias en Web Archive, cuando una web bloquee la descarga, al sustituir una fuente de prensa por la oficial o cuando npm run fuentes avise de un cambio.
---

# Fuentes primarias

Reglas de fondo en [CLAUDE.md](../../../CLAUDE.md): cita literal de la fuente primaria, nunca de un
titular; recortes solo de documentos oficiales o públicos de los partidos.

## Orden de preferencia

1. Diario de Sesiones (Congreso o Senado). Si la misma frase está en el DS y en La Moncloa, se cita el DS.
2. Transcripción o vídeo institucional (La Moncloa, canal oficial del Congreso, del partido o del medio).
3. BOE, BOCG, resoluciones judiciales y datos de organismos públicos.
4. Documentos públicos de los partidos (programas, ponencias, códigos éticos, acuerdos).
5. Solo si no hay primaria: agencias (Europa Press, EFE) o la prensa que reproduce la frase literal. Se
   deja constancia de que no se encontró la primaria. Los verificadores son pistas, no fuentes.

**Gastar poco:** lo leído se queda en el contexto toda la sesión. Un PDF se pasa a texto y se busca con
`grep` (no se vuelca entero); una web se lee con curl o con el agente `web-fetch` y una pregunta concreta;
Chrome, solo si la web lo exige, con `get_page_text` o `find` antes que capturas de pantalla.

## Dónde y cómo, por organismo

| Fuente | Dónde | Cómo descargar y notas |
| --- | --- | --- |
| Congreso, Diario de Sesiones | congreso.es → Publicaciones → Diario de Sesiones; buscador de intervenciones. Pleno `DSCD-<leg>-PL-<n>`, comisiones `-CO-`; la Diputación Permanente va en la serie PL | congreso.es da 403 a curl y rechaza descargas en bloque: no cambies el agente. Usa la copia de Web Archive con `id_` (abajo) o pide al usuario que lo descargue. Las versiones corregidas llevan sufijo `-C1`: cita la vigente |
| Congreso, votaciones | Open data: `congreso.es/es/opendata/votaciones?…&targetLegislatura=XIV&targetDate=dd/mm/aaaa`; legislaturas antiguas: `congreso.es/votoplenoh/L<n>/AAAAMMDDNNN.pdf` | Los votos se recogen tal como constan, sin suponer errores. Voto de cada diputado: en Chrome, los enlaces `VOT_*.json` de esa página se leen con `fetch` (`votaciones[].{diputado,grupo,voto}`; probado en X, XII, XIV y XV). Las votaciones por llamamiento (p. ej. la amnistía, 30-05-2024) no están: Diario de Sesiones |
| Congreso, respuestas del Gobierno y BOCG | Iniciativa en congreso.es (p. ej. `congreso.es/l15p/e5/e_0057825_n_000.pdf`). Para encontrarlas, el buscador `congreso.es/es/busqueda-de-iniciativas`: legislatura y campo «Título», que exige todas las palabras; la ficha enlaza la pregunta y la contestación y dice cómo acabó (también los proyectos de ley: «Caducado») | Igual que el DS. El buscador, en Chrome y con el formulario (por script da listas vacías). En Web Archive, busca también la ruta `congreso.es/entradap/l15p/…`, que es la que suele tener copia (cum-28). Para leer un BOCG sin descargarlo, el «texto íntegro»: `congreso.es/es/busqueda-de-publicaciones?p_p_id=publicaciones&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_legislatura=XIV&_publicaciones_id_texto=(BOCG-14-D-203.CODI.)`; la página se cita del PDF. Todas las reformas de la Constitución de una legislatura, con su resultado: tipo «Reforma Constitucional» del buscador de iniciativas (cum-64) |
| Congreso, declaraciones de bienes | Ficha del diputado (`/docbienes/legNN/…pdf`); el código del diputado cambia por legislatura (buscador `searchDiputados`) | Escaneadas: recorte con `documento.escaneado` (README) |
| Senado | senado.es, Diario de Sesiones (`DS_C_15_nnn.PDF`; plenos `DS_P_15_nnn.PDF`) | Descarga automática sin problemas. Copia local de los plenos de la XV (1 a 138) con su texto en `investigacion/material/senado-plenos-xv/` (ver su LEEME): busca ahí antes de descargar |
| Cortes de Castilla-La Mancha | Diarios de Sesiones: `cortesclm.es/web2/paginas/publicaciones/diario/pleno/pleno<leg>/pdf/<nnn>.pdf` (IX = 2015-2019, X, XI); comisiones en `diario/comision/comision<leg>/pdf/<nnn><código>.pdf` (Asuntos Generales: `ASGE`/`ASGR`). Lista de una legislatura: POST a `web2/paginas/cdiario.php` con `legislatura=<n>&tipo=pleno` (o `comisiones`) | Sin buscador de texto: se descargan todos los PDF de la legislatura (≈100, en paralelo con `xargs -P 6`) y se buscan con `pdftexto.mjs`. Un número que no existe devuelve una página HTML con estado 200 (curl `-f` no falla): comprobar que empieza por `%PDF`. `web.archive.org/save` da 520: suele haber copias antiguas (CDX), que hay que comparar con la SHA-256 del original |
| Parlamento de Navarra | Diarios de Sesiones: `parlamentodenavarra.es/sites/default/files/diarios-sesiones/Plen<leg><nnn>.pdf` (IX = 2015-2019, con nombres variables: `diario-sesiones-Plen9…`, `Pleno9…`, `PLEN9145`, `…_0`; X = 2019-2023: `Plen10002` es la investidura de 2019; XI: `Plen11…`); comisiones, `diarios-sesiones/<código><leg><nnn>.pdf` (Derechos Sociales: `DERE`); boletines, `boletines/B<año><nnn>.pdf`; memorias anuales, `memorias-actividad/MEMO<aabb>.pdf` (hasta `MEMO2324`), con la lista completa de proyectos, proposiciones y mociones: lo más rápido para saber si una ley prometida llegó a entrar | Los PDF se bajan con curl; las páginas HTML dan 403 (Cloudflare): se leen en Chrome. Texto con `pdftexto.mjs --todo` y se separan los turnos por `SRA. CHIVITE NAVASCUÉS:`. Que falte un número al bajar la serie no indica el último: la memoria anual dice cuál fue (`DP: nnn`). Textos ya bajados, en `investigacion/material/navarra-*` (ver su LEEME) |
| Gobierno de Navarra | Cumplimiento del acuerdo de gobierno, compromiso a compromiso («No iniciado», «En proceso», «Finalizado»): `gobiernoabierto.navarra.es/es/gobernanza/rendicion-de-cuentas/gobierno-de-navarra` (balances de 2023-24 y 2025). Leyes previstas cada año: `gobiernoabierto.navarra.es/es/gobernanza/planes-y-programas-accion-gobierno/plan-anual-normativo` (planes de 2020 a 2027 y su **informe de evaluación**, que dice por qué no se aprobó cada norma). Borradores y procesos participativos: `participa.navarra.es` (buscador `search?term=…`). Programas de los partidos en las forales de 2023: `parlamentodenavarra.es/sites/default/files/contenido-estatico-archivos/<partido>.pdf` (`PSN.pdf`, `Geroa%20Bai.pdf`) | Todo se baja con curl. Los enlaces a los PDF de participa.navarra.es caducan en una semana: enlazar la página del proceso y guardar el PDF. `web.archive.org/save` da 520 (23-12-2026), pero hay copias antiguas de varios (CDX): comparar la SHA-256. Modificaciones de una ley foral: BOE, `boe.es/eli/es-nc/lf/AAAA/MM/DD/<núm.>` (análisis) y `/con` (consolidada) |
| Junta General del Principado de Asturias | jgpa.es (Diarios de Sesiones, Boletín Oficial de la Junta General); las publicaciones están en `agoranet.jgpa.es`: buscador `docuAst/SInicial?HC=1` (diarios) y `HC=0` (boletines), con legislatura, fechas, serie y texto; PDF en `documentos/Diarios/PDF/<leg>J<nnn>.pdf` (pleno; investidura de 2019: `11J002`) y `documentos/Boletines/PDF/<leg>A-<nnnn>.pdf` (serie A, número y trámite: `12A-4401` = 44.1) | `jgpa.es` tiene un control de Cloudflare que en Chrome pasa solo (curl recibe «Just a moment…»); `agoranet.jgpa.es` y sus PDF se bajan con curl, pero el buscador hay que usarlo desde Chrome (por POST con curl da error). Los discursos del presidente están en PDF en `actualidad.asturias.es/documents/533407/0/<fecha>+…pdf` (investidura de 2023: `2023_07_18+ITV+Presidente+pleno+de+eleccion+de+presidente.pdf`). Leyes: API del BOE con `departamento@codigo:8150` (solo trae las consolidadas: comprobar en el BOPA). `web.archive.org/save` dio 520 con los PDF del Principado (09-12-2026) |
| Parlamento de Canarias | Diarios de Sesiones: `parcan.es/files/pub/diarios/<leg>l/<nnn>/ds<nnn>.pdf` (XI = 2023-2027: `11l/003` es la investidura de Clavijo; publicados hasta el 119 a 09-12-2026) | Descarga directa; para buscar, todos en paralelo (`seq -f '%03g' … \| xargs -P 8`) y `pdftexto.mjs --todo`. Los turnos empiezan en línea propia: `El señor presidente de Canarias (Clavijo Batlle):`, y los diputados sin paréntesis (`El señor Franquis Vera:`). Web Archive suele tener copias: comparar la SHA-256 |
| Les Corts Valencianes | Resoluciones aprobadas (PDF del BOCV): `cortsvalencianes.es/ca-va/activitat/resolucion?title=<palabra>&field_date_value=AAAA-MM-DD&field_date_value_1=AAAA-MM-DD&items_per_page=50`, en valenciano («finançament»). Diarios de Sesiones a texto completo: POST a `cortsvalencianes.es/publicaciones-CV/obtenerListaNumerosDS` con `idioma=ca_VA&rpp=-1&member=1&f_legislatura=XI&insf_texto=<frase>` (`insf_orador_normalizado`, `f_numero`); por mes, `obtenerCalendarioDS` con `data=AAAA-MM-01`; PDF, `obtenerPdfDS?f_clave_dscv=XI  000460` (la clave, con sus espacios). Comisiones: lo mismo con `DSC` y `f_clave_dsccv` | Curl con user-agent de navegador. Buscar en castellano y en valenciano. Las votaciones dan totales, no votos por grupo. En el texto extraído del PDF faltan puntos: la cita se copia de la API o mirando la página. `web.archive.org/save` da 520 (28-12-2026) |
| Ayuntamiento de Madrid (Pleno) | Diarios de Sesiones: `transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/<año>/<aaaa-mm-dd>/DS_<n>_PO_<dd>_<mm>_<aa>.pdf` (extraordinarios: carpeta `<fecha> E`, `DS_<n>_PE_…`; el Debate del estado de la ciudad, `<fecha> E Debate`); iniciativas de los grupos en `…/<fecha>/INIC/INICMM/<registro>c.pdf` (Más Madrid) | Curl con user-agent de navegador; `sede.madrid.es` (mismas rutas) responde «Access Denied»: cambiar el dominio. El número del DS no se deduce: buscarlo en la web (`site:transparencia.madrid.es DS PO <fecha>`). Los turnos empiezan por el cargo y el nombre completo, partidos en varias líneas («La portavoz del Grupo Municipal Socialista de…», «El alcalde, don José Luis Martínez-Almeida») |
| La Moncloa | lamoncloa.gob.es/presidente/intervenciones (transcripciones), Consejo de Ministros (referencias y ruedas de prensa) | Las transcripciones tienen PDF para el recorte. Si no hay DS de lo mismo, es la fuente preferente para el presidente y los ministros. Las de las ruedas de prensa del Consejo de Ministros no siguen un patrón de nombre (una URL mal adivinada responde 200 con «Página no encontrada»): se localizan con el buscador por mes de `consejodeministros/ruedas/paginas/index.aspx`, también con curl, reenviando los campos ocultos del formulario con `ddlMonth`, `ddlYear` y `btnSearch` |
| La Moncloa, «Cumpliendo» (qué dice el Gobierno de sus propios compromisos) | `lamoncloa.gob.es/paginas/cumpliendo/index.aspx`: diez informes, de 12-2020 a 07-2026, cada uno con su PDF, la metodología y la hoja de datos (XLSX; desde 12-2022, también CSV). El último de la XIV legislatura: `lamoncloa.gob.es/Documents/Dic2022/Descargable_csv_Dic_22.csv` (1513 compromisos). El último de la XV: `lamoncloa.gob.es/Documents/2026/compromisos-medidas-clasificaciones-cumpliendo-julio.csv` (203) | **Hasta 12-2022 dan el estado de cada compromiso** («Cumplido», «En proceso» con avances, sin avances o en tramitación por terceros, «No iniciado», «Decaído»), su origen (acuerdo de coalición, pactos con otros partidos, comparecencias de los ministros, Plan de Recuperación), si sale del discurso de investidura y, desde 12-2021, la condición para darlo por cumplido. **Desde 07-2024 ya no dan el estado**, solo las iniciativas y unos indicadores: sirven para saber qué alega el Gobierno, no si cumplió. El estado es el de la fecha del informe y «Cumplido» es su versión: comprueba en el BOE y en las Cortes qué pasó después. Se baja con curl: separador `;`, saltos de línea dentro de las celdas, a veces cp1252 y, desde 2024, la cabecera en la tercera fila. Web Archive tiene copia de los datos menos los de 12-2025 (de 07-2026, solo el XLSX). Copia local de los tres CSV de 12-2022, 12-2025 y 07-2026 en `investigacion/material/cumpliendo/`. Ejemplo: `sanchez-la-legislatura-de-la-financiacion-autonomica` |
| BOE | boe.es/buscar/doc.php?id=BOE-A-AAAA-NNNNN | Enlaza la ficha del BOE; el PDF, para el recorte. **Contar normas** («hemos aprobado N leyes»): sumarios diarios en `boe.es/datosabiertos/api/boe/sumario/AAAAMMDD` con `Accept: application/json` (de 5 a 8 peticiones a la vez y repetir los días que fallen; con 56 se perdieron 42). Ya está hecho del 03-12-2019 al 26-12-2026, también para las leyes autonómicas: `investigacion/material/simancas/boe/contar.py <desde> <hasta> [departamento]`. Un decreto-ley no es una ley: el Gobierno suma en sus «leyes» los convalidados y las reformas de la Constitución (sim-03) |
| Diarios oficiales autonómicos | El BOE publica las leyes de todas las comunidades, pero solo los decretos-ley de algunas (Cataluña, Baleares, Canarias, Navarra, Aragón y Extremadura; no los de la Comunitat Valenciana ni Andalucía). Copias de los PDF de cada diario en `boe.es/ccaa/<dogc, dogv…>/<año>/<núm.>/<f o r>NNNNN-NNNNN.pdf`, también las resoluciones que convalidan un decreto-ley | DOGV (Comunitat Valenciana), JSON público con curl, de 4 en 4: índice por tipo (`dl`, `l`) en `dogv.gva.es/dogv-portal/disposicion/navegacionDisposiciones?tipoRangoDisposicion=dl&anyo=2025&mes=12&tipoJurisdiccion=es-vc&lang=es` y, por día, `…/disposicionesPorTipoYFecha?…&date=2025-12-26&page=0&size=50&sort=fechaPublicacion`; búsqueda por título, POST a `dogv-portal/dogv/search` con `texto`, `soloTitulo` y fechas `dd-mm-aaaa`. Las convalidaciones se titulan «convalidación», «validación» o, en valenciano, «validació» |
| Datos | INE (tablas por número, p. ej. EPA 65109), Interior (balances e informes quincenales), Ministerio de Vivienda (apps.fomento.gob.es/BoletinOnline2), DataComex, Banco de España, REE, CSN, Portal de Transparencia | interior.gob.es está tras Cloudflare: usa copias de Web Archive (CDX) y comprueba que no sean la página de Cloudflare. Los Excel se leen con `xlrd`/`openpyxl` en un venv del scratchpad. INE por API con curl: `servicios.ine.es/wstempus/js/ES/SERIES_TABLA/<tabla>?page=N` para el código de la serie y `DATOS_SERIE/<código>?date=AAAAMMDD:AAAAMMDD` para los valores (IPC: general IPC251852, electricidad IPC252170 de la tabla 50904; hasta 01-2023 el IPC de la electricidad solo recoge la tarifa regulada, PVPC). Deuda de las comunidades: Boletín Estadístico del Banco de España, tablas 13.10 (% del PIB) y 13.9 (millones), en PDF de una página (`bde.es/webbe/es/estadisticas/compartido/datos/pdf/a1310.pdf` y `a1309.pdf`; columnas de Total, Andalucía… Navarra es la 16.ª); el PDF solo trae los trimestres recientes: la serie trimestral completa, en `…/datos/csv/be1310.csv` y `be1309.csv`. Lo que «dejó» un gobierno que sale a mitad de año se mira en el trimestre del relevo, no al cierre del año (chv-07). Se revisan con cada publicación: para comparar con una frase, la versión anterior a la frase en Web Archive (CDX), con `id_`. En las filas trimestrales («24 IV», «25 I») cambia el número de columnas: leer las anuales |
| Tribunal Supremo y CGPJ | CENDOJ (por ECLI); notas de prensa en poderjudicial.es | CENDOJ pide código de verificación: no lo automatices; el usuario copia el párrafo y se enlaza por ECLI, sin recorte ni copia archivada. Las notas de prensa se descargan con curl. Las resoluciones se citan tal cual |
| TJUE | InfoCuria (`infocuria.curia.europa.eu/tabs/document/…-ES-1-html`, ábrelo en Chrome: es una aplicación JavaScript), EUR-Lex (PDF por CELEX) | EUR-Lex descarga con curl y sirve para el recorte; curia.europa.eu bloquea la descarga automática |
| Comisión Europea y Consejo de Europa (qué dicen de España) | Informe anual sobre el Estado de Derecho, capítulo de España, en español: `commission.europa.eu/document/download/<id>_es?filename=…coun_chap_spain_es.pdf`; los enlaces de cada año, en `commission.europa.eu/publications/<año>-rule-law-report-communication-and-country-chapters_en` (429 si se piden varios seguidos). El Consejo publica el mismo texto con otra paginación (`data.consilium.europa.eu/doc/document/ST-11674-2026-ADD-10/es/pdf`, el de 2026). GRECO: `rm.coe.int`, a veces en español | Los de la Comisión y el Consejo se bajan con curl, y los de la Comisión tienen copias en Web Archive del día en que salieron. EUR-Lex puede devolver 202 y un archivo vacío, y rm.coe.int da 403: usa las copias de Web Archive. Comprueba si hay corrección (`-REV-1`) y a quién se refiere la frase (el GRECO evalúa por separado a los altos cargos y a la Policía y la Guardia Civil) |
| Ayuntamientos | Repositorios municipales (bcnroc.ajuntament.barcelona.cat para Barcelona) | bcnroc falla por la cadena de certificados: que lo descargue el usuario |
| Partidos | Webs oficiales (esquerra.cat, podemos.info…), programas en `investigacion/material/` (PSOE 2015, 2016, 2019 y 2023) | psoe.es a menudo no carga ni en Chrome (cuerpo vacío): pide al usuario que lo busque y descargue. podemos.info da 403 de Cloudflare a `npm run fuentes`, que puede tapar un 404: compruébalo con curl y un user-agent de navegador. Los documentos éticos de 2016, 2020 y 2021 ya no están (el vigente es `wp-content/uploads/2025/04/Documento-Etico-V-ACE.pdf`); se citan por su copia de Web Archive (14-12-2026) |
| X (tuits de la cuenta del político) | Búsqueda avanzada en Chrome con la sesión del usuario: `from:<cuenta> since:AAAA-MM-DD until:AAAA-MM-DD (palabra OR palabra)`, pestaña «Más reciente» (`&f=live`). Se cita `https://x.com/<cuenta>/status/<id>` con copia de Web Archive. Guardar una nueva da 523 (12-2026), pero muchos tienen ya una automática del minuto en que se publicaron (de 2019 a mediados de 2022 y desde 2025, sobre todo): CDX con `twitter.com/<cuenta>/status/<id>` (en HTML hasta 2022; después, `application/json` con estado `-`, que trae el texto íntegro y los enlaces a las imágenes) | Script [x-busqueda.js](x-busqueda.js) con `javascript_tool`: desplaza por tramos (límite de 45 s), vuelca en el `body` y se lee con `get_page_text`. X corta hacia la 3.ª búsqueda seguida («Algo salió mal», o cero resultados): dos por tanda. **Mira siempre las imágenes del tuit antes de proponerlo**: pueden traer el desglose o el contexto que falta en el texto (sim-03). X ignora tildes y mayúsculas («Mas» trae cualquier «más»). Las frases entre comillas o con @usuario son del citado, no del titular de la cuenta. Anota cada búsqueda con el rango **cubierto** (ejemplo: `investigacion/candidatos/twitter-sanchez.md`) |
| Prensa y verificadores | — | newtral.es, elpais.com y elcomercio.es no se leen con las herramientas: no lo sortees; pide al usuario que pegue el texto. Los clips de TikTok o Instagram de cuentas oficiales son pistas para llegar al vídeo completo |

Vídeos y audios (YouTube, RTVE Play, Telecinco, Onda Cero, 3Cat): /transcribir.

## Cuando una web bloquea

No se fuerzan los bloqueos (agentes falsos, saltar Cloudflare o códigos de verificación). En orden:

1. Copia de Web Archive con `id_`, que sirve los bytes originales con curl:
   `https://web.archive.org/web/<timestamp>id_/<url>`, con el timestamp de una copia buena del CDX
   (abajo) y comprobada.
   Siempre con `curl --compressed`: a veces llega en gzip y sin esa opción parece un PDF cortado, más pequeño y sin
   `%%EOF` (pasó con tres PDF del Pleno de Madrid el 27-11-2026). Antes de darla por truncada, comparar la SHA-256.
2. Pedir al usuario que lo descargue en el navegador a `investigacion/material/<caso>/` con **el mismo
   nombre de archivo** que en la URL: `npm run capturas` usa esa copia local como último recurso.
3. Si es texto (prensa, CENDOJ), que lo pegue el usuario. El texto pegado no se guarda en el repo.

## Leer un PDF

No hay `pdftotext`. Usa el script de esta skill, que usa el `pdfjs-dist` del proyecto:

```bash
node .claude/skills/fuentes-primarias/pdftexto.mjs doc.pdf                        # páginas, SHA-256, ¿%%EOF?
node .claude/skills/fuentes-primarias/pdftexto.mjs doc.pdf "fragmento" "otro"     # página y contexto
node .claude/skills/fuentes-primarias/pdftexto.mjs doc.pdf --pagina 14            # texto de una página
```

La búsqueda no distingue mayúsculas, tildes, comillas ni guiones de partición, pero el contexto se muestra
con el texto original: la cita se copia de ahí, no del fragmento buscado.

## Web Archive

- **Buscar copias:** `https://web.archive.org/cdx/search/cdx?url=<url>&output=json&filter=statuscode:200&fl=timestamp,original`.
- **Guardar:** `https://web.archive.org/save/<url>` (funciona con curl; con congreso.es da 520 y al
  usuario le funciona en Chrome en incógnito). Lo que no se pueda guardar va a
  [investigacion/pendientes-web-archive.md](../../../investigacion/pendientes-web-archive.md) y lo
  intenta el usuario más tarde.
- **Comprobar las copias de PDF antes de usarlas:** Web Archive corta a veces los PDF en 1 MiB
  (1 048 576 bytes). La copia debe terminar en `%%EOF` y, si el caso guarda la SHA-256 del recorte,
  coincidir con ella (`pdftexto.mjs` muestra ambas cosas).
- No sirven las copias de aplicaciones JavaScript (InfoCuria guarda la página sin la sentencia) ni las que
  guardan una página de error o de Cloudflare. archive.ph es la alternativa cuando existe una copia allí.
- Si la SHA-256 de un recorte sale de la copia de Web Archive y no del original, se pone a mano; tras
  `npm run capturas -- --forzar` hay que reponerla.

## Sustituir fuentes de prensa por oficiales

El inventario está en [investigacion/revision-fuentes.md](../../../investigacion/revision-fuentes.md).
Propón la fuente oficial y aplícala cuando el usuario lo diga; no elimines una fuente débil sin su
aprobación.

## Cuando una fuente publicada cambia

Si `npm run fuentes` (o una revisión) detecta que un documento citado ha cambiado, se ha movido o ha
desaparecido:

1. Compara el original (copia archivada, SHA-256 guardada) con la versión vigente y anota solo hechos: qué
   cambia y si afecta a la cita.
2. Actualiza los enlaces a la versión vigente y regenera el recorte (`npm run capturas -- <slug> --forzar`).
3. Añade la entrada en `cambiosFuentes` del caso con la fecha de detección (formato en el README). Sale en
   el caso y en `/cambios-en-fuentes/`.

Los avisos de `npm run fuentes` por 403 o 429 son a menudo bloqueos a bots (podemos.info, interior.gob.es):
compruébalos a mano antes de tratarlos como un cambio.
