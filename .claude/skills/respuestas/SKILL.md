---
name: respuestas
description: Cruza con los casos publicados los tuits que pega el usuario (enlace y texto) y propone respuestas serias, pocas y con el enlace al caso. No abre X ni lee nada con scripts. Úsala cuando el usuario pegue tuits para responder o diga «busca respuestas», «/respuestas» o similar. Nunca publica nada.
---

# Respuestas en X

Lo publica el usuario a mano. **Nunca escribas, respondas ni des «me gusta» en X, y tampoco lo leas**: ni
Claude in Chrome, ni scripts en la página, ni capturas. Las normas de X prohíben automatizar la web sin su
API, también para leer. Hasta el 29-12-2026 la skill leía las búsquedas con extraer.js; ese día el usuario
decidió pegar él los tuits. No vuelvas a ese modo, ni con menos frecuencia, si el usuario no lo pide
expresamente; si lo pide, recuérdale antes el riesgo.

## Pasos

1. **Tuits:** los pega el usuario: enlace y texto de cada uno y, si cita otro, también el texto citado. Si solo
   da el enlace, pídele el texto. Si no ha pegado ninguno, no abras X: pídeselos y, si quiere ideas de dónde
   mirar, dale las búsquedas para que las abra él a mano (`npm run respuestas -- url` para las cuentas de
   config.yaml y `npm run respuestas -- url --virales` para los tuits con muchos «me gusta» que nombran a
   alguien del alcance; 8 horas por defecto, `--horas N` para otra ventana).
2. **Archivo:** guárdalos en `investigacion/material/respuestas/tuits-AAAA-MM-DD-HHMM.tsv`, una línea por tuit
   con siete campos separados por tabuladores: usuario (sin @), id (el número del enlace), fecha ISO en UTC,
   texto, texto citado, visualizaciones y «me gusta» (los tres últimos, vacíos si no se saben). La fecha sale del
   id: `node -e 'console.log(new Date(Number((BigInt(process.argv[1]) >> 22n) + 1288834974657n)).toISOString())' <id>`.
3. **Cruce:** `npm run respuestas -- cruzar <ese tsv>`. Deja la pasada en
   `investigacion/respuestas/AAAA-MM-DD.md` y se salta los tuits que ya están en la bandeja de hoy o de ayer
   (los guarda en un comentario `<!-- leídos: … -->`; no lo borres). Con `--repetir`, los cruza todos.
4. **Criba:** lee solo la pasada nueva. Todo tuit que comparta tema con un caso lleva borrador (lo
   decidió el usuario el 24-11-2026: él elige cuáles publica), pero recomienda solo dos o tres
   (paso 7). Para cada uno, elige el caso que más se acerque a lo que dice el tuit (no tiene por qué ser el
   primero de la lista; vale uno del mismo tema que no salga en ella) y clasifícalo:
   - **Directo:** el caso trata de lo mismo que el tuit o es del mismo autor.
   - **Tangencial:** solo comparten tema, o el caso es de otra persona. Fíjate en quién habla (no es lo
     mismo María Jesús Montero que Irene Montero).
   - En los **virales** (de usuarios, no de políticos, también los de `virales.cuentas`), el caso tiene que tratar de lo mismo que el tuit
     (la persona y el asunto de los que habla); si no, sin borrador. Tampoco si el tuit trata de una
     causa judicial abierta (salen muchos: joyas, sumarios, imputaciones). La bandeja ordena los tuits
     por «me gusta», si se saben: presenta los virales primero.
   Sin borrador, aunque comparta tema, si responder parecería aprovechar una desgracia: necrológicas,
   ataques o pintadas contra el partido, víctimas de un accidente. Dilo en la bandeja. Abre el caso
   (`src/content/casos/<slug>.mdx`, solo el frontmatter) para cada borrador.
5. **Borradores**, debajo del tuit en la bandeja (con una línea que diga si es directo o tangencial y
   por qué) y también en la respuesta al usuario, primero los directos y luego los tangenciales, cada uno
   con el enlace al tuit:
   - **Breve y con el «después»** (decisión del usuario del 26-11-2026: la gente lee poco). Una o dos
     frases cortas, de unos 120 caracteres sin contar el enlace: el hecho que contradice al político (lo
     que hizo, votó o aprobó, o lo que dicen los datos), con la fecha si hace falta, y el enlace. La
     tarjeta del enlace enseña el título del caso y completa el contraste.
   - **No abras repitiendo lo que dice el tuit** («X dice «…»»): el tuit ya está encima, y repetir su
     frase amplifica su mensaje y parece darle la razón. Si el caso es de otra persona que la del tuit,
     nómbrala.
   - Quien lea el tuit y la respuesta debe ver la contradicción sin abrir el enlace.
   - Seriedad: sin adjetivos, insultos, ironía ni «mentira». El caso habla solo. Una cita, solo si es
     corta y es la que retrata (la promesa incumplida en tres o cuatro palabras), literal y entre «». No
     añadas nada que el caso no pruebe.
   - Máximo 280 caracteres; el enlace cuenta como 23 y algunos signos (€, espacio fino U+202F) cuentan
     doble.
   - Si el caso tiene clip (`investigacion/clips/videos/<slug>.mp4`, ver la skill
     [clip](../clip/SKILL.md)), dilo en el borrador: la respuesta puede llevar el vídeo adjunto, que se
     entiende sin abrir el enlace.
   - Una o dos variantes por tuit, como mucho. Si un caso ya se usó ese día en otra respuesta, cambia
     la redacción.
   - Ejemplos: a «Revalorizar y blindar las pensiones» (PSOE de Aragón): `En 2010, el Gobierno de
     Zapatero suspendió por real decreto-ley la revalorización de las pensiones. Sánchez votó a favor. https://hijoputismo.com/casos/…/`
     · al PSPV, que propone limitar los aforamientos: `Sánchez prometió en 2018 «suprimir los
     aforamientos». El proyecto caducó en 2019 y no ha vuelto. https://hijoputismo.com/casos/…/`
     · en un hilo viral sobre Sánchez candidato: `Prometió limitar el mandato a dos legislaturas. En
     2026 vuelve a encabezar la lista. https://hijoputismo.com/casos/…/`
6. Al final de la pasada: `Revisada el DD-MM: N borradores (D directos, T tangenciales); sin
   respuesta: …` (los que se dejaron sin borrador por delicados, si los hay).
7. **Pocas y espaciadas** (el usuario, 29-12-2026: menos ambición y menos frecuencia). Muchas respuestas con el
   mismo dominio parecen spam para X: di cuáles publicarías, dos o tres al día como mucho, empezando por las
   directas y sin repetir el mismo caso en días seguidos. El resto queda en la bandeja.

Un caso solo sale como candidato si comparte **tema** con el tuit (`temas` en
`investigacion/respuestas/config.yaml`); las palabras en común solo ordenan. Si se pierde un caso claro,
falta una palabra clave en su tema; si un tema mete ruido, sobra una genérica. `npm run respuestas -- temas`
lista los casos por tema y los que no tienen ninguno: tras publicar un caso, comprueba que tiene tema. Las
palabras vacías (`VACIAS`, en `scripts/respuestas.mjs`) solo afectan al orden. Di al usuario lo que cambies.
