# Investidura de 2020: lo que el propio Gobierno daba por no cumplido (petición del usuario, 23-12-2026)

Criba de los 64 compromisos del discurso de investidura de Pedro Sánchez (04-01-2020) que el informe «Cumpliendo» de
12-2022 no daba por cumplidos. La lista, con la condición de cada uno, está en
`investigacion/material/cumpliendo/investidura-2020-sin-cumplir.md`: el número de cada `cum-` es el de esa lista y, de
cum-65 en adelante, lo que ha salido por el camino. Modelo: `sanchez-la-legislatura-de-la-financiacion-autonomica`
(bal-02). Criterio: promesa sin plazo de una legislatura cerrada (gem-12, tor-06, chv-09).

**Resultado:** 11 prometedores (en 10 fichas), 8 débiles y 45 que no siguen: 14 cumplidos después de 12-2022, 10 que ya
tienen caso o promesa, 9 sin frase de Sánchez y 12 con frase vaga o cumplidos a medias. No se ha creado ningún caso.

## Para retomar (23-12-2026)

Criba y registro terminados; **falta que el usuario elija** qué pasa a borrador. Propuesta: cum-09, cum-20, cum-30 y cum-28, en ese
orden, con `/publicar-caso`. Segunda tanda: cum-64 y cum-16. En espera o reserva: cum-12, 02, 37 y 05. Antes de crear cada uno:

- **cum-09:** nada pendiente. Ancla, la frase de 2023; enlazar con `sanchez-derogar-toda-la-reforma-laboral`.
- **cum-20:** confirmar si el Gobierno aprobó el plan de ocho años de la LOMLOE. Decidir el ancla: 2020 (Sánchez) o el acuerdo de 2023.
- **cum-30:** guardar en Web Archive el informe del Consejo de Transparencia.
- **cum-28:** centrarlo en el plan, no en la ley; cortar la cita de 09-07-2025 antes de la causa abierta.
- **Después:** cum-65 (Somalo), cum-68 (listas de espera: revisar los proyectos 121/000029 y 121/000094) y los cuatro hitos del final.

Todo lo descargado está en `investigacion/material/investidura-2020/` (fuera de git): `texto/`, `pdf/` y `herramientas/` (`pag.py` da la
página de una cita, `quien.py` el orador, `disc.py` busca en el discurso, `citas.py` comprueba las citas de este registro).
`busca.py` quita las tildes del texto: sus patrones van **sin tildes**, o no encuentra nada.

## Fuentes comunes

- **Discurso (04-01-2020):** DSCD-14-PL-2-C1, págs. 7-25,
  <https://www.congreso.es/public_oficiales/L14/CONG/DS/PL/DSCD-14-PL-2-C1.PDF>, copia `20261014211626`, SHA-256
  ca3c27376392cfd641fcc626b34b552c1d424c744d27056e3ce93641ebd5a863. Es la versión corregida, con el mismo texto y la misma
  paginación que la que enlaza el caso modelo (PL-2, copia `20230206162245`, SHA-256 f971dd70…). **Las págs. 2-5 son el sumario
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

### cum-09 · «Esta legislatura será la legislatura del nuevo Estatuto de los Trabajadores»
- **Estado:** prometedor (el más limpio)
- **Origen:** n.º 9 de la lista (ACP 1.2), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida, en dos legislaturas cerradas. Ancla recomendada, la
  frase de 2023; las de 2015 y 2020, en la cronología
- **Antes:**
  - 15-11-2023 · investidura, DSCD-15-PL-7, pág. 12: «Por eso, les anuncio que esta legislatura será la legislatura del
    nuevo Estatuto de los Trabajadores, la legislatura en la que vamos a garantizar por ley que el salario mínimo
    interprofesional siga aumentando cada año para mantenerse en el 60 % del sueldo medio, la legislatura en la que
    impulsaremos una reducción de la jornada laboral a las 37,5 horas semanales».
  - 04-01-2020 · pág. 14: «También tenemos que avanzar junto a los agentes sociales en la elaboración de un nuevo estatuto de
    los trabajadores que tenga en cuenta las nuevas realidades laborales, y afronte los retos del empleo del siglo XXI».
  - 05-01-2020 · réplica al Grupo Mixto, PL-3, pág. 24: «Nosotros hemos planteado no una derogación completa sino mirar hacia
    el futuro. Tenemos que aprobar un nuevo Estatuto de los Trabajadores, que es lo que nos están pidiendo también los
    agentes sociales.»
  - 06-11-2015 · «a aprobar un nuevo estatuto de los trabajadores que sea de verdad una carta de derechos laborales»: ya es el
    «antes» de `sanchez-derogar-toda-la-reforma-laboral` (enlazar los dos).
  - Acuerdos: 2019, pág. 4, «Elaboraremos un nuevo Estatuto de los Trabajadores del siglo XXI»; 2023, pág. 10, «Culminaremos un
    Estatuto del Trabajo del siglo XXI». Patxi López, 16-11-2023, PL-8, pág. 37: «A partir de hoy, vamos a tener un Gobierno
    […] que aprobará un nuevo Estatuto de los Trabajadores».
- **Después:**
  - Ningún proyecto de ley en las dos legislaturas.
  - 12-2022 · «Cumpliendo»: ni siquiera el grupo de trabajo, «Se continúa trabajando para constituir el grupo de trabajo para la
    elaboración del Estatuto de los Trabajadores del s. XXI».
  - 07-2026 · «Cumpliendo», compromiso 60, «Culminar un nuevo Estatuto del Trabajo» («Discurso de investidura: Sí»): la casilla de
    iniciativas del semestre está **vacía**. Antes, reformas parciales y «una Comisión internacional de personas expertas».
  - 11-2026 · el programa del PSOE no lo menciona (buscado «Estatuto de los Trabajadores», «Estatuto del Trabajo», «nuevo
    Estatuto» y «siglo XXI»; solo «Estatuto del Trabajo Autónomo», pág. 42). Las otras dos partes de la frase vuelven como
    promesa: medida 87, pág. 37, «Blindar por ley el SMI por encima del 60% del salario medio», y 108, pág. 41, «Completar la
    reducción de la jornada a 37,5 horas». El art. 27.1 del Estatuto vigente no fija el 60 %.
- **Justificación del político:** ninguna de Sánchez localizada. Ministerio de Trabajo (textos de las notas, no citas de Díaz):
  02-06-2022, «en breve se constituirá una comisión de expertos»
  (<https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/trabajo14/Paginas/2022/020622-diaz-congreso.aspx>); 22-01-2024, «Otro
  de los ejes de la legislatura será abordar la transformación del Estatuto de los trabajadores de 1980 para avanzar en una nueva
  norma básica: el Estatuto del Trabajo del siglo XXI»
  (<https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/trabajo14/paginas/2024/220124-diaz-legislatura-reduccion-jornada.aspx>).
- **Búsquedas:** los dos debates, acuerdos, programas de 2023 y 2026 y 270 proyectos (arriba). Infobae, 04-12-2026 (pista): no
  llegó a presentarse como borrador.
- **Notas / veredicto:** en contra, que hubo reforma laboral pactada (RDL 32/2021) y se envió la ley de jornada (121/000058,
  «Rechazado»); en 2020, «avanzar» es blando, y por eso conviene anclar en 2023. No basta como hito del caso de la reforma
  laboral: es otra promesa, con su propia frase rotunda.

### cum-20 · La educación de 0 a 3 años: «esta legislatura debe ser […] la legislatura de la universalización»
- **Estado:** prometedor (gemelo del caso modelo)
- **Origen:** n.º 20 (ACP 2.1.11), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:**
  - 04-01-2020 · pág. 19: «Del mismo modo, esta legislatura debe ser, con el concurso de las comunidades autónomas, la
    legislatura de la universalización del acceso a la educación infantil de 0 a 3 años a través de una red pública y en
    condiciones de equidad.»
  - 24-10-2023 · acuerdo PSOE-Sumar, pág. 26, la única con fecha: «Al final de la legislatura el acceso a la educación
    pública para niñas y niños de 2 años será universal.»
  - 15-11-2023 · investidura, PL-7, pág. 16: «universalizando también la educación de 0 a 3 años, en este caso desde los 2
    años». Patxi López, 16-11-2023, PL-8, pág. 37: «que va a universalizar la educación de 0 a 3 años».
- **Después:**
  - 15-11-2023 · PL-7, pág. 58, en respuesta a Díaz: «Comparto que, efectivamente, tenemos que caminar a esa universalidad de la
    educación pública de 0 a 3 años en nuestro país. Desgraciadamente, esas competencias están en manos de las comunidades
    autónomas y sabemos qué es lo que hacen el Partido Popular y VOX en ellas, pero no podemos sustraernos de esa
    responsabilidad».
  - 11-2026 · programa del PSOE: «faltan plazas en escuelas infantiles» (pág. 45; lo achaca a las comunidades gobernadas por la
    derecha) y medida 157 (pág. 51), otra vez «Universalizar la educación de 0 a 3 años».
  - 11-09-2026 · Sánchez con la plataforma de escuelas infantiles: el Gobierno «está comprometido en seguir trabajando para que la
    0-3 sea una etapa educativa universal, pública y gratuita» (nota de La Moncloa, no es cita suya;
    <https://www.lamoncloa.gob.es/presidente/actividades/paginas/2026/110926-sanchez-plataforma-escuelas-infantiles.aspx>).
  - Escolarización de 0 a 2 años: 45,6 % en 2022-23 (La Moncloa, 29-06-2023) y 50,2 % en 2025-26 (avance del Ministerio, 31-07-2026,
    <https://www.educacionfpydeportes.gob.es/prensa/actualidad/2026/07/20260731-datosavance.html>). A los 2 años: 63,1 % en
    2019-20, 56,2 % en 2020-21, 71,2 % en 2022-23 (INEE) y 76,4 % en 2025-26 (avance). En 2022-23, 250 205 de los 471 099 alumnos
    del primer ciclo iban a centros públicos (53,1 %, EDUCAbase).
  - **Por comprobar:** la LOMLOE (disposición adicional tercera) mandaba al Gobierno elaborar en un año «un plan de ocho años de
    duración para la extensión del primer ciclo de educación infantil». Vencido el plazo, en 12-2022 «Cumpliendo» seguía sin dar por
    aprobado un plan de universalización, y un decreto-ley balear (BOE, 07-10-2022, BOE-A-2022-16339, pág. 3) hablaba del «plan que
    debe establecer el Gobierno del Estado». No se ha localizado su aprobación (dos búsquedas web, BOE y plenos del Senado): hay
    que confirmarlo con el Ministerio. Si nunca existió, es el mejor «después» de 2020.
- **Justificación del político:** la competencia es autonómica: lo avisó en 2020 («con el concurso de las comunidades autónomas») y
  lo repite en 2023. Invirtió 670 millones de fondos europeos (cum-66); Pilar Alegría, Senado, 09-09-2025, DS_P_15_90, pág. 53:
  Andalucía «renunció, devolvió 112 millones de euros».
- **Búsquedas:** los dos debates, acuerdos, programas, «Cumpliendo» (07-2026, compromiso 203: «Se está trabajando en un nuevo
  programa de cooperación territorial» para que las familias con menos recursos no paguen), INEE y notas de datos avance de
  2024, 2025 y 2026.
- **Notas / veredicto:** en contra, «debe ser» y el aviso sobre las comunidades (también estaban en el caso modelo); universalizar
  el acceso no es matricular al 100 %; la tasa sube, salvo en 2020-21, el curso de la pandemia. La frase del acuerdo de 2023 le da el
  plazo que no tenía la de 2020.

### cum-30 · La reforma de la ley de transparencia y su reglamento
- **Estado:** prometedor (la prueba más sólida: el propio Gobierno anota la «cancelación»)
- **Origen:** n.º 30 (ACP 2.11.6 y 4.2), «En proceso CON avances»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 21: «también es preciso reformar la Ley de transparencia y buen gobierno y aprobar su reglamento para
  hacerla efectiva sobre la base de la experiencia que hemos acumulado durante estos últimos años». Acuerdo de 2019, pág. 22:
  «Aprobaremos una reforma de la Ley de Transparencia y Buen Gobierno y aprobaremos su Reglamento sobre la base de la
  experiencia acumulada».
- **Contexto:** el reglamento estaba listo desde 2019 y solo dependía del Consejo de Ministros. Dictamen del Consejo de Estado
  344/2019, de 27-06-2019 (<https://www.boe.es/buscar/doc.php?id=CE-D-2019-344>, copia `20220710044205`): «puede someterse a la
  aprobación del Consejo de Ministros el proyecto de Real Decreto».
- **Después:**
  - 25-01-2023 · Ministerio de Hacienda y Función Pública, consulta pública previa de la reforma de la ley, pág. 4
    (<https://transparencia.gob.es/content/dam/transparencia_home/gobierno-abierto/participacion/cdp/0025012023-Consulta-previa-transpa.pdf>,
    copia `20251029220217`, SHA-256 2c240fc212045d30297540e3c9dd261e575c3fb34b18be066fa064bb49e2e195): «con motivo de la evaluación
    intermedia del citado Plan se ha decidido la cancelación de este compromiso, en la medida en que se ha confirmado que el
    proceso de reforma de la propia Ley 19/2013, de 9 de diciembre, condiciona necesariamente su desarrollo reglamentario».
  - La reforma tampoco llegó: el anteproyecto de Ley de Administración Abierta pasó por el Consejo de Ministros el 07-10-2025, en
    primera vuelta (copia `20251219111411`), y nunca entró en el Congreso.
  - Consejo de Transparencia, seguimiento del Plan de Objetivos de 2025, pág. 6: «finalmente no se ha materializado el desarrollo
    reglamentario de la Ley 19/2013»
    (<https://consejodetransparencia.es/content/dam/ctransparencia/portal-ctbg/nosotros/memorias-y-plan-estrategico/Plan-estrategico-2022-2025/Informe-Final-Seguimiento-PO-2025.pdf>,
    SHA-256 02d4f384f4a78aa24c38a308deb052842b53700feed845beb008e0d207473e1f, **sin copia en Web Archive**).
  - Programas: 2023, pág. 245, «Culminaremos la reforma de la Ley de Transparencia»; el de 2026 no menciona la ley.
- **Justificación del político:** la de la consulta de 2023: el reglamento se para porque se va a reformar la ley.
- **Búsquedas:** análisis de la Ley 19/2013 en el BOE (solo se ha dictado el estatuto del Consejo de Transparencia: RD 919/2014 y RD
  615/2024), 270 proyectos, Consejo de Estado, planes de Gobierno Abierto. No choca con
  `bolanos-en-esos-tres-anos-implementaremos-la-totalidad-de-las-medidas` ni con `psoe-ley-de-acceso-a-la-informacion-2004-y-2008`:
  enlazarlos.
- **Notas / veredicto:** en contra, «es preciso» en vez de «vamos a» (como gem-12, cuenta) y que es un tema técnico. A favor, que la
  cancelación consta por escrito y que el reglamento no necesitaba votos.

### cum-28 · El plan nacional y la ley integral contra la corrupción (con el n.º 55)
- **Estado:** prometedor
- **Origen:** n.º 28 (ACP 2.11.2, plan), «En proceso CON avances», y n.º 55 (ACP 2.11.3, ley), «En tramitación por terceros»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida
- **Antes:** 04-01-2020 · pág. 21: «El Gobierno también elaborará un plan nacional contra la corrupción, reforzando los medios
  operativos de las Fuerzas y Cuerpos de Seguridad del Estado, estudiando la introducción de nuevas figuras penales, y vamos a
  aprobar una ley integral contra la corrupción y un estatuto del denunciante que refuerce esta figura esencial para combatir
  una lacra como esta que es intolerable para la sociedad.» Acuerdo de 2019, págs. 21 y 22: «Elaboraremos un Plan Nacional contra
  la Corrupción» y «Aprobaremos una Ley integral contra la corrupción».
- **Después:**
  - En el acuerdo PSOE-Sumar y en el discurso de investidura de 2023 ya no están ni el plan ni la ley.
  - 09-07-2025 · DSCD-15-PL-130, pág. 8 (copia `20261123110532`, SHA-256 ff316140…): «quiero anunciarles que el Gobierno de coalición
    progresista les propone, a ustedes y también a los ciudadanos, la aprobación de un plan estatal de lucha contra la
    corrupción». Cortar ahí: lo siguiente menciona una causa abierta.
  - 07-2026 · «Cumpliendo», informe, pág. 10: el Gobierno cuenta el plan entre los compromisos nuevos, «Durante estos años se han
    sumado 8 compromisos como el de […] “Aprobar y desarrollar un Plan de Lucha contra la Corrupción”»; la hoja de datos
    (compromiso 23) le pone como origen «Comparecencia posterior del presidente del Gobierno», no la investidura.
  - 06-10-2026 · el Proyecto de Ley Orgánica de Integridad Pública (121/000111), presentado el 31-07-2026 (BOCG A-112-1, copia
    `20260911114141`), caduca con la disolución.
  - 11-2026 · programa, pág. 102: «En 2025 aprobamos el Plan Estatal de Lucha contra la Corrupción y en la próxima legislatura lo
    completaremos con la aprobación de la Ley Orgánica de Integridad Pública»; medida 445, «una Estrategia Nacional
    Anticorrupción».
- **Justificación del político:** PL-130, pág. 7: «ha puesto en marcha o adoptado más de treinta medidas para combatir esta lacra»;
  pág. 8: «Empezó en enero del año 2020, el año de la pandemia, y ha ido avanzando a lo largo de las dos legislaturas»; pág. 55:
  «Es verdad que si en algunas ocasiones las iniciativas parlamentarias tardan en materializarse es como consecuencia del
  proceso democrático». 28-07-2026, rueda de prensa (copia `20260813152119`): «En este semestre hemos puesto en marcha mediante
  tres proyectos de ley, la práctica totalidad de las medidas que anunciamos hace un año».
- **Búsquedas:** en PL-130 nadie le recuerda el plan ni la ley de 2020. Programa de 2023: solo «Estrategia de lucha contra la
  corrupción: pondremos en funcionamiento la Autoridad Independiente de protección del informante» (pág. 252).
- **Notas / veredicto:** en contra, que parte se cumplió: la protección del denunciante y las figuras penales (LO 14/2022,
  BOE-A-2022-21800). Ojo con la ley: el informe de 12-2022 llama «Ley nacional contra la corrupción» al proyecto de protección del
  informante, aprobado dos meses después (Ley 2/2023, de 20-02, BOE-A-2023-4513), aunque Sánchez y el acuerdo de 2019 hablaban de
  una ley integral **y** de un estatuto del denunciante. **Lo limpio es el plan:** no se aprobó en la legislatura en que lo
  prometió, desapareció en 2023 y en 2025 se anunció como nuevo. Redactar sin ninguna referencia a causas abiertas.

### cum-64 · El «blindaje constitucional» de los servicios sociales
- **Estado:** prometedor
- **Origen:** n.º 64 (discurso de investidura), «En tramitación por terceros»
- **Persona / tipo propuesto:** Pedro Sánchez / promesa incumplida. Hermano de `sanchez-blindar-las-pensiones-en-nuestra-constitucion`
- **Antes:** 04-01-2020 · pág. 20: «En materia de servicios sociales, nos proponemos el blindaje constitucional del sistema público de
  servicios sociales como cuarto pilar del Estado del bienestar.» Condición que se puso el Gobierno: «Realizar una propuesta para
  blindar los servicios sociales en la constitución española». Acuerdo de 2023, pág. 23: «Aprobaremos una Ley de Garantía de la
  Igualdad de Acceso a los Servicios Sociales».
- **Después:**
  - Los únicos proyectos de reforma constitucional del Gobierno fueron el del art. 49 (102/000001, XIV) y el del art. 43 (102/000001,
    XV): ninguno trata de servicios sociales.
  - Tampoco hubo ley: anteproyecto aprobado el 17-01-2023 (referencia del Consejo de Ministros, copia `20260817195949`), sin proyecto.
  - 09-10-2024 · respuesta del Gobierno 184/13931 (<https://www.congreso.es/entradap/l15p/e4/e_0044030_n_000.pdf>, copia
    `20241112112802`, SHA-256 6bfc0001051970c6067a5cf90eb14d6a806151c7e2472e34e56dda57b2c8a444): «está previsto que en la presente
    Legislatura se retome este proyecto, aunque no hay una fecha prevista para dar inicio a su tramitación».
  - 07-2026 · «Cumpliendo», compromiso 182: el contenido del anteproyecto se irá «desarrollando, a través de diversas disposiciones
    normativas u otros instrumentos».
  - 11-2026 · programa, medida 202, pág. 57: «Aprobar la primera Ley de Servicios Sociales para blindar el cuarto pilar del Estado de
    bienestar».
- **Justificación del político:** en 12-2022 el Gobierno lo daba en trámite por dos vías: la reforma del art. 49, que es sobre las
  personas con discapacidad, y la ley de servicios sociales. La disolución de 2023 interrumpió el anteproyecto (respuesta
  184/13931). La competencia es autonómica.
- **Búsquedas:** expedientes 100, 101 y 102 (n.º 1 a 3) de las dos legislaturas; en las réplicas de 2020 no vuelve sobre ello.
- **Notas / veredicto:** en contra, «nos proponemos» y que reformar la Constitución pide tres quintos. A favor, que no consta
  ninguna propuesta para los servicios sociales, que era su propia condición.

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

## Pistas para otra criba

1. **El acuerdo PSOE-Sumar de 2023, entero.** La XV también está cerrada y el acuerdo es más rotundo que el discurso («Aprobaremos»,
   «Al final de la legislatura»). De ahí salen ya cum-68 y los refuerzos de cum-09, 12, 16, 20 y 64. «Cumpliendo» de 07-2026 trae el mapa de los
   203 compromisos, sin estado.
2. **Lo que el Gobierno dio por «Cumplido» sin estarlo:** 175 de los 239 compromisos del discurso de 2020. Además de cum-67, el 5 % del PIB en
   educación «en el año 2025» (pág. 19), dado por «Cumplido» con «la previsión de mantener el 4,9% del PIB»: el gasto fue del 4,48 % en 2024
   (Eurydice España, Ministerio de Educación); falta el dato de 2025.
3. **Sueltas de 2020, sin investigar:** recuperar los bienes inmatriculados por la Iglesia («el Gobierno realizará las modificaciones
   legislativas oportunas», pág. 22); la auditoría de los bienes expoliados (pág. 22); la Conferencia de Presidentes anual (pág. 24).
4. **Sueltas de 2023, sin investigar:** «vamos a fijar por ley un máximo de treinta días» para recibir prestaciones (PL-7, pág. 14).
5. El programa de 2026 promete «Incorporar por ley el programa Cumpliendo» (medida 447, pág. 102), cuyos informes no dan el estado de cada
   compromiso desde 07-2024.
