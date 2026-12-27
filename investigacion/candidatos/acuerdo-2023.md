# Acuerdo de gobierno PSOE-Sumar de 2023, entero (petición del usuario, 25-12-2026)

Criba del acuerdo de coalición del 24-10-2023 (48 páginas, unos 200 compromisos) y de lo que Pedro Sánchez repitió o añadió
en su investidura (15-11-2023). Sale de la pista 1 de [cumpliendo-2020.md](cumpliendo-2020.md). Criterio: promesa sin plazo
de una legislatura cerrada (gem-12, tor-06, chv-09); la XV acabó con la disolución del 05-10-2026 (Real Decreto 806/2026,
BOE-A-2026-20742).

**Resultado:** 13 prometedores (acu-01 a acu-04, acu-06 a acu-11 y acu-15, ya publicados), 1 descartado al investigarlo (acu-05), 2 a medio investigar (acu-21 y acu-22), 1 más publicado (acu-24, derivado de acu-14), 1 por investigar (acu-23), 6 débiles y el resto no sigue (lista al final). Donde Sánchez lo dijo en la
investidura, el caso puede ser suyo; donde solo está en el acuerdo, es de PSOE y Sumar.

> Cerrados (descartados, publicados, duplicados…): [cerrados/acuerdo-2023.md](cerrados/acuerdo-2023.md). Búsqueda: `grep -r` sobre `investigacion/candidatos/`.

## Fuentes comunes

- **Acuerdo (24-10-2023):** <https://www.psoe.es/media-content/2023/10/ACUERDO_GOBIERNO_COALICIO%CC%81N_2023-DEF.pdf>, copia
  `20261123062734`, SHA-256 9728b674a8135c1ea001f8b5876498df9d6b6b31049c0949fade1811f2eae285. Se cita como «acuerdo, pág. N».
- **Investidura (15-11-2023):** DSCD-15-PL-7, <https://www.congreso.es/public_oficiales/L15/CONG/DS/PL/DSCD-15-PL-7.PDF>, copia
  `20261026204057`, SHA-256 be4e58a0… (entera en cumpliendo-2020.md). Se cita como «PL-7, pág. N».
- **Proyectos de ley de la XV:** volcado del Congreso del 20-10-2026 (115 proyectos),
  `material/cum-16/ProyectosDeLey__20261020050029.json`. «Ningún proyecto» quiere decir que no está ahí.
- **Decretos leyes posteriores a la disolución (28/2026 a 49/2026, hasta el BOE del 24-12-2026):** el volcado del Congreso no los trae, y acu-05
  cayó por uno. Buscados por palabras clave en el texto de los 22: aparte de acu-05 (35/2026) y de los ya recogidos en acu-01 (36/2026) y acu-03
  (45/2026), ninguno cumple otro compromiso de la tanda. El 49/2026 solo prorroga los descuentos del bono social hasta el 31-01-2027 (acu-06) y el
  31/2026 no cambia la cuantía del IPREM (acu-08). Antes de publicar, mirar los que salgan después.
- **BOE de toda la legislatura (16-11-2023 a 26-12-2026):** `material/acu-15/web/boe/`, con los títulos de cada día (`dias/`) y el texto de las normas con rango de ley (`leyes/`). Sirve
  para comprobar que algo no se aprobó sin repetir la descarga.
- **«Cumpliendo» de 07-2026:** `material/cumpliendo/`, 203 compromisos con sus iniciativas, sin estado.
- **Programa del PSOE para el 29-N-2026:** dirección, copias y huella en cumpliendo-2020.md. Se cita como «programa 2026».
- **Programa del Frente Amplio para el 29-N-2026** (la coalición en la que fue Sumar): <https://frenteamplio.info/pdf/ProgramaFrenteAmplio.pdf>, copia del día de las elecciones `20261129060931`,
  SHA-256 f0534f92cd10f13846268fb73769bee78418c6a67590aac7de3b279b83e6aa61. Cuatro versiones entre el 16 y el 25-11-2026; esta es la última. Vuelve a prometer cosas de casos ya publicados de este
  acuerdo: la ley contra el racismo (pág. 133, acu-10), la de bebés robados (pág. 154, acu-09) y 100 euros más de IPREM (pág. 21, acu-08). Es también el original de la copia de prensa que cita
  `monica-garcia-farmaceutica-publica-hagamoslo-ya` (pág. 29).
- Material descargado: `material/acuerdo-2023/` y `material/investidura-2020/` (fuera de git). Para acu-21, acu-22 y acu-23, `material/acu-15/`: el informe
  del Defensor del Pueblo, el plan de 2024, las dos ruedas de prensa de Bolaños, el BOCG D-258, los Diarios de Sesiones (PL-82 y CM-50), las notas de
  La Moncloa sobre la reforma de la LO 8/2021 y los textos del BOE.

## Prometedores, por orden

### acu-12 · La ley de infraestructuras «mallar»
- **Estado:** prometedor (interés bajo)
- **Origen:** acuerdo, pág. 31
- **Persona / tipo propuesto:** PSOE y Sumar / promesa incumplida
- **Antes:** 24-10-2023 · «Aprobaremos una Ley de infraestructuras mallar para que las redes de comunicación de nuestro país se desplieguen de forma mallar por todo el territorio y no de forma radial» (acuerdo, pág. 31)
- **Después:** ningún proyecto; ni «Cumpliendo» ni el programa de 2026 la nombran
- **Justificación del político:** no encontrada
- **Búsquedas:** volcado de proyectos, «Cumpliendo», programa 2026, una búsqueda web sin resultados
- **Notas / veredicto:** limpio, pero poco conocido; mejor como promesa en `/promesas` que como caso

### acu-13 · La Estrategia de Transición Justa «en 2024»
- **Estado:** prometedor (interés bajo)
- **Origen:** acuerdo, pág. 15
- **Persona / tipo propuesto:** PSOE y Sumar / promesa incumplida
- **Antes:** 24-10-2023 · «se elaborará una nueva Estrategia de Transición Justa en 2024» (acuerdo, pág. 15)
- **Después:** 01-12-2025 · el Ministerio abre la consulta previa de la Estrategia 2026-2030 (<https://www.miteco.gob.es/es/prensa/ultimas-noticias/2025/diciembre/miteco-inicia-el-proceso-participativo-para-disenar-la-estrategi.html>, copia `20260118131259`), hasta el 01-02-2026. No consta su aprobación
- **Justificación del político:** no encontrada
- **Búsquedas:** La Moncloa, MITECO y una búsqueda web
- **Notas / veredicto:** promesa con fecha y retraso probado; candidata a `/promesas`

## A medio investigar

### acu-14 · Almaraz y el cierre nuclear «entre 2027 y 2035»
- **Estado:** débil como cambio de postura del PSOE (investigado el 27-12-2026); lo mejor de la pista ha pasado a acu-24, donde la prórroga sería un hito
- **Origen:** acuerdo, págs. 16-17
- **Persona / tipo propuesto:** PSOE / cambio de postura
- **Antes:**
  - 20-12-2015 y 26-06-2016 · programas: «implantaremos un calendario de cierre de las centrales nucleares con 40 años de vida, […] que culminará en la fecha límite del 2028» (2015, pág. 189; 2016, pág. 188)
  - 28-04-2019 · programa, ya firmado el protocolo: «Calendario con fechas –que deben considerarse máximas– de cierre gradual de las centrales térmicas y de las centrales de energía nuclear» (pág. 44, entre los «principales compromisos para la próxima legislatura»). SHA-256 5390374900e5766ada663553e504b313961cadb1258be5722e2a1e79e239d1c7. Es el mejor «antes»
  - 24-10-2023 · «Haremos un cierre de las nucleares planificado, seguro, ordenado y justo socialmente, escalonando el cese de operación de todas las centrales españolas entre 2027 y 2035» (acuerdo, págs. 16-17)
- **Después:** 12-08-2026 · la Orden TED/864/2026 renueva Almaraz I y II «hasta el 8 de junio de 2030» (BOE-A-2026-17756, <https://www.boe.es/boe/dias/2026/08/14/pdfs/BOE-A-2026-17756.pdf>, copia `20261119194518` comprobada, SHA-256 7a4b75c0f61c9c459fff955f6fe7de10a7ddeee25de392b9e1d4c5b1157f1eb6); vencían el 01-11-2027 y el 31-10-2028
- **Cronología posible:**
  - 11 y 12-02-2025 · el Congreso aprueba una PNL del PP contra el cierre (171 a favor, 164 en contra, 14 abstenciones; DSCD-15-PL-95, copia `20261124053627`). En el debate, la socialista Pérez Ortiz: «cierre ordenado y acordado» (DSCD-15-PL-94, págs. 44 y 45, copia `20261013140144`). Falta el voto por diputado (VOT_*.json, en Chrome)
  - 11-02-2025 · Aagesen, Senado: «nosotros ni abrimos ni cerramos centrales nucleares […] Son las empresas de este país las que deciden» (DS_P_15_66, pág. 50)
  - 27-05-2025 · Aagesen, Senado: «Hay un calendario, pactado y presentado por las empresas, que comienza, como bien sabe, en el año 2027 y acaba en 2035» (DS_P_15_82)
  - 30-10-2025 · las propietarias piden la prórroga; 16-07-2026, informe favorable del CSN (la orden)
  - 2026 · programa del PSOE, medida 240: «Mantener el calendario de cierre de las centrales nucleares hasta 2035»; el de Sumar: «Almaraz I y II cerrarán en los plazos previstos (2027-2028)»
- **Justificación del político:** la orden: «no alterándose el resto del calendario ni la fecha de cese definitivo del conjunto del parque nuclear a 2035», y la crisis en Oriente Medio. Aagesen, Pleno, 09-09-2026: «no establece ningún precedente, no altera el resto del calendario» (pág. 79) y «la realidad ha cambiado y […] este Gobierno es pragmático, no es ideológico» (pág. 118; DSCD-15-PL-202, copia `20261013140428`, SHA-256 f3797334e9e83dc795d9b543bf9bf0cf706477cd65655d997da1054f0a83ce11). El 16-09-2026: «entendemos que es necesaria una extensión limitada» (DSCD-15-PL-205, pág. 22)
- **Búsquedas:** Senado XV entero (texto local), DSCD-15-CO-135 (20-06-2024, Aagesen como secretaria de Estado: describe el calendario, sin promesa sobre Almaraz), CO-336, PL-94, 95, 111, 112, 115, 123, 202 a 206, 208 y 209, y programas de 2008 a 2026. La frase «cerrada y punto» que Mariscal (PP) atribuye a Aagesen no aparece.
- **Notas / veredicto:** no hay promesa incumplida de Sánchez ni de Aagesen: desde el 07-05-2025 los dos dicen que estudiarían una prórroga con tres condiciones (seguridad, sin coste para el contribuyente, suministro), la solicitud llegó después y 2035 sigue en pie. Solo quedaría el PSOE con las fechas «máximas» de 2019. Relacionado: cot-01, descartado

### acu-22 · «Cumplimiento íntegro» de las recomendaciones del Defensor del Pueblo
- **Estado:** investigando (derivado de acu-15; falta repasar el informe entero)
- **Origen:** rueda de prensa del 13-01-2026, encontrada al investigar acu-15
- **Persona / tipo propuesto:** Félix Bolaños / falsedad
- **Antes (el dato):** 27-10-2023 · el informe pide, solo en reparación, un fondo estatal (3.b), una ley que reforme la prescripción civil (3.c) y reformar la Ley 35/1995 para que las cuantías «se ajusten a los estándares de la Unión Europea» (3.d) (pág. 671)
- **Después (lo que dijo):** 13-01-2026 · «Como saben, hemos dado cumplimiento íntegro a las recomendaciones del Defensor del Pueblo» (La Moncloa, rueda de prensa posterior al Consejo de Ministros, pág. 9, <https://www.lamoncloa.gob.es/consejodeministros/ruedas/Documents/2026/20260113TranscripcionRdPConsejoMinistros.pdf>, copia `20260307051650`). Ese día no había fondo ni ley sobre la prescripción, y la reforma de la Ley 35/1995 de 2024 (LO 2/2024, disp. final 7.ª) no toca las cuantías
- **Lo que lo debilita:** en la misma página lo limita: «con el modelo que hemos acordado con la Iglesia católica se cumplen íntegramente las recomendaciones del Defensor del Pueblo», y dice que el plan de 2024 «tenía distintos hitos, distintas medidas». El título del acuerdo habla de «la recomendación del Defensor del Pueblo relativa a la reparación», en singular
- **A favor:** PSOE y Sumar citaron el fondo y la prescripción civil entre las recomendaciones (BOCG D-258, págs. 41 y 42)
- **Otras frases, en vídeo y sin confirmar:** 08-01-2026 (El País, `-nCXJgCgp0s`, 12:05-12:14) y 09-01-2026 (SER, `4lgu4wzOs4I`, 2:05-2:36)
- **Búsquedas:** las de acu-15
- **Falta:** repasar una a una las demás recomendaciones (reconocimiento, prevención y apoyo a las víctimas); buscar si lo repitió en las Cortes sin limitarlo al acuerdo, y si el Defensor ha valorado el cumplimiento
- **Notas / veredicto:** la frase es rotunda, pero el contexto permite leerla como referida solo a la reparación en la Iglesia. Sin una versión más clara, mejor como hito de acu-15 que como falsedad

## Por investigar

### acu-23 · El fondo de bienes decomisados para las víctimas de violencia sexual
- **Estado:** por investigar (derivado de acu-15; el usuario pidió el 26-12-2026 dejarlo anotado para más adelante)
- **Origen:** Ley Orgánica 10/2022, de garantía integral de la libertad sexual, leída al investigar acu-15 (no está en el acuerdo ni en la investidura)
- **Persona / tipo propuesto:** por decidir / promesa incumplida. De momento es un encargo de la ley al Gobierno, no la promesa de un político
- **Antes:** 07-09-2022 · disposición final vigesimosegunda: «En el plazo de un año desde la entrada en vigor de la presente ley orgánica, el Gobierno remitirá a las Cortes Generales un proyecto de ley por la que se cree y se regule un fondo de bienes decomisados por delitos contra la libertad sexual destinado a financiar las medidas de reparación a las víctimas previstas en el Título VII de esta ley» (BOE-A-2022-14630, <https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630>, copias `20261221000247` y `20261222192955`). Lo repite el preámbulo, y el art. 56 dice que las administraciones «recibirán fondos» de esos decomisos
- **Después:** el plazo venció el 07-10-2023 (la ley entró en vigor el 07-10-2022). A 26-12-2026 ninguna norma lo crea
- **Lo que lo debilita:** las Cortes se disolvieron el 30-05-2023 y, cuando venció el plazo, el Gobierno estaba en funciones desde las elecciones del 23-07-2023: no podía presentar proyectos de ley (Ley 50/1997, art. 21.5.b). Después tuvo toda la XV
- **Justificación del político:** sin buscar
- **Búsquedas:** solo las de acu-15: buscador de legislación del BOE (el fondo no sale más que en la propia ley; el del amianto sí aparece), análisis de la ley en el BOE (como desarrollo, solo el Real Decreto 664/2024, del art. 41.3), BOE de toda la XV y sus 115 proyectos de ley
- **Falta:** una frase de un político que lo prometa o lo dé por hecho (debates de la ley en 2021 y 2022; Igualdad, Justicia y Hacienda después); los planes normativos de 2022 a 2026; preguntas y respuestas parlamentarias; los proyectos de ley de la XIV. De paso, si se adaptó en seis meses el reglamento de ayudas a las víctimas (Real Decreto 738/1997), como mandaba la disposición final vigesimotercera
- **Notas / veredicto:** el caso `sanchez-fondo-estatal-para-las-victimas-de-abusos` ya lo cuenta en un párrafo. Si no aparece una declaración de un político, se queda ahí

## Débiles

### acu-25 · El PSOE y desde qué pena no prescriben los abusos a menores
- **Estado:** prometedor (sale de acu-21, 27-12-2026)
- **Persona / tipo propuesto:** PSOE (Soldevilla Novials en el Pleno) / cambio de postura
- **Antes:** 12-11-2024 · Soldevilla, por el Grupo Socialista, en la toma en consideración de la proposición del Parlament: «lo que estamos pidiendo hoy es que no prescriban los delitos contra la libertad sexual que se cometen contra menores y que se consideran graves: más de cinco años de cárcel» (DSCD-15-PL-77, pág. 33, copia `20261013140121`). También: «para que ningún pederasta que agreda sexualmente a un menor no se enfrente a la justicia porque su delito haya prescrito» (pág. 34)
- **Después:** 25-02-2026 · enmienda 16 del Grupo Socialista: imprescriptibles solo si «la pena máxima señalada fuere de prisión de más de diez años» (BOCG B-95-4, pág. 21, copia `20260306103849`)
- **Justificación del político:** en la propia enmienda: el umbral de cinco años «puede plantear problemas de proporcionalidad al no aplicarse a otros delitos de la misma naturaleza y gravedad cometidos contra otras víctimas vulnerables, en particular contra personas con discapacidad»
- **Qué cambia:** con el art. 181 del Código Penal, el texto catalán incluye los actos sexuales con menores de 16 años sin acceso carnal (de dos a seis años, y de cinco a diez con violencia o intimidación); la enmienda los deja fuera
- **Lo que lo debilita:** el PSOE sigue a favor de que no prescriban los más graves; tomar en consideración un texto ajeno no impide enmendarlo; la enmienda no llegó a votarse
- **Falta:** ver si el PSOE anunció ya en 2024 que lo enmendaría

### acu-26 · Rego y la prescripción a los 45 años en la reforma de la LOPIVI
- **Estado:** investigando (sale de acu-21, 27-12-2026)
- **Persona / tipo propuesto:** Sira Rego / por decidir (promesa incumplida)
- **Antes:** 10-12-2025 · comisión del Congreso, con el texto «listo»: «se amplía en diez años la prescripción de los delitos sexuales contra la infancia, de modo que el plazo de prescripción, que a día de hoy empieza a contar cuando la víctima cumple 35 años, no lo hará hasta que se cumpla 45» (nota de La Moncloa; dirección y copia en acu-21)
- **Después:** 28-05-2026 · el anteproyecto en audiencia pública no modifica el Código Penal (fuentes en acu-21)
- **Dato:** la memoria se contradice: a una entidad le responde que sí al «aumento del plazo de prescripción» («Se incorpora la modificación pertinente», pág. 103) y a otra que no («Excede el ámbito material y competencial del proyecto normativo», pág. 114)
- **Falta:** la cita en el Diario de Sesiones de la Comisión de Juventud e Infancia; si Rego o el ministerio explicaron por qué salió (esperaban «las aportaciones finales» de Justicia; la proposición catalana ya llevaba los 45 años)

### acu-16 · La Comisión Nacional de la Energía
- **Estado:** débil
- **Origen:** acuerdo, pág. 16
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 15-11-2023 · «quiero anunciarles que vamos a restablecer la Comisión Nacional de la Energía» (PL-7, pág. 15)
- **Después:** proyecto 121/000035, en plazo de enmiendas desde el 11-10-2024, con 71 ampliaciones; caducó el 06-10-2026. El programa de 2026 no la menciona
- **Notas / veredicto:** el Gobierno envió la ley y no salió. Sube si se prueba que dejó de impulsarla

### acu-17 · La Autoridad de Defensa del Cliente Financiero
- **Estado:** débil
- **Origen:** acuerdo, pág. 7
- **Persona / tipo propuesto:** PSOE y Sumar, o Carlos Cuerpo / promesa incumplida
- **Antes:** 24-10-2023 · «Pondremos en marcha la Autoridad de Defensa del Cliente Financiero» (acuerdo, pág. 7). Cuerpo, Senado, 29-10-2024: «es nuestra clave de bóveda» (DS_P_15_53, pág. 21)
- **Después:** proyecto 121/000018, caducado; ya había decaído en la XIV. Programa 2026, medida 97 (pág. 39), la promete otra vez
- **Notas / veredicto:** la ley se envió dos veces. Interesa como tercera promesa seguida; falta ver quién la frenó tras el debate de totalidad de 11-2024

### acu-18 · Los avales para «unas 50.000 viviendas»
- **Estado:** débil
- **Origen:** acuerdo, pág. 30
- **Persona / tipo propuesto:** PSOE y Sumar / promesa incumplida
- **Antes:** 24-10-2023 · avales «con el objetivo de posibilitar la adquisición de unas 50.000 viviendas» (acuerdo, pág. 30)
- **Después:** 8549 operaciones a 31-10-2025 (BOE-A-2026-14404)
- **Notas / veredicto:** es un objetivo, depende de quien compra y la línea se ha prorrogado hasta el 31-12-2027. Se retoma con el dato de cierre de 2026 (fichero anual del ICO en datos.gob.es, ea0042926)

### acu-19 · La temporalidad del 8 % en las administraciones
- **Estado:** débil
- **Origen:** acuerdo, págs. 41-42
- **Persona / tipo propuesto:** PSOE y Sumar / promesa incumplida
- **Antes:** 24-10-2023 · «un porcentaje máximo de temporalidad del 8% para el conjunto de los empleados de las Administraciones Públicas» (acuerdo, pág. 42)
- **Después:** 27,3 % en el tercer trimestre de 2026 según fuentes secundarias (BBVA Research, CSIF); falta el INE
- **Notas / veredicto:** la Ley 20/2021 mide el 8 % sobre plazas estructurales y la EPA, sobre asalariados: no es la misma medida (wild-14, tw-03). Además, depende sobre todo de comunidades y ayuntamientos

### acu-20 · La obligación de servicio público aéreo Menorca-Barcelona
- **Estado:** débil
- **Origen:** acuerdo, pág. 32
- **Persona / tipo propuesto:** PSOE y Sumar / promesa incumplida
- **Antes:** 24-10-2023 · «Implantaremos una experiencia piloto de Obligación de Servicio Público aérea entre Menorca y Barcelona» (acuerdo, pág. 32)
- **Después:** no consta; solo prensa local (Menorca, 18-12-2023: sin respuesta del Ministerio)
- **Notas / veredicto:** concreto y de interés local de cara a mayo de 2027. Falta una fuente oficial: respuesta parlamentaria o lista de rutas del Ministerio de Transportes

## No siguen

- **Ya tienen caso o promesa:** Estatuto de los Trabajadores y SMI al 60 %, jornada de 37,5 horas, estatuto del becario, Estatuto del PDI,
  usos del tiempo, listas de espera (cum-68), servicios sociales, educación de 0 a 3 años, ley mordaza, ley de trata, financiación
  autonómica, cita previa.
- **Cumplidos:** artículo 49 de la Constitución, ley de paridad, desperdicio alimentario, movilidad sostenible, atención a la clientela,
  economía social, bomberos forestales, agentes forestales, enseñanzas artísticas, tipo mínimo del 15 %, plan de residuos radiactivos, renovación del
  Pacto de Estado contra la violencia de género, estrategia de soledad, comedores escolares, renovación del CGPJ, reconocimiento de
  Palestina y permiso de 20 semanas (Real Decreto-ley 42/2026, BOE-A-2026-24700).
- **Enviados al Congreso y caducados, sin más contradicción:** universalidad del SNS (121/000021), equidad del SNS (121/000029; ver cum-52
  y cum-53), función pública (121/000031) y ley del cine (121/000026).
- **Frase vaga o cumplida a medias:** gravamen a las energéticas (el Congreso derogó el decreto en 01-2025; queda por mirar el pacto con
  Junts), vuelos cortos, ley de aguas, participación institucional, prestación por crianza, dependencia al 50 %, 5 % del PIB en educación
  (ver la pista 2 de cumpliendo-2020), permiso parental retribuido, Cuelgamuros, Canfranc, oficina de derechos de autor (cum-39),
  profesiones del deporte (cum-41).
- **Sin comprobar:** ley de condiciones generales de la contratación (pág. 8), publicidad de alimentos a menores (pág. 26), tren al
  aeropuerto de Alicante (pág. 32) y, del discurso, los 5000 millones al año para el Fondo de Reserva (PL-7, pág. 13).
