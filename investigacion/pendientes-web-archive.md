# Copias pendientes en Web Archive

Fuentes de casos publicados que aún no tienen copia en Web Archive. Para guardar una, abre en el navegador `https://web.archive.org/save/<URL>`. Cuando esté, Claude lo comprueba con el índice CDX, añade `archivo:` en el caso y la quita de esta lista.

Última revisión: 19-11-2026. Ese día se añadieron 81 copias a 29 casos y 3 promesas (búsqueda en el CDX y, si no había copia, guardado con `web.archive.org/save`). De las copias de PDF se comprobó que estuvieran completas (terminan en `%%EOF`) y, cuando el caso guarda la SHA-256 del recorte, que la huella coincida. Ojo: Web Archive guarda a veces los PDF grandes cortados en 1 MiB (1 048 576 bytes): pasó con DSCD-14-PL-59, cuyas copias de 2021-01, 2021-06 y 2023-10 están truncadas; vale la del 15-12-2021.

- [ ] https://www.juntaelectoralcentral.es/cs/Satellite?c=Page&childpagename=JEC/JEC_layout_HTML&cid=1379062426836&packedargs=esinstruccion%3Dfalse&materias=0&numExpediente=1951&operadoracuerdo=-1&operadorobjeto=-1&template=Doctrina/JEC_DetalleHTML&tipoExpediente=293&tiposautor=0&pagename=jec/wrapper/JEC_Wrapper
  - casos: psoe-junta-electoral-neutralidad-ruedas-de-prensa (acuerdo 439/2026, Bolaños)
  - 06-12-2026: curl da 520 y Chrome 429. Guardar desde el navegador y añadir `archivo:` al hito del 23-11-2026.
- [ ] https://www.interior.gob.es/opencms/export/sites/default/.galleries/galeria-de-prensa/documentos-y-multimedia/balances-e-informes/2026/21_informe_quincenal_acumulado_01-01_al_15-11-2026.pdf
  - casos: sanchez-migracion-irregular-21-por-ciento-donde-lo-dejo-rajoy (fuente y recorte)
  - el guardado con curl da 520 (Cloudflare). Copia local descargada por el usuario el 20-11-2026 en `investigacion/material/cac-27/`, SHA-256 bba22fcb3af0ef16b2db4a65d5d9e88792c2aa80593209416637fb724fcebec6. Al guardarla desde el navegador, comprobar que la copia no es la página de Cloudflare y que la huella coincide.
- [ ] https://www.psoe.es/media-content/2023/10/Intervenci%C3%B3n-inicial-de-Pedro-S%C3%A1nchez-en-el-Comit%C3%A9-Federal-del-28-de-octubre-de-2023.pdf
  - casos: no-aministia-para-politicos-e-independentistas-catalanes (fuente y recorte)
  - la copia guardada el 19-11-2026 es una página vacía de psoe.es (909 bytes), no el PDF: no sirve. Hay una copia antigua de El Independiente (en revision-fuentes.md), pero es otro archivo. Probar a guardarla desde el navegador cuando psoe.es cargue.
- [ ] https://infocuria.curia.europa.eu/tabs/document/C/2024/C-0666-24-00000000RP-01-P-01/ARRET/323833-ES-1-html
  - casos: no-aministia-para-politicos-e-independentistas-catalanes
  - InfoCuria es una aplicación JavaScript: la copia guarda la página sin el texto de la sentencia. El recorte del fallo ya tiene copia (PDF de EUR-Lex).
- [ ] https://www.poderjudicial.es/portal/site/cgpj/viewDocument?ECLI=ECLI:ES:TS:2023:1019
  - casos: marlaska-cese-perez-de-los-cobos-perdida-de-confianza
  - el CENDOJ redirige a un visor con código de verificación: la copia solo guarda el buscador. No se puede archivar.
- [ ] https://www.poderjudicial.es/portal/site/cgpj/viewDocument?ECLI=ECLI:ES:TS:2022:4489
  - casos: solo-si-es-si-jueces-no-cumplen-la-ley
  - igual que la anterior (CENDOJ).
- [ ] https://twitter.com/HoyPorHoy/status/1121678663739564037
  - casos: sanchez-gobernabilidad-partidos-independentistas
  - Web Archive no llega a X (error 523, dos intentos el 19-11-2026). Probar desde el navegador.
  - guardar: https://web.archive.org/save/https://twitter.com/HoyPorHoy/status/1121678663739564037
- [ ] https://www.europapress.tv/politica/1127314/1/urtasun-pregunta-feijoo-lado-insultar-milei-sanchez
  - casos: urtasun-smi-66-por-ciento-desde-que-diaz-es-ministra
  - Web Archive no llega a europapress.tv (error 520, dos intentos el 19-11-2026). Probar desde el navegador.
  - guardar: https://web.archive.org/save/https://www.europapress.tv/politica/1127314/1/urtasun-pregunta-feijoo-lado-insultar-milei-sanchez
- [ ] https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2023/2023-10-30/AC_PO_30_10_23.pdf
  - casos: sanchez-medalla-de-honor-al-gobierno-de-israel
  - fuente del recorte del «antes» (547 640 bytes, SHA-256 86968e49033f688627b2bff980a460541c286c050dc553ce74fdf0d69c295ed6); la copia `20261127103055` está truncada (519 793 bytes, sin `%%EOF`). Volver a guardar desde el navegador otro día: el 27-11-2026 el usuario lo intentó y Web Archive devolvió la misma captura truncada del día. Alternativa: archive.ph y, cuando esté completa, poner su fecha en `archivo` del caso.
  - guardar: https://web.archive.org/save/https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2023/2023-10-30/AC_PO_30_10_23.pdf
- [ ] https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2023/2023-10-30/RA_PO_30_10_23.pdf
  - casos: sanchez-medalla-de-honor-al-gobierno-de-israel
  - fuente del «antes», con la votación (187 097 bytes, SHA-256 1be4a67311af61a6adcfc2a55d58b86dde3d4264d7f27b539031d87207d29f94); la copia `20261127110819` está truncada (183 043 bytes). Volver a guardar desde el navegador otro día: el 27-11-2026 el usuario lo intentó y Web Archive devolvió la misma captura truncada del día. Alternativa: archive.ph y, cuando esté completa, poner su fecha en `archivo` del caso.
  - guardar: https://web.archive.org/save/https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2023/2023-10-30/RA_PO_30_10_23.pdf
- [ ] https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2024/2024-04-30/AC_PO_30_04_24.pdf
  - casos: sanchez-medalla-de-honor-al-gobierno-de-israel
  - fuente y recorte del hito del 30-04-2024 (3 052 376 bytes, SHA-256 05ead7dbe15f168b7c56d13150dc9f32a3e2b29d72f32efd126a566e463baeda); la copia `20261127103102` está truncada (2 795 892 bytes). Volver a guardar desde el navegador otro día: el 27-11-2026 el usuario lo intentó y Web Archive devolvió la misma captura truncada del día. Alternativa: archive.ph y, cuando esté completa, poner su fecha en `archivo` del caso.
  - guardar: https://web.archive.org/save/https://transparencia.madrid.es/UnidadesDescentralizadas/UDCPleno/Actividad/Pleno/2024/2024-04-30/AC_PO_30_04_24.pdf
