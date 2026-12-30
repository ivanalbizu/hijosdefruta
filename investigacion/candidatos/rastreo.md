# Candidatos · Rastreo de campaña

Parte del registro de candidatos: resumen y criterios en [../candidatos.md](../candidatos.md).

> Cerrados (descartados, publicados, duplicados…): [cerrados/rastreo.md](cerrados/rastreo.md). Búsqueda: `grep -r` sobre `investigacion/candidatos/`.

## Origen: bandejas de `npm run rastreo` (desde el 19-11-2026)

Pistas de verificadores, La Moncloa y canales de YouTube de los partidos durante la campaña de las
generales del 29-11-2026. Cada bandeja está en `investigacion/rastreo/AAAA-MM-DD.md`; el origen de cada
candidato indica la bandeja y la entrada.

### ras-09 · Saiz: el déficit de la Seguridad Social, del 1,4 % del PIB en 2018 a «por debajo del 0,3%»
- **Estado:** débil
- **Origen:** bandeja del 15-12-2026, pasada de las 19:09, La Moncloa 15-12 («El Gobierno aprueba la revalorización de casi 13 millones de pensiones y prestaciones en 2027»), y tuit del PSOE señalado por el usuario (x.com/PSOE/status/2132801512246223274: Saiz, «Ningún gobierno ha dejado en herencia un sistema público de la Seguridad Social y de las pensiones tan robusto como este»).
- **Persona / tipo propuesto:** Elma Saiz (ministra de Inclusión y portavoz del Gobierno en funciones) / falsedad, si el dato no cuadra
- **Antes:** —
- **Después:** 15-12-2026 · rueda de prensa del Consejo de Ministros, según el resumen de La Moncloa (lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/151226-rueda-prensa-ministros.aspx): «en 2018 nos encontramos con un déficit del 1,4 % del PIB y lo dejaremos por debajo del 0,3%»; también que la pensión media sube un 28,1 % de 2018 a 2026 (sin comillas) y «la menor brecha de género en materia de pensiones de la historia». La transcripción oficial no estaba publicada el 15-12 (el índice de ruedas solo llegaba al 9-12); el vídeo está en esa página (capítulo de pensiones en 00:33, preguntas desde 08:47). La frase del tuit no está en el resumen: sería de las preguntas.
- **Justificación del político:** —
- **Búsquedas (15-12-2026):** resumen y referencia del Consejo de Ministros (La Moncloa); transcripción, aún no publicada. Sin buscar todavía el déficit de la Seguridad Social de 2018 (IGAE, contabilidad nacional, subsector Administraciones de Seguridad Social).
- **Notas / veredicto:** **débil.** «Ningún gobierno… tan robusto» es una valoración, no un dato. El 1,4 % de 2018 se puede comprobar con la IGAE; el «por debajo del 0,3%» es para el cierre de 2026, que la IGAE no publica hasta la primavera de 2027. Debilidad conocida: la bajada del déficit se debe en buena parte a las transferencias del Estado a la Seguridad Social (Ley 21/2021); es un dato que no se mide igual que en 2018 si no se descuentan. El 28,1 % de la pensión media no es el del tuit del PSOE «La herencia socialista» (937 → 1379 €, +47 % nominal): ¿es en términos reales? Ver usr-14. Reabrir con la transcripción y los datos de la IGAE de 2026.

### ras-14 · Saiz: la pensión media de jubilación «va a subir un 4,7%»
- **Estado:** débil
- **Origen:** bandeja del 30-12-2026, pasada de las 19:40, vídeos del PSOE («PSOE / Elma Saiz atención a medios», 30-12)
- **Persona / tipo propuesto:** Elma Saiz (ministra de Inclusión en funciones) / falsedad
- **Lo que dijo:** 30-12-2026 · canal del PSOE, youtube.com/watch?v=-4UcZ2sH-Xo&t=154s, 2:38–2:45: «también hemos conocido el dato que la pensión media de jubilación va a subir un 4,7% en relación al año anterior. Ese es el legado» (transcripción, sin confirmar)
- **El dato:** nómina de diciembre, publicada el 29-12-2026: la pensión media **del sistema** es de 1379,3 €, un 4,7 % más que un año antes; la **de jubilación**, 1580,7 €, un 4,5 % más (solo en prensa: <https://www.infobae.com/espana/agencias/2026/12/29/la-nomina-de-las-pensiones-supera-los-14610-millones-en-diciembre-un-626-mas/>). Lo que sube en 2027 es un 3,5 % con carácter general y entre un 8,8 % y un 14,2 % las mínimas y no contributivas (<https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/171226-revalorizacion-pensiones.aspx>)
- **Justificación del político:** —
- **Búsquedas (30-12-2026):** inclusion.gob.es y revista.seg-social.es dan 403 a curl: falta la nota oficial de diciembre
- **Notas / veredicto:** **débil.** Cambia el indicador (4,7 % es el del sistema; el de jubilación es 4,5 %, diferencia mínima, como gem-32) y el tiempo verbal: es lo que ya ha subido, no lo que va a subir. Ganaría peso si repite el 4,7 % como subida de 2027

### ras-15 · Armengol: hablar las propuestas con los grupos, «lo que siempre hemos hecho en esta casa»
- **Estado:** por investigar
- **Origen:** bandeja del 30-12-2026, pasada de las 19:40, vídeos del PSOE («PSOE / Declaraciones Francina Armengol», 29-12)
- **Persona / tipo propuesto:** Francina Armengol / doble rasero
- **Después:** 29-12-2026 · youtube.com/watch?v=dmaqE6JKloA&t=632s, 10:32–11:15 (subtítulos automáticos, sin escuchar): «el funcionamiento inicial no ha sido plantear una propuesta y hablarla con los grupos, que creo que es lo que siempre hemos hecho en esta casa […] directamente nos plantean una propuesta unilateral sin documentación, sin ninguna explicación previa y sin ninguna negociación previa». Habla de los recursos de los grupos parlamentarios
- **Antes:** pendiente. Idea, **de memoria y sin comprobar**: el 17-08-2023, en su primer discurso como presidenta del Congreso, anunció el uso de las lenguas cooficiales, y se usaron en septiembre antes de reformar el Reglamento. Fuente: Diario de Sesiones, DSCD-15-PL-1
- **Búsquedas (30-12-2026):** la copia de Web Archive del DS dio 429; congreso.es no se descarga con curl
- **Notas / veredicto:** el «creo que» la suaviza. Haría falta una decisión suya tomada sin hablarla antes con los grupos, que conste en el Diario de Sesiones o en un acuerdo de la Mesa
