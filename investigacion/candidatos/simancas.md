# Rafael Simancas (búsqueda del usuario, 26-12-2026)

Petición del usuario: «Rafael Simancas es muy activo en redes sociales. Me gustaría investiguar su trayectoria para
tener algún caso suyo». Sin casos ni perfil antes de esta pasada (tampoco está en `respuestas/config.yaml`).

**Cargos** (para fechar los hitos): concejal de Madrid 1995-2003; secretario general del PSM (26-11-2000 a 04-06-2007);
candidato a la Comunidad de Madrid en 2003 y 2007 y portavoz en la Asamblea 2003-2007; senador 2003-2008; diputado desde
01-04-2008; secretario de Formación del PSOE 2012-2014; secretario general del Grupo Socialista 2018-2021 (por
confirmar); secretario de Estado de Relaciones con las Cortes desde el 21-07-2021 (RD 627/2021; el cese no aparece en
los sumarios del BOE del 01-10 al 26-12-2026). **Vicepresidente tercero del Congreso desde el 23-12-2026** (prensa: Artículo 14,
ElNacional.cat, El Correo Gallego). Por eso sim-01, sim-03 y sim-06 son de actualidad: la Mesa califica las iniciativas
y decide sobre los vetos del artículo 134.6.

**Fuentes revisadas:** su blog (rafaelsimancas.wordpress.com, 857 entradas) y sus columnas en Fundación Sistema (513), sin
repetir, 1370 textos de 2009 a 12-2026 (copia local); X (@SimancasRafael, tabla del final); Diario de Sesiones y votaciones
nominales de las legislaturas X, XII y XV; BOE. Casi siempre publica la columna en Fundación Sistema y, un par de días
después, en el blog: la fecha buena es la de Fundación Sistema.

**Material** (fuera de git): `investigacion/material/simancas/` (`buscar.py`, `barrer.py` y `leer.py` sobre los textos;
`boe/contar.py`, recuento de leyes y decretos-ley por fechas; `boe/valencia.tsv`, `dogc/`, `moncloa/`, `ds/`, `sanidad/`, `tuits/`).

**Web Archive:** todas las columnas citadas tienen copia. X no deja guardar copias nuevas (error 523, 26-12-2026), pero muchos
tuits tienen una automática del minuto en que se publicaron: CDX con `twitter.com/SimancasRafael/status/<id>` (en HTML hasta 2022;
después, en JSON, con el texto íntegro y los enlaces a las imágenes). Las localizadas, en la tabla «Copias de los tuits».

**Orden propuesto:** sim-01, sim-03, sim-02, sim-04, sim-05, sim-06. Como hitos de casos que ya existen: sim-09 y sim-10.
Como caso del PSOE: sim-08.

> Cerrados (descartados, publicados, duplicados…): [cerrados/simancas.md](cerrados/simancas.md). Búsqueda: `grep -r` sobre `investigacion/candidatos/`.

### sim-02 · Gobernar sin presupuestos: «incapacidades» de Ayuso (2021); con Sánchez, los prorrogados son «eficaces» (2026)
- **Estado:** prometedor
- **Origen:** sus columnas (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 12-03-2021 · columna «Ayuso, un peligro para Madrid», sobre «la necesidad de camuflar sus incapacidades al
  frente del Gobierno»: «Casi dos años después tomar posesión, no ha logrado aprobar unos presupuestos y solo ha
  promovido dos leyes» (así, sin «de»). https://fundacionsistema.com/ayuso-un-peligro-para-madrid/ (copia
  https://web.archive.org/web/20261226180732/https://fundacionsistema.com/ayuso-un-peligro-para-madrid/)
  - El reproche era exacto: hasta la Ley 4/2021, de 23 de diciembre (BOE-A-2022-1194), Madrid no tuvo presupuestos con
    Ayuso, y en 2020 solo se aprobaron las leyes 1/2020 y 2/2020.
- **Después:** 29-05-2026 · columna «Razones para terminar esta legislatura, y otra más»: «Y no es verdad que España
  carezca de Presupuestos, porque los Presupuestos prorrogados cuentan con habilitación constitucional y se han
  demostrado eficaces para posibilitar crecimiento económico, empleo y un Estado de Bienestar vigoroso.»
  https://fundacionsistema.com/razones-para-terminar-esta-legislatura-y-otra-mas/ (blog, 31-05-2026; copia
  https://web.archive.org/web/20261226180951/https://fundacionsistema.com/razones-para-terminar-esta-legislatura-y-otra-mas/)
  - En la XV legislatura el Gobierno no presentó ningún proyecto de Presupuestos y se prorrogaron los de 2023 (Ley
    31/2022) en 2024, 2025 y 2026. Ya está verificado en `sanchez-sin-presupuestos-no-se-gobierna`,
    `saiz-presupuestos-antes-de-que-acabe-el-primer-trimestre` y `patxi-lopez-presupuestos-en-tiempo-y-forma-epoca-de-rajoy`.
- **Cronología posible:**
  - 29-10-2010, blog: «España no puede permitirse iniciar el ejercicio 2011 sin presupuestos».
  - 06-02-2018, Pleno, convalidación del RDL 20/2017 (DSCD-12-PL-100, págs. 15-17, copia 20261013135249, SHA-256
    5027ab7d8f1bd11d2394c90b9f1d5ae638dbdd988e1e6ebc49c616cfff5c7816; vídeo en su canal, YouTube `WiR9LRphJ54`): vota a
    favor, pero ve en las condiciones de la prórroga de Montoro la «estrategia de financiar crecimiento económico con
    recortes sociales». Critica las condiciones, no la prórroga en sí.
  - **31-07-2019**, «Gobierno ya»: «¿Quieren que tengamos que prorrogar para 2020 los presupuestos obsoletos ya
    prorrogados en 2019?» https://fundacionsistema.com/gobierno-ya/ (copia 20230127121204; también
    serviría de «antes», como cambio de postura).
  - 01-12-2023, «Bajemos el diapasón»: «Hay que aprobar unos nuevos presupuestos generales», entre las «tareas muy
    relevantes e inaplazables».
  - **14-06-2024**, «Gobierno y Congreso en marcha, a pesar del PP» (fundacionsistema.com/gobierno-y-congreso-en-marcha-a-pesar-del-pp/,
    copia 20240615104538): «en todo caso, tendremos presupuestos para 2015
    [errata por 2025], y aún falta mucho para llegar al récord de las tres prórrogas del “presupuesto Montoro”». Los de
    2023 se han prorrogado tres veces. Ojo: los de 2018 se prorrogaron en 2019 y 2020; el «récord de las tres» es suyo.
- **Justificación del político:** 29-11-2025, «Fastidiar a los españoles…»: reclamarlos «en principio, es una reclamación
  legítima», pero la idea del PP «es forzar al Gobierno a presentar un proyecto para tumbárselo». Lo mismo en X: 20-10-2025
  (1980178117290500456), 26-11-2025 (1993599326551978244) y 06-07-2026 (2074107525071307223).
- **Notas / veredicto:** muy limpio y de actualidad (el 01-01-2027 empieza la cuarta prórroga; comprobar el acuerdo del
  Consejo de Ministros). La diferencia que alegaría: Ayuso gobernaba en coalición con mayoría y él habla de un Gobierno
  en minoría. El artículo 134.4 de la Constitución prevé la prórroga; el 134.3 obliga a presentar el proyecto.
- **Falta:** la toma de posesión de Ayuso (08-2019) en fuente oficial y, si se usa, la prórroga de los de Madrid.

### sim-04 · Amnistía: «Ni independencia, ni amnistía, ni tripartito, ni otras falacias» (2021) y «Yo he votado sí a la amnistía» (2024)
- **Estado:** prometedor
- **Origen:** X y su blog (26-12-2026). No está en `amnistia-socialistas.md`
- **Persona / tipo propuesto:** Rafael Simancas / cambio-de-postura
- **Antes:** 03-02-2021 · tuit 1356889557007011840, entonces secretario general del Grupo Socialista (por confirmar), leído
  entero en su copia:
  «Por si queda algún ingenuo que crea las manipulaciones de la derecha mediática. El @gpscongreso votará una moción que habla de
  “diálogo” para dejar atrás los “conflictos” sobre Cataluña, como defiende @salvadorilla. Ni independencia, ni amnistía, ni
  tripartito, ni otras falacias» (en el original, tres párrafos sin punto final). Copia
  https://web.archive.org/web/20210203085749/https://twitter.com/SimancasRafael/status/1356889557007011840
  - Habla de una moción concreta: decirlo en el contexto y leerla (Pleno de los primeros días de febrero de 2021).
  - 05-07-2023, 18 días antes de las generales, tuit 1676589062805659648 (sin copia en el CDX), en respuesta a Elías Bendodo
    (1676505103438577666: «¿El próximo paso de Puigdemont será pedirle a Pedro Sánchez la amnistía?»): «Vamos a ver: Puigdemont
    montó el referéndum ilegal con gobierno PP. […] Si Puigdemont no ha sido juzgado en España es por culpa del PP. Lo demás son
    insidias y bulos».
  - 20-07-2012, blog, «¿Para qué sirven los programas electorales?»: «Los programas electorales debieran ser sagrados […]
    Y cuando las circunstancias obliguen a un cambio, el Gobierno obligado a renunciar a sus compromisos ha de buscar la
    forma de refrendar su mandato representativo. Hay métodos. Se puede convocar un referéndum, o se puede convocar una
    Cuestión de Confianza en las Cortes Generales. Incluso se pueden volver a convocar elecciones, si es preciso.»
    https://rafaelsimancas.wordpress.com/2012/07/20/para-que-sirven-los-programas-electorales/ (copia 20140603070228)
- **Después:** 15-03-2024 · artículo «Yo he votado sí a la amnistía» (https://fundacionsistema.com/yo-he-votado-si-a-la-amnistia/,
  copia https://web.archive.org/web/20261226174744/https://fundacionsistema.com/yo-he-votado-si-a-la-amnistia/). Votó «Sí» el
  14-03-2024, 178-172-0 (`Leg15/Sesion030/20240314/Votacion001/VOT_20240314135323.json`).
- **Justificación del político:** en ese artículo: «La amnistía no figuraba en nuestro programa electoral ante el 23J. Es
  cierto. Pero también lo es que siempre figuró en nuestros programas y en nuestros discursos el objetivo de restituir al
  ámbito de la política un conflicto que nunca debió salir de ahí. […] No había engaño en nuestra posición». También
  03-11-2023, «Una investidura legítima».
- **Notas / veredicto:** muy limpio con el tuit de 2021 y la frase de 2012. En el tuit de 2023, «lo demás» puede no referirse
  solo a la amnistía: poner la pregunta de Bendodo entera. El programa del PSOE de 2023 no la menciona (comprobado). El
  voto definitivo (30-05-2024) fue por llamamiento y no está en los datos abiertos: está en el Diario de Sesiones
  (DSCD-15-PL-44 o 45, sin descargar). Afines: `illa-ni-habra-amnistia`,
  `lastra-una-amnistia-no-tiene-cabida-en-nuestra-constitucion`, `no-aministia-para-politicos-e-independentistas-catalanes`.

### sim-05 · Elecciones en pandemia: suspender las catalanas, «traición a España»; convocar las de Madrid, «un peligro»
- **Estado:** prometedor
- **Origen:** sus columnas y X (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 29-01-2021 · columna «La derecha contra España»: la derecha «también ha respaldado a la Generalidad
  independentista para suspender indefinidamente unas elecciones democráticas que temían perder en Cataluña […]. Su nombre
  también: se trata de una traición a España y a los españoles.» https://fundacionsistema.com/la-derecha-contra-espana/
  (copia 20230923142504).
  Tuits: 15-01-2021, 1350018518159388674 (cita a José Zaragoza: «Con la excusa de la pandemia, quieren suspender las
  elecciones…»); 30-01-2021, 1355461900272885761 (enlaza la columna).
- **Después:** 12-03-2021 · columna «Ayuso, un peligro para Madrid» (la de sim-02): «Es un peligro para Madrid convocar
  elecciones en plena pandemia, cuando aún queda media legislatura por delante. Lo es especialmente cuando esta comunidad
  es la que presenta la peor incidencia de toda España en cuanto a la propagación del virus».
- **Datos (Ministerio de Sanidad, casos por 100 000 habitantes en 14 días):** Cataluña, 573,47 el 28-01-2021 (Actualización
  núm. 300, copia 20210128182402, SHA-256 b40f04fb0df04462ce869b4ccb8d44960db0628b9ad550cf226c9a45dfbcba06); Madrid, 225,73
  el 11-03-2021 (núm. 330, copia 20210311174254, SHA-256 b3703a48051985e939b494584a57569734120618d4168e4a0f8a231e9e6d554f).
- **Justificación del político:** en Madrid el adelanto era voluntario («cálculo partidista», «media legislatura por
  delante»); en Cataluña las elecciones ya estaban convocadas por ley y los tribunales anularon la suspensión.
- **Notas / veredicto:** seis semanas entre una y otra. La diferencia que alega es real y debe ir en el matiz, pero el
  argumento sanitario lo usa solo contra Madrid, con menos de la mitad de incidencia. En la columna de enero dice además
  que era «una medida sin precedentes en nuestra historia democrática»: las vascas y gallegas se aplazaron en marzo de
  2020 (de memoria, por comprobar en el BOPV y el DOG).
- **Falta:** el decreto de la Generalitat, la resolución del TSJC y los decretos vasco y gallego de 2020.

### sim-06 · Veto presupuestario (artículo 134.6) y «separación de poderes»
- **Estado:** prometedor (muy sólido, más técnico)
- **Origen:** su blog y X (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 25-07-2017 · blog (en infoLibre, 23-07-2017), «El Gobierno quiebra el principio de separación de poderes»:
  «tales principios se quiebran cuando el Gobierno hace uso espurio de los mecanismos de veto y de bloqueo»; «El Gobierno
  está vetando iniciativas considerando sus implicaciones de gastos o de ingresos en presupuestos de ejercicios
  posteriores, que aún no se han presentado, ni debatido, ni aprobado»; PP y Ciudadanos, con mayoría en la Mesa, «han
  renunciado a rechazar los vetos abusivos». Copia
  https://web.archive.org/web/20261226174645/https://rafaelsimancas.wordpress.com/2017/07/25/el-gobierno-quiebra-el-principio-de-separacion-de-poderes/
  - Tuits: 788071768019853312 (17-10-2016), 986195878435282944 (17-04-2018, «El TC rechaza el abuso del Gobierno y su socio
    Ciudadanos en los vetos a leyes de la oposición…»), 989051962040647680 (25-04-2018), 997120078201094144 (17-05-2018),
    1171380527171035141 (10-09-2019, «Hasta el Tribunal Constitucional les condenó»).
- **Después:** 16-12-2023 · columna «La derecha quiebra la separación de poderes en el Senado»: «La mayoría del PP en el
  Senado socava la separación de poderes cuando no respeta la prerrogativa constitucional del Gobierno a la hora de prestar
  conformidad o disconformidad […] El argumento de la anualidad presupuestaria convencional resulta anacrónico». Copia
  https://web.archive.org/web/20261226174713/https://fundacionsistema.com/la-derecha-quiebra-la-separacion-de-poderes-en-el-senad/
  - Tuits: 26-06-2021, 1408711903745122309 (a Javier Maroto, por las peluquerías: «¿Consecuencias? ¿Qué consecuencias? Leed
    el art.134.6 de la Constitución…»); 1736343540458790990 (17-12-2023); 1737097125471625679 (19-12-2023);
    2040831704877662406 (05-04-2026).
- **El Tribunal Constitucional:** STC 167/2023, de 22-11-2023 (BOE-A-2023-25988, SHA-256
  143c6cc3a9e533e79689d2af25371b6d091498180297d12c19ea3721f7855a01), amparo de Maroto y Pradas: el veto «no respetaba, en este
  caso, la regla de la anualidad del presupuesto» (pág. 169515). STC 135/2025, de 11-06-2025 (BOE-A-2025-14588, SHA-256
  6a42d1bf47538ee3a9309037dfa215f8a944988702a328dd02cd603a1d050874): «ha de concluirse que el Gobierno se ha excedido en el uso
  de la prerrogativa del artículo 134.6 CE» (pág. 94234).
- **Cifras:** 68 vetos en la XII legislatura, 67 con Rajoy; Sánchez levantó 36; 20 en el Senado en la XIV, todos aceptados
  (Cuadernos Manuel Giménez Abad núm. 28, 12-2024, págs. 108-109, Dialnet 10038598, SHA-256
  d0f256e613cf45a671f6f84fdebc07c7daab049468ceaa867f6651abdc432410).
- **Justificación del político:** el veto es una prerrogativa del Gobierno y el precepto está «puesto en razón» (ya lo decía
  en 2017); la presupuestación en dos fases dejaría atrás la anualidad.
- **Notas / veredicto:** el mismo argumento (la anualidad), al revés, y el Constitucional dando la razón al de 2017.
  Necesita explicar qué es el 134.6. Falta el recuento de vetos en el Congreso en la XIV y la XV.

### sim-07 · Decretos «ómnibus»: «una falta de respeto» (2013) y «trocear el RDLey es recortar ayudas» (2025)
- **Estado:** prometedor (se solapa con sim-03: decidir cuál)
- **Origen:** Diario de Sesiones y X (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 12-09-2013 · Pleno, RDL 11/2013 (DSCD-10-PL-136, pág. 10, copia 20240706033155, SHA-256
  1337ec4c108a5198c18869c74245e2d2c7c119bf7890cf3b94d70460f106c889): «Nos obliga a votar en conjunto disposiciones que no
  tienen nada que ver, que no son homogéneas. Es una falta de respeto a la noble función de esta Cámara en su protección a
  las víctimas de un trágico accidente y una falta de respeto en definitiva a las propias víctimas del accidente de
  Santiago». Se abstuvo (191-15-111). Tuit 378070446815846401, el mismo día. Firmó el recurso contra el RDL 8/2014: «La
  Constitución, en su artículo 86, no habilita al Gobierno para hacer "decretos-leyes ómnibus"» (pág. 29).
- **Después:** 24-01-2025 · tuit 1882718567764041756 («¡Ojo! Trocear el RDLey es recortar ayudas…») y columna «El PP castiga a
  pensionistas y usuarios del transporte público»: «Plantean la falsa alternativa de "trocear" el decreto». Votó «Sí» al RDL
  9/2024 el 22-01-2025, derogado 171-177-1. También 28-01-2026, 2016430099587875280 y 2016436400950825080 («Hacer una ley o
  un RDL distinto para cada artículo sería inviable»), y 27-02-2026, 2027346652697149537.
- **Justificación del político:** 12-01-2024: el contenido heterogéneo venía «obligado por las condiciones establecidas por
  la Comisión Europea».
- **Notas / veredicto:** la STC 199/2015 (resolvió ese recurso) no prohíbe los decretos heterogéneos por serlo. Falta
  comprobar que el RDL 1/2025 fue una versión troceada del 9/2024. El hito de 2013 (Santiago) es muy fuerte.

### sim-08 · Prisión permanente revisable: «cuando volvamos a gobernar, derogaremos esta pena» (2015)
- **Estado:** prometedor (mejor como caso del PSOE, con él en la cronología)
- **Origen:** su blog (26-12-2026)
- **Persona / tipo propuesto:** PSOE / promesa-incumplida
- **Antes:** 05-02-2015 · blog, «A mí no me podemizan»: «…será con nuestro voto en contra y con nuestro recurso al Tribunal
  Constitucional. Y cuando volvamos a gobernar, derogaremos esta pena…» (copia
  https://web.archive.org/web/20261226174838/https://rafaelsimancas.wordpress.com/2015/02/05/a-mi-no-me-podemizan/). Programas del
  PSOE de 2015 (pág. 107) y 2016 (pág. 106): «Derogar de forma inmediata la prisión permanente revisable».
- **Después:** sigue en el Código Penal (artículo 140.1, texto consolidado BOE-A-1995-25444, actualizado el 09-04-2026). Los
  programas de 04-2019 y 2023 ya no la mencionan. La STC 169/2021 la avaló (BOE-A-2021-18372, SHA-256
  0fc166582868b432ee1de6e1f82a85abb955f5a723c6bd08d18c43149b1543dc).
- **Notas / veredicto:** falta saber qué pasó con la proposición de derogación de 2018 y si el PSOE se ha pronunciado después.

### sim-09 · RTVE: contra la «simple mayoría» de Rajoy (2018); a favor del decreto de 2024
- **Estado:** prometedor (hito de `psoe-rtve-mayoria-absoluta-por-decreto` o caso propio)
- **Origen:** sus columnas y votaciones (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 11-05-2018 · «RTVE pública, servicio privado» (https://fundacionsistema.com/rtve-publica-servicio-privado/): el PP
  cambió la ley «para sustituir la mayoría parlamentaria de dos tercios por la simple mayoría […] se daba paso, una vez
  más, a la etapa negra de la manipulación». También 06-07-2018, «RTVE: una explicación».
- **Después:** votó «Sí» al RDL 5/2024 el 30-10-2024, 175-1-0
  (`Leg15/Sesion073/20241030/Votacion001/VOT_20241030123350.json`); el 20-12-2024 presume de la renovación del Consejo.
- **Notas / veredicto:** en la misma línea que lop-01 (Óscar López). Aporta poco como caso aparte.

### sim-10 · Bildu: «No hemos pactado ni vamos a pactar con Bildu» (02-06-2019)
- **Estado:** prometedor (hito de `psoe-no-pactara-con-bildu`)
- **Origen:** X (26-12-2026)
- **Persona / tipo propuesto:** PSOE / cambio-de-postura (hito)
- **Antes:** 02-06-2019 · tuit de @PSOE 1135283795870068739 (*El Objetivo*, laSexta): «📺 @SimancasRafael: Es muy grave que
  el PP pretenda marginar a Ángel Gabilondo. No hemos pactado ni vamos a pactar con Bildu…». 06-03-2016,
  706596369809674240 (@ObjetivoLaSexta) y 706596491603869696 (@PSOE): «No vamos a abrir la puerta a la secesión ni que la
  gobernabilidad del país descanse en Bildu o ERC».
- **Después:** el acuerdo del 20-05-2020 ya está en ese caso; 01-12-2020, 1333737565887860740 («nuestro apoyo a 8 enmiendas»).

### sim-11 · «101 leyes, 90 decretos… Y TODAS se han discutido, votado y aprobado en el Congreso»
- **Estado:** débil
- **Origen:** X (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / falsedad
- **Antes:** 10-09-2020 · el Congreso deroga el RDL 27/2020, 156-193-0, con su voto a favor (BOE-A-2020-10491).
- **Después:** 23-12-2022 · tuit 1606255962855047173, en respuesta a Feijóo («133 leyes han entrado en vigor en BOE sin
  discutir en el Congreso»): «En esta legislatura han ido a BOE: -101 Leyes -90 Reales Decretos Leyes -1 Real Decreto
  Legislativo Y TODAS se han discutido, votado y aprobado en el Congreso.»
- **Notas / veredicto:** a esa fecha el BOE había publicado 91 decretos-ley, así que su 90 puede excluir ya el derogado:
  entonces lo único inexacto es «han ido a BOE» y el real decreto legislativo, que el Congreso no vota. Sirve como hito
  de sim-03 (ahí sí desglosa).

### sim-12 · El CIS: «macrococinada» (2016) y «engañan dolosamente quienes acusan al CIS» (2020)
- **Estado:** débil
- **Origen:** sus columnas (26-12-2026)
- **Persona / tipo propuesto:** Rafael Simancas / doble-rasero
- **Antes:** 15-06-2016 · «la macroencuesta macrococinada del CIS» (fundacionsistema.com/y-si-hablamos-de-empleo-de-educacion-y-de-pensiones/).
- **Después:** 25-09-2020 · «engañan dolosamente quienes acusan al CIS, una y otra vez, de manipular datos. Lo hacen sin
  pruebas, porque no existen»; 18-02-2022, «¿Por qué la derecha ataca al CIS?».
- **Notas / veredicto:** «cocinada» puede ser solo el término técnico. Haría falta una acusación clara de manipulación
  anterior a 2018 (la búsqueda en X solo devolvió tuits desde 2022).

### sim-13 · Apuntes sueltos
- **Estado:** débil (en conjunto; se reabre el que gane pruebas)
- **Origen:** barrido de sus textos (26-12-2026)
- **Notas / veredicto:**
  - Ampliar el plazo de enmiendas para bloquear leyes: «irregular y fraudulenta» en 2017; después lo hacen PSOE y Sumar en la
    Mesa. Falta el recuento de ampliaciones por legislatura.
  - 24-08-2025, 1959540718256488625: «148 de los 154 Reales Decretos Leyes» convalidados. A esa fecha eran 162, con seis
    derogados: el total está mal, la proporción casi no cambia.
  - Fiscalía (18-05-2017 y 17-01-2020), concierto y financiación singular (18-10-2009 y 27-09-2024), Aena, aforamientos
    (22-02-2019), «Congreso cerrado… Falso» (10-04-2020, STC 168/2021), «transfuguismo es corrupción» (26-03-2021): sin
    contradicción limpia en lo leído. Laicidad, impuestos, Poder Judicial, listas abiertas: barridos, nada.
  - «Tres presupuestos en tiempo y forma» (09-06-2023): la misma frase que `patxi-lopez-presupuestos-en-tiempo-y-forma-epoca-de-rajoy`.

## Pistas para otras personas (sin investigar)

- **Félix Bolaños** y «más que cualquier parlamento autonómico»: más floja que la de Simancas. Exceptúa a la Comunitat Valenciana el
  30-07-2025 (42 leyes, 1950458160520511782), el 30-12-2025 (52, 2005990860534784028) y el 05-05-2026 (62), y ese día desglosa la
  cuenta (La Moncloa, ver sim-03). Sin desglose ni excepción: 26-12-2024, «25 leyes […], más que cualquier CCAA» (1872371998787293378; el BOE
  publica 13 de las Cortes y 20 de Navarra), y 30-07-2026, «74 leyes, más que cualquier parlamento autonómico»
  (2082723334714687672). Con su forma de contar, las dos se sostienen; solo con leyes, no.
- **Isabel Rodríguez**, que en 2017 pedía cesar a Catalá porque «al señor presidente del Gobierno no le queda más remedio que
  cesarle» (DSCD-12-PL-53, pág. 42), reprobada como ministra por el Senado hacia el 18-02-2026 (solo prensa). Ya tiene perfil.
- **Margarita Robles**: Montoro «está reprobado y no puede seguir como ministro» (29-06-2017), y las reprobaciones desde 2023.
- **Pedro Sánchez** y los vetos: «Hemos levantado los vetos del Gobierno del PP, que lo que hizo fue vetar y no gobernar»
  (20-06-2018, 1009390158335143937).

## Copias de los tuits en Web Archive (CDX, 26-12-2026)

La dirección es `https://web.archive.org/web/<copia>/https://twitter.com/<cuenta>/status/<id>`.

| Tuit | Para | Copia |
| --- | --- | --- |
| 2022995048720465943, 15-02-2026 | sim-01 | 20260215112259 (JSON) |
| 2022006720017707045, 12-02-2026 | sim-01 | 20260212175543 (JSON) |
| 1970762387168088160, 24-09-2025 | sim-01 | 20250924080902 (JSON) |
| 2078789862535070164, 19-07-2026 | sim-03 | 20260719103139 (JSON) |
| 2071151448113529266, 28-06-2026 | sim-03 | 20260628083920 (JSON) |
| 2062195825657225471 (@psoe_m), 03-06-2026 | sim-03 | 20260603153253 (JSON; el vídeo, copia local en `tuits/`) |
| 2053038255872835665, 09-05-2026 | sim-03 | 20260509090358 (JSON) |
| 1950472141217862095, 30-07-2025 | sim-03 | 20250730082251 (JSON) |
| 1551497076890107904, 25-07-2022 | sim-03 | 20220725145601 (HTML) |
| 1544961889360351232, 07-07-2022 | sim-03 | 20220707083025 (HTML) |
| 1356889557007011840, 03-02-2021 | sim-04 | 20210203085749 (HTML) |
| 1355461900272885761, 30-01-2021 | sim-05 | 20210130102444 (HTML) |
| 1350018518159388674, 15-01-2021 | sim-05 | 20210115095446 (HTML) |
| 1408711903745122309, 26-06-2021 | sim-06 | 20210626090116 (HTML) |
| 1171380527171035141, 10-09-2019 | sim-06 | 20190926024023 (HTML) |
| 1333737565887860740, 01-12-2020 | sim-10 | 20201201114018 (HTML) |
| 1135283795870068739 (@PSOE), 02-06-2019 | sim-10 | 20220826223537 (HTML) |

Sin copia: 1763175775417618460 y 1775495329422454861 (sim-01), 1606255962855047173 y 2089255070999171082 (sim-03),
1676589062805659648 (sim-04), 986195878435282944 (sim-06) y 1009390158335143937. El resto, sin mirar.

## Búsquedas en X (from:SimancasRafael)

X limita las búsquedas seguidas (devuelve cero) y en rangos largos se deja tuits: acotar.

| Palabras | Rango pedido | Rango cubierto | Tuits |
| --- | --- | --- | --- |
| decretazo, «decreto ley», ómnibus | 01-01-2012 – 01-06-2018 | — | 1 |
| (sin palabras, prueba) | 2014 | 06-12-2014 – 01-01-2015 | 140 |
| decreto(s), decretazo(s) | 01-10-2011 – 01-06-2018 | 13-09-2012 – 12-04-2018 | 33 |
| ómnibus, trocear, decretos-ley | 20-07-2021 – 27-12-2026 | 13-09-2021 – 10-11-2026 | 48 |
| leyes | 01-01-2022 – 27-12-2026 | 07-01-2022 – 25-11-2026 | 157 |
| presupuestos | 01-06-2017 – 02-06-2018 | 05-09-2017 – 23-05-2018 | 25 |
| presupuestos | 01-06-2019 – 26-11-2021 | 13-06-2019 – 26-11-2021 | 47 |
| presupuestos | 02-06-2018 – 15-11-2023 | 26-11-2021 – 20-12-2022 | 20 |
| presupuesto(s), PGE, prórroga y derivados | 15-11-2023 – 27-12-2026 | 19-12-2023 – 21-12-2026 | 18 |
| elecciones, 14F, aplazar, aplazamiento, urnas | 01-01-2021 – 05-05-2021 | 15-01-2021 – 01-05-2021 | 19 |
| amnistía, indulto(s), autodeterminación, sedición, rebelión, Puigdemont | 01-01-2012 – 20-11-2023 | 30-03-2012 – 13-11-2023 | 94 |
| amnistía, Puigdemont, Junts, referéndum | 01-05-2023 – 20-11-2023 | 05-07-2023 – 13-11-2023 | 11 |
| reprobación y derivados | 01-01-2012 – 27-12-2026 | 29-02-2024 – 19-08-2026 | 6 |
| Catalá, Moix, Maza, reprobar, dimisión, dimitir, cese | 01-09-2016 – 02-06-2018 | 31-05-2017 – 31-05-2018 | 20 |
| veto(s) y derivados, (dis)conformidad | 01-06-2016 – 27-12-2026 | 22-09-2016 – 23-09-2026 | 52 |
| (Constitucional, TC) + (Senado, veto, enmiendas, presupuesto, 134) | 01-06-2025 – 27-12-2026 | 12-05-2026 – 24-10-2026 | 7 |
| CIS | 01-01-2012 – 27-12-2026 | 14-02-2022 – 24-11-2026 | 20 |
| Bildu, Otegi | 01-01-2012 – 27-12-2026 | 02-08-2012 – 29-10-2024 | 33 |
| (leyes, normas) + (autonómico(s), CCAA, comunidad, autonomía) | 01-01-2024 – 27-12-2026 | 26-12-2024 – 17-08-2026 | 8 |

Sin cubrir: «presupuestos» entre 02-06-2018 y 31-05-2019.
