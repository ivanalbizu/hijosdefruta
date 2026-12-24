# Investidura de 2020: lo que el propio Gobierno daba por no cumplido (petición del usuario, 23-12-2026)

Criba de los 64 compromisos del discurso de investidura de Pedro Sánchez (04-01-2020) que el informe «Cumpliendo» de
12-2022 no daba por cumplidos. La lista, con la condición de cada uno, está en
`investigacion/material/cumpliendo/investidura-2020-sin-cumplir.md`: el número de cada `cum-` es el de esa lista y, de
cum-65 en adelante, lo que ha salido por el camino. Modelo: `sanchez-la-legislatura-de-la-financiacion-autonomica`
(bal-02). Criterio: promesa sin plazo de una legislatura cerrada (gem-12, tor-06, chv-09).

**Resultado:** 11 prometedores (en 10 fichas), 8 débiles y 45 que no siguen: 14 cumplidos después de 12-2022, 10 que ya
tienen caso o promesa, 9 sin frase de Sánchez y 12 con frase vaga o cumplidos a medias. Publicados, cum-09, cum-20,
cum-28, cum-30 y cum-64 (24-12-2026).

> Cerrados (descartados, publicados, duplicados…): [cerrados/cumpliendo-2020.md](cerrados/cumpliendo-2020.md). Búsqueda: `grep -r` sobre `investigacion/candidatos/`.

## Para retomar (24-12-2026)

Criba y registro terminados; cum-09, cum-20, cum-28, cum-30 y cum-64, publicados (24-12-2026). Siguientes: cum-71 (recomendado: tiene cifra y
plazo) y cum-16. En espera o reserva: cum-12, 02, 37 y 05.

- **Después:** cum-65 (Somalo), cum-68 (listas de espera: revisar los proyectos 121/000029 y 121/000094), cum-70 (los doce meses del plan
  de 2025) y los hitos del final.

Todo lo descargado está en `investigacion/material/investidura-2020/` (fuera de git): `texto/`, `pdf/` y `herramientas/` (`pag.py` da la
página de una cita, `quien.py` el orador, `disc.py` busca en el discurso, `citas.py` comprueba las citas de este registro).
`busca.py` quita las tildes del texto: sus patrones van **sin tildes**, o no encuentra nada.

## Fuentes comunes

- **Discurso (04-01-2020):** DSCD-14-PL-2-C1, págs. 7-25,
  <https://www.congreso.es/public_oficiales/L14/CONG/DS/PL/DSCD-14-PL-2-C1.PDF>, copia `20261014211626`, SHA-256
  ca3c27376392cfd641fcc626b34b552c1d424c744d27056e3ce93641ebd5a863. Es la versión corregida y vigente; la
  primera (PL-2, copia `20230206162245`, SHA-256 f971dd70…) da 404. Mismos discursos y misma paginación. **Las págs. 2-5 son el sumario
  de la Cámara, no palabras de Sánchez: no citarlas.** Las págs. sin más indicación son de este diario.
- **Réplicas:** DSCD-14-PL-3 (05-01-2020, copia `20261221063954`, SHA-256 ddb01be6…) y PL-4 (07-01-2020, copia
  `20261215112010`, SHA-256 9227b3f0…). De los finalistas, solo sale el Estatuto de los Trabajadores (PL-3, pág. 24).
- **Investidura de 2023:** DSCD-15-PL-7 (15-11-2023, copia `20261026204057`, SHA-256 be4e58a0…) y PL-8 (16-11-2023, copia
  `20261215200216`, SHA-256 777c2cac779aac984ea0c28204f7210e1b74f03c066909672fbf17f19dbad2c3).
- **Acuerdos de coalición:** PSOE-Unidas Podemos, 30-12-2019 (en `material/acuerdos/`, copia `20200113183843`), y PSOE-Sumar,
  24-10-2023, 48 págs., <https://www.psoe.es/media-content/2023/10/ACUERDO_GOBIERNO_COALICIO%CC%81N_2023-DEF.pdf>, copia
  `20261123062734` (completa, sirve para el recorte), SHA-256 9728b674a8135c1ea001f8b5876498df9d6b6b31049c0949fade1811f2eae285.
- **Programa del PSOE para el 29-N de 2026:** <https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf>, copias
  `20261118010219` y `20261220210027`, SHA-256 e9c8341339538b550641b6ddb1c3fdfeef7fda6a8a1a4be9e8d6a44cbc229bf5; copia local en
  `material/cac-29/`. Vuelve a prometer casi todo lo pendiente de 2020: es el «después» oficial de varios candidatos. Las
  págs. son las del PDF (la impresa, una más).
- **«Cumpliendo»:** 12-2022 (`lamoncloa.gob.es/Documents/Dic2022/Descargable_csv_Dic_22.csv`) y 07-2026
  (`…/Documents/2026/compromisos-medidas-clasificaciones-cumpliendo-julio.csv`; informe, `…/2026/informe-cumpliendo-julio.pdf`,
  64 págs., copia `20261120181612`, SHA-256 877497be…). El texto es del Gobierno, no una cita.
- **Proyectos de ley:** leídas el 23-12-2026 las fichas de los 270 de las dos legislaturas en congreso.es (155 en la XIV y
  115 en la XV). «No hubo proyecto» quiere decir que no está entre esos 270.
- **Cierre:** la XIV acabó el 30-05-2023 (RD 400/2023, BOE-A-2023-12663) y la XV, el 06-10-2026 (RD 806/2026, BOE-A-2026-20742).

## Prometedores, por orden de recomendación

### cum-16 · El acuerdo y la ley para racionalizar los horarios
- **Estado:** prometedor
- **Origen:** n.º 16 (ACP 1.10, 2.5.2 y 7.1), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 18: «vamos a impulsar y a aprobar un acuerdo social para la racionalización de los horarios, que queremos
  acordar con los agentes sociales y también con todos los actores políticos»; pág. 20: «vamos a adoptar medidas para la
  racionalización de horarios». Acuerdos: 2019, pág. 37, «impulsaremos la Ley de usos del tiempo y racionalización de los
  horarios»; 2023, pág. 11, «Aprobaremos una Ley de usos del tiempo».
- **Después:**
  - 12-2022 · «Cumpliendo»: «Se sigue trabajando en la redacción del borrador de la futura Ley de Usos del Tiempo».
  - 15-10-2024 · respuesta del Gobierno 684/7791 (<https://www.senado.es/web/expedientdocblobservlet?legis=15&id=211683>, SHA-256
    534ecb9dc8d00f79aa48d766d8108e03ad1b9a1ad73a9eb200cbca7462261fcd, sin copia en Web Archive): «El Gobierno de España contempla el
    compromiso de aprobar una Ley de usos del tiempo».
  - Ningún proyecto en las dos legislaturas.
  - 11-2026 · programa, medida 319, pág. 80: «Aprobar una Ley de Usos del Tiempo de Trabajo, promoviendo horarios racionales».
- **Justificación del político:** ninguna localizada.
- **Búsquedas:** sin leer todavía, una nota de La Moncloa sobre Carmen Calvo del 13-12-2018
  (`…/mpresidencia/Paginas/2018/131218calvo-igualdad.aspx`), posible primer hito.
- **Notas / veredicto:** en contra, que hubo ley de trabajo a distancia (RDL 28/2020 y Ley 10/2021) y que la condición que se puso el
  Gobierno era solo «Realizar, al menos, una medida relevante en materia de tiempos de trabajo»; aun así, no lo dio por cumplido.
  Fácil de entender y sin discusión de datos.

### cum-12 · El Estatuto del Becario
- **Estado:** prometedor (con reservas: el proyecto llegó a las Cortes)
- **Origen:** n.º 12 (ACP 1.5.1), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida; o Yolanda Díaz, ministra del ramo, anclado en 2023
- **Antes:** 04-01-2020 · pág. 14, entre las tareas del diálogo social: «así como la revisión de los contratos formativos, incluyendo la
  aprobación y el desarrollo del estatuto del becario». 24-10-2023, acuerdo PSOE-Sumar, pág. 11: «Aprobaremos el estatuto del
  becario.» 15-11-2023, Díaz, PL-7, pág. 52: «Vamos, también, señor Sánchez —hemos tenido diferencias—, a aprobar por fin el estatuto
  del becario en nuestro país.»
- **Después:** el proyecto (121/000087, «personas en formación práctica no laboral») se presenta el 05-03-2026 (BOCG A-87-1, copia
  `20260313121411`) y caduca el 06-10-2026. 11-2026, programa, medida 377, pág. 91: «aprobando el Estatuto del Becario». El Tribunal
  Constitucional anuló el mandato que se había dado el Gobierno en el RDL 32/2021 (STC 40/2026, BOE-A-2026-13752).
- **Justificación del político:** las «diferencias» entre los socios, que reconoce Díaz.
- **Búsquedas:** dos debates, acuerdos, programa, «Cumpliendo» (07-2026, compromiso 18), BOE.
- **Notas / veredicto:** en contra, que en 2020 lo enuncia como tarea del diálogo social y que el proyecto llegó, aunque dos años y
  cuatro meses después de prometerlo. Ver cum-65, que dice que ya existía.

### cum-02 · Las empleadas del hogar, «plena integración […] a lo largo de la legislatura»
- **Estado:** prometedor (el único de 2020 con plazo; técnico)
- **Origen:** n.º 2 (ACP 1.11), «Decaído»: el Gobierno alega que la integración ya se produjo en 2012
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 14: «Abordaremos también cuestiones que están pendientes desde hace mucho tiempo, como es la plena
  integración en el régimen de la Seguridad Social de las empleadas del hogar a lo largo de la legislatura». Condición que se puso el
  Gobierno: «Implantar el sistema de cotización por ingresos reales».
- **Después:** la cotización por el salario real, fijada para 2021 (disposición transitoria 16.ª de la LGSS), se aplaza a 2023 (RDL
  35/2020, BOE-A-2020-16823), a 2024 (RDL 16/2022, BOE-A-2022-14680) y al final se suspende (RDL 8/2023, disposición transitoria 8.ª,
  BOE-A-2023-26452): «Se suspende lo establecido en el apartado 1.a) 4.º de la disposición transitoria decimosexta». En 2026 sigue la
  escala por tramos (Orden PJC/297/2026, art. 15, BOE-A-2026-7296).
- **Justificación del político:** RDL 8/2023: «siguen concurriendo las mismas razones que justificaron la demora». Programa de 2026,
  pág. 76: «Hemos reconocido el derecho a la prestación por desempleo y mejorado las condiciones de las trabajadoras del hogar,
  poniendo fin a una discriminación histórica».
- **Notas / veredicto:** en contra, que el RDL 16/2022 les dio paro, FOGASA y protección en el despido: el lector puede ver una promesa
  cumplida en lo principal. «Abordaremos» no es «aprobaremos». Solo es limpio con la condición del propio Gobierno.

### cum-37 · La estrategia nacional contra la desinformación (reserva)
- **Estado:** prometedor (en reserva)
- **Origen:** n.º 37 (ACP 5.9), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 22: «vamos a impulsar una estrategia nacional de lucha contra la desinformación». Programa de 2023, pág.
  246: «Culminaremos la aprobación de la Estrategia Nacional de Lucha contra las Campañas de Desinformación».
- **Después:** 28-01-2025, el Consejo de Seguridad Nacional aprueba el procedimiento para elaborarla (Orden PJC/248/2025,
  BOE-A-2025-5151). Informe Anual de Seguridad Nacional 2025 (21-04-2026,
  <https://www.dsn.gob.es/sites/default/files/2026-05/Informe%20Anual%20de%20Seguridad%20Nacional%202025%20-%20Accesible.pdf>, SHA-256
  7e307e4960eb873a431c98222171154cfecfe0d57f450669f0e4311d23023697), pág. 111: «España avanza en el desarrollo de una Estrategia
  Nacional». Programa de 2026, medida 411, pág. 96: «Aprobar una Estrategia integral frente a la desinformación.»
- **Notas / veredicto:** toda la cadena es oficial, pero «impulsar» es débil, hubo un procedimiento de actuación en 2020 (Orden
  PCM/1030/2020) y el tema interesa menos.

### cum-05 · El bono social general (reserva)
- **Estado:** prometedor (en reserva)
- **Origen:** n.º 5 (ACP 3.7), «En proceso SIN avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 17: «el Gobierno reformará el bono social eléctrico creando un bono general que incluirá también un bono más
  gasístico».
- **Después:** el eléctrico y el térmico siguen separados (Estrategia contra la Pobreza Energética, 17-02-2026, nota del MITECO). Programa
  de 2026, medida 93, pág. 38: «Crear un bono social único y automático. Integrar el bono social eléctrico, el térmico, las
  bonificaciones de transporte».
- **Notas / veredicto:** en contra, que los descuentos subieron mucho (hasta el 80 % en la crisis energética). La frase oral es confusa.

## Débiles

### cum-04 · La estrategia frente a la soledad no deseada
- **Estado:** débil (cumplida, seis años tarde)
- **Antes / después:** pág. 20, «aprobar una estrategia frente a la soledad no deseada»; en 12-2022, «En proceso SIN avances»; aprobada el
  24-02-2026 (Marco Estratégico Estatal de las Soledades 2026-2030, BOE-A-2026-5317). Mismo criterio que los cumplidos en la XV.

### cum-27 · Los locales de apuestas
- **Estado:** débil
- **Antes / después:** pág. 21, «Impulsaremos criterios homogéneos con las comunidades autónomas para evitar que los locales de apuestas
  puedan abrir en determinados horarios y que limiten su proximidad a los centros escolares». Sin rastro de un acuerdo. La
  competencia es autonómica y «impulsar» no se puede medir. Se reabre si una conferencia sectorial lo rechazó o no lo trató.

### cum-39 · La oficina de derechos de autoría
- **Estado:** débil (limpio, pero de poco interés)
- **Antes / después:** pág. 17, «Vamos a crear una oficina de derechos de autoría pública dependiente del Ministerio de Cultura y Deporte».
  El Gobierno envió la ley dos veces (121/000138 en la XIV y 121/000013 en la XV) y caducó las dos. Programa de 2026, medida 450, pág.
  103: «Culminar el Estatuto del Artista y crear la Oficina Española de Derechos de Autor».

### cum-41 · Las profesiones del deporte
- **Estado:** débil (limpio, pero de poco interés)
- **Antes / después:** pág. 18, «Vamos a regular, señorías, las profesiones del deporte con un plan de formación y empleo para los
  deportistas retirados». Ningún proyecto en las dos legislaturas.

### cum-44 · Las oficinas de despoblación
- **Estado:** débil
- **Antes / después:** pág. 17, «vamos a crear oficinas de despoblación en, al menos, veinte comarcas rurales que requieren una intervención
  urgente». Se crearon centros de innovación territorial en unas veinte provincias: otro nombre y otro ámbito, difícil de sostener.

### cum-46 · El IRPF de más de 130.000 euros
- **Estado:** débil
- **Antes / después:** pág. 15, «únicamente incrementaremos los tipos sobre la base general para los contribuyentes con rentas superiores a
  130 000 euros anuales»; acuerdo de 2019, dos puntos más desde 130.000 y cuatro desde 300.000. La Ley 11/2020 solo añadió un tramo
  desde 300.000. «Únicamente» se lee también como un límite, y no subir un impuesto no se percibe como una promesa rota.

### cum-52 · Los copagos sanitarios
- **Estado:** débil
- **Antes / después:** pág. 19, «va a avanzar sin demora en la eliminación progresiva de los copagos, empezando por los pensionistas y los
  hogares con menos recursos y en riesgo de vulnerabilidad». Los presupuestos de 2021 los quitaron a las rentas bajas; los proyectos de ley
  (121/000110 en la XIV, 121/000029 en la XV) caducaron. «Progresiva» y empezada.

### cum-53 · La sanidad de los ascendientes reagrupados
- **Estado:** débil
- **Antes / después:** págs. 19-20, «vamos a hacer algo que lleva pendiente desde el año 2012». El Gobierno envió la ley dos veces (121/000110
  en la XIV y 121/000021 en la XV) y caducó.

## Derivados

### cum-65 · «Hoy tenemos un Estatuto del Becario» (Paula Somalo)
- **Estado:** por investigar
- **Origen:** sale de cum-12
- **Persona / tipo propuesto:** Paula Somalo García (senadora del PSOE por La Rioja) / falsedad
- **Antes:** 16-12-2025 · Senado, DS_P_15_108, pág. 31 (`material/senado-plenos-xv/`, SHA-256
  6c7a95f052e70bcdbb6827df7d1934d637a83056934cb1e576099bbc3887871e, sin copia en Web Archive): «Hoy tenemos un Estatuto del Becario, porque
  este Gobierno ha entendido que incluso el trabajo formativo debe tener derechos, salario y protección. Y eso es política socialista, eso
  es política progresista.»
- **Después:** ese día solo había un anteproyecto (04-11-2025); el proyecto entró en el Congreso el 05-03-2026 y caducó el 06-10-2026.
- **Notas / veredicto:** contradicción limpia; leído el turno entero, no lo matiza. En contra, que es poco conocida. No confundir con María
  Somalo San Juan.

### cum-66 · Las plazas públicas de 0 a 3 años: de «más de 65 000» a 45 611
- **Estado:** por investigar
- **Origen:** sale de cum-20. Relacionado con tw-06 (las 106 000 plazas del tuit de 2018)
- **Persona / tipo propuesto:** Pilar Alegría / falsedad, solo si dijo de viva voz que ya estaban creadas
- **Lo que hay:** 16-11-2021, Consejo de Ministros: «65.382 nuevas plazas gratuitas de titularidad pública a crear hasta el 15 de septiembre
  de 2024» (<https://www.lamoncloa.gob.es/consejodeministros/Paginas/enlaces/161121-enlace-infantil.aspx>). 09-09-2025, balance de la
  ministra, nota del Ministerio (copia `20250910153229`): los 670 millones «han hecho posible la creación de más de 60.000 plazas de 0 a 3
  años». El mismo día, Alegría en el Senado (DS_P_15_90, pág. 53), con otro verbo: «para que pusieran en marcha más de 60 000 nuevas plazas».
  03-02-2026, Milagros Tolón, Senado (DS_P_15_111, pág. 20): «que han supuesto la creación de 45 000 plazas». 07-2026, «Cumpliendo»: «45.611
  nuevas plazas públicas».
- **Falta:** el vídeo del balance del 09-09-2025, para ver si lo dijo ella y cómo, y el acuerdo que rebajó el objetivo europeo.
- **Notas / veredicto:** la senadora Romero García sí lo dio por hecho (28-05-2025, DS_P_15_83, págs. 38-39: «creamos más de 65 000 nuevas
  plazas públicas de Educación Infantil»). Si no sale nada, sirve como hito de cum-20.

### cum-67 · El 7 % del PIB en sanidad que el Gobierno dio por «Cumplido»
- **Estado:** ya existe, en `/promesas`: `2019-12-30-psoe-unidas-podemos-sanidad-7-por-ciento-pib` (d4-14)
- **Origen:** fuera de los 64: en 12-2022 figura como «Cumplido»
- **Novedad:** la frase de Sánchez en la investidura, pág. 19: «lo tenemos que hacer durante esta legislatura, de modo que logremos ese
  horizonte del 7 % del PIB en el año 2023», y que el Gobierno lo dio por «Cumplido» con una previsión: «7,0% del PIB en 2022 y en 2023, según el
  escenario 1». La estadística del Ministerio de Sanidad da 6,7 % en 2022 y 6,5 % en 2023.
- **Notas / veredicto:** la previsión usa otra clasificación (COFOG). Añadir la frase al contexto de la promesa, si el usuario quiere.

### cum-68 · «Acabaremos con las listas de espera […] estableciendo por ley unos tiempos máximos» (2023)
- **Estado:** por investigar (fuera de los 64, pero de lo mejor que ha salido)
- **Origen:** acuerdo PSOE-Sumar de 24-10-2023, al buscar los hitos de 2023
- **Persona / tipo propuesto:** PSOE (o Pedro Sánchez y Yolanda Díaz, que lo firman) / promesa incumplida
- **Antes:** 24-10-2023 · acuerdo, pág. 25: «Acabaremos con las listas de espera en la sanidad pública, estableciendo por ley unos tiempos
  máximos de espera en el SNS: 120 días para para intervenciones quirúrgicas, 60 días para consultas externas especializadas y 30 días para
  pruebas complementarias, con independencia del lugar de residencia.» 16-11-2023 · Patxi López, PL-8, pág. 37: «que va a fijar por ley los
  tiempos máximos de las listas de espera».
- **Después:** 07-2026 · «Cumpliendo», compromiso 200: solo la consulta previa de un real decreto para el «tratamiento homogéneo de la
  información sobre las listas de espera». 11-2026 · programa del PSOE, pág. 45, «las listas de espera siguen creciendo», y medida 136, pág.
  49, «Acabar con las listas de espera».
- **Falta:** comprobar que ningún proyecto de ley de sanidad de la XV fijaba esos plazos (121/000029 y 121/000094, caducados) y los datos
  del Ministerio de Sanidad al firmar y al cerrar.
- **Notas / veredicto:** en contra, la competencia autonómica. En la investidura, Sánchez lo rebaja a «un plan para lograr una reducción
  drástica de las listas de espera» (PL-7, pág. 13).

### cum-69 · La comisión de expertos del Estatuto, «en las próximas semanas» (Yolanda Díaz)
- **Estado:** por investigar
- **Origen:** sale de cum-09 (24-12-2026)
- **Persona / tipo propuesto:** Yolanda Díaz (Sumar) / promesa incumplida con plazo
- **Antes:** 22-01-2024 · DSCD-15-CO-33, pág. 9: «les anuncio también que en las próximas semanas constituiremos una comisión de personas
  expertas para iniciar estos trabajos». Antes, 02-06-2022, nota del Ministerio: «en breve se constituirá una comisión de expertos».
- **Después:** 12-04-2024 · Senado, DS_C_15_85, pág. 4 (SHA-256 f16b5235…, sin copia en Web Archive: 520): «no será para estos meses, como
  saben, en los siguientes se propiciará la reforma». No consta que se constituyera. No confundir con la «Comisión internacional de personas
  expertas» de 02-2025, que es de democracia en la empresa (art. 129.2 de la Constitución).
- **Falta:** una fuente oficial que diga que no llegó a constituirse.
- **Notas / veredicto:** ya es un hito de cum-09; solo daría caso propio con esa fuente.

### cum-70 · El plan contra la corrupción de 2025: doce meses para «toda la infraestructura legal y operativa»
- **Estado:** por investigar
- **Origen:** sale de cum-28 (24-12-2026)
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida con plazo
- **Antes:** 09-07-2025 · plan que presenta ese día en el Congreso (fuente en cum-28), pág. 33: «El plan contará con un periodo inicial de
  implementación de 12 meses, durante el cual se desplegará toda la infraestructura legal y operativa necesaria para poner en marcha las
  medidas y sus componentes.» Aprobado el 26-08-2025: el plazo acababa el 26-08-2026. En la réplica de ese pleno (PL-130, pág. 55): «mi
  compromiso es cumplir hasta la última coma de este plan, como hemos hecho con todo».
- **Después:** 28-07-2026 · rueda de prensa (copia `20260813152119`): «En este semestre hemos puesto en marcha mediante tres proyectos de
  ley, la práctica totalidad de las medidas que anunciamos hace un año». 23-09-2026 · contestación a 184/41595-41597
  (<https://www.congreso.es/entradap/l15p/e12/e_0128741_n_000.pdf>, copia `20261008211857`, SHA-256
  b6d4e8d5a00176cc982974d7c5c3c1800e83df92f4daa27f23e2db4fe31160da), pág. 4: el proyecto de Ley Orgánica de Integridad Pública «incorpora precisamente buena parte de esas medidas». Caduca trece días después, el 06-10-2026. La Agencia
  Independiente de Integridad Pública (medida 1, y encargada del seguimiento según la pág. 33) no llegó a crearse.
- **En contra:** el calendario que dio Hacienda el 24-02-2026 ya llevaba la aprobación de la ley a junio de 2027, y las Cortes se
  disolvieron antes de tiempo.
- **Falta:** cuáles son los tres proyectos y cómo acabaron; el estado de las quince medidas, una a una; la evaluación intermedia de la OCDE,
  prevista para 07-2026 y sin localizar.

### cum-71 · Las listas de espera de la dependencia, «al menos un 75%» menos
- **Estado:** por investigar (de lo mejor que ha salido: cifra, plazo y el Gobierno lo dio por «Cumplido»)
- **Origen:** sale de cum-64 (24-12-2026). Fuera de los 64: en 12-2022 figura como «Cumplido»
- **Persona / tipo propuesto:** Pedro Sánchez, que firma el acuerdo (o PSOE y Unidas Podemos) / promesa incumplida
- **Antes:** 30-12-2019 · acuerdo de coalición, 2.3.2, pág. 15: «Impulsaremos la reducción drástica de las listas de espera en todo el territorio
  nacional con el objetivo de conseguir una disminución a largo de la legislatura de al menos un 75%.» Programa del 10-N, pág. 29: «reduciremos
  en al menos un 75% las listas de espera de los beneficiarios del Sistema de Atención a la Dependencia». 04-01-2020 · investidura, pág. 20, sin
  la cifra: «Es fundamental abordar una de sus principales tareas: la reducción de listas de espera».
- **Después:**
  - 12-2022 · «Cumpliendo» (tabla de cum-64, fila 163): «Mejorar la financiación del sistema de atención a la dependencia para disminuir las
    listas de espera un 75%», «Cumplido», con esta condición: «Incrementar la financiación económica del sistema de dependencia».
  - Imserso, lista de espera total: 311 445 (12-2020), 242 358 (12-2021), 224 693 (12-2022: −27,9 %), 204 755 (12-2023), 187 162 (12-2024),
    152 693 (12-2025: −51 %) y 152 088 (04-2026). `estsisaad_evolucion_20251231.pdf`, SHA-256 7cca3c13…, y `…20260430.pdf`, 9604289b… (en
    `material/investidura-2020/pdf/`).
- **Falta:** el dato de 12-2019 o 01-2020 (la serie del Imserso empieza en 12-2020), y si antes se medía igual: ahora solo cuenta a quien lleva
  más de seis meses «sin motivo». La explicación del Gobierno y la nota de La Moncloa de 24-04-2025 («baja un 9,4%»).
- **Notas / veredicto:** en contra, «con el objetivo de», la gestión es autonómica, la pandemia y que la lista ha bajado a la mitad.

## Los 45 que no siguen

- **Cumplidos entre enero y mayo de 2023 (10):** 23 lagunas de cotización (RDL 2/2023, BOE-A-2023-6967); 24 bonificaciones (RDL 1/2023,
  BOE-A-2023-625); 51 universidades (LO 2/2023, BOE-A-2023-7500); 54 alquiler (Ley 12/2023, BOE-A-2023-12203); 57 bienestar animal (Ley
  7/2023, BOE-A-2023-7936); 59 y 60 LGTBI y trans (Ley 4/2023, BOE-A-2023-5366); 61, 62 y 63 salud sexual, anticonceptivos y agencias de
  gestación subrogada (LO 1/2023, BOE-A-2023-5364).
- **Cumplidos en la legislatura siguiente (4):** 15 protección por desempleo (RDL 2/2024, BOE-A-2024-10235); 17 EBEP (RDL 6/2023,
  BOE-A-2023-25758); 35 turismo sostenible (Consejo de Ministros, 21-10-2025); 56 movilidad sostenible (Ley 9/2025, BOE-A-2025-24545).
- **Ya hay caso o promesa (10):** 10, 11, 13 y 14 `sanchez-derogar-toda-la-reforma-laboral`; 26
  `morant-aprobaremos-la-ley-del-estatuto-del-personal-docente-e-investigador`; 29 `2023-07-07-psoe-ley-de-lobbies` (promesa); 43
  `redondo-ley-de-trata-segunda-lectura-en-este-ano`; 45 `sanchez-la-legislatura-de-la-financiacion-autonomica`; 48
  `psoe-pnv-estatuto-de-gernika-plazo-improrrogable-de-dos-anos`; 58 `sanchez-derogar-ley-mordaza`.
- **Sin frase de Sánchez en el discurso (9):** 1 notificación de accidentes y 3 enfermedades profesionales (solo «Actuaremos en materia de
  prevención de riesgos laborales actualizando su legislación», pág. 14); 6 Consejo del Trabajo Autónomo; 7 pacto por la cultura (solo «un
  pacto por la lectura», pág. 18); 25 IPREM; 33 datos de la Administración; 40 plan estratégico del deporte; 42 simultaneidad de los permisos;
  49 identidades territoriales.
- **Frase vaga o cumplido a medias (12):** 8 alto comisionado europeo (pág. 24, depende de la UE); 18 acoso escolar y 19 profesorado (pág.
  19); 21 atención temprana y 22 enfermedades raras (pág. 20, «es preciso avanzar en ámbitos como»); 31 buen gobierno en las empresas públicas
  (pág. 21); 32 plan de cercanías (pág. 17); 34 plan industrial (pág. 16; la Ley de Industria, 121/000043, caducó); 36 familias (pág. 22, no
  habla de una ley; los proyectos caducaron); 38 Estatuto del Artista (pág. 17, hecho en gran parte); 47 fiscalidad de las cooperativas (pág.
  15, «vamos a revisar»); 50 pacto por la universidad (pág. 19).

## Posibles hitos para casos publicados (programa del PSOE de 2026)

Los cuatro vuelven a prometer lo que el caso da por incumplido y aún no lo citan:

- `sanchez-derogar-ley-mordaza`: medida 431, pág. 99, «Aprobar una nueva Ley de Seguridad Ciudadana que sustituya a la Ley Orgánica 4/2015».
- `redondo-ley-de-trata-segunda-lectura-en-este-ano`: medida 342, pág. 83, «Aprobar una Ley Orgánica contra la Trata de Seres Humanos».
- `2023-07-07-psoe-ley-de-lobbies`: medida 446, pág. 102, «Aprobar una ley de grupos de interés, con registro obligatorio».
- `sanchez-la-legislatura-de-la-financiacion-autonomica`: medida 229, pág. 60, «Impulsaremos el nuevo sistema de financiación autonómica
  propuesto por el Gobierno de España».

**Puestos el 24-12-2026**, tres de cum-64 en `sanchez-blindar-las-pensiones-en-nuestra-constitucion`, que saltaba de 2018 a 2023: la investidura
de 04-01-2020 (pág. 20), la resolución del 41.º Congreso (12-2024, pág. 143), que lo repite para las pensiones y para la sanidad, y Sánchez, ya
presidente, el 06-12-2024 (transcripción de La Moncloa, pág. 3): «debemos blindar en la Constitución para que nadie pueda tocarlos en el futuro».

Y uno de cum-30, que no sale del programa: en `bolanos-en-esos-tres-anos-implementaremos-la-totalidad-de-las-medidas`, la medida 1.1.1 del
Plan de Acción por la Democracia (pág. 12), la Ley de Administración Abierta, que tampoco llegó a las Cortes. Para `/promesas`, sin
crear: «Culminaremos la reforma de la Ley de Transparencia» (programa del PSOE de 2023, pág. 245), incumplida.

**Puestos el 24-12-2026**, dos de cum-28 para el mismo caso de Bolaños: la medida 1.3.1 (pág. 14), la estrategia contra la corrupción «en los próximos seis
meses», que tardó once (26-08-2025); y la contestación del Gobierno a 184/26605, de 22-09-2025
(<https://www.congreso.es/entradap/l15p/e8/e_0081451_n_000.pdf>, copia `20251019041904`), pág. 1: las medidas del plan contra la corrupción
«se encuentran ya casi totalmente ejecutadas»; de la primera de la lista, la Ley de Administración Abierta, dice que «se encuentra en fase
de anteproyecto».

## Pistas para otra criba

1. **El acuerdo PSOE-Sumar de 2023, entero.** La XV también está cerrada y el acuerdo es más rotundo que el discurso («Aprobaremos»,
   «Al final de la legislatura»). De ahí salen ya cum-68 y los refuerzos de cum-09, 12, 16, 20 y 64. «Cumpliendo» de 07-2026 trae el mapa de los
   203 compromisos, sin estado.
2. **Lo que el Gobierno dio por «Cumplido» sin estarlo:** 175 de los 239 compromisos del discurso de 2020. Además de cum-67 y cum-71, el 5 % del PIB en
   educación «en el año 2025» (pág. 19), dado por «Cumplido» con «la previsión de mantener el 4,9% del PIB»: el gasto fue del 4,48 % en 2024
   (Eurydice España, Ministerio de Educación); falta el dato de 2025.
3. **Sueltas de 2020, sin investigar:** recuperar los bienes inmatriculados por la Iglesia («el Gobierno realizará las modificaciones
   legislativas oportunas», pág. 22); la auditoría de los bienes expoliados (pág. 22); la Conferencia de Presidentes anual (pág. 24).
4. **Sueltas de 2023, sin investigar:** «vamos a fijar por ley un máximo de treinta días» para recibir prestaciones (PL-7, pág. 14).
5. El programa de 2026 promete «Incorporar por ley el programa Cumpliendo» (medida 447, pág. 102), cuyos informes no dan el estado de cada
   compromiso desde 07-2024.
