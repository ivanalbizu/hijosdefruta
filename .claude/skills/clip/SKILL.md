---
name: clip
description: Prepara un clip corto de vídeo (antes y después, 4:5, con subtítulos) de un caso publicado de hijosdefruta para difundirlo en X desde @hijoputismo_com - elige el caso, ajusta los cortes con whisper, escribe el guion en investigacion/clips/, lo genera con npm run clip y lo revisa. Úsala cuando el usuario diga «haz un clip», «clip de <caso>», «/clip», «prepara vídeos para X» o similar. Nunca publica nada.
---

# Clips de vídeo para X

Un clip enfrenta en unos 40 segundos el vídeo del antes y el del después de un caso **ya publicado**. Es
lo que mejor funciona en X: se entiende sin sonido y sin abrir el enlace. El montaje es mecánico
(`npm run clip`, [scripts/clip.mjs](../../../scripts/clip.mjs)); esta skill recoge el criterio.

Las reglas editoriales del caso siguen valiendo: el clip no puede decir nada que el caso no pruebe.

## Organización

```
investigacion/clips/
  <slug>.yaml               guion (en git): cortes, subtítulos, notas y publicaciones
  <slug>--<variante>.yaml   otra versión del mismo caso (más corta, otro hito…)
  videos/<nombre>.mp4       clip terminado (fuera de git)
  videos/<nombre>-portada.png   portada para Instagram (fuera de git)
  fuentes/<id>-<desde>-<hasta>.mp4   tramos originales de YouTube (fuera de git; no se borran)
```

Con el guion se rehace el clip en cualquier momento. Los tramos de `fuentes/` son la copia si el canal
retira el vídeo: no los borres. `npm run clip -- --lista` enseña qué casos tienen guion, si el clip está
generado, desactualizado (tramos del guion cambiados desde que se generó) o publicado, y los casos con vídeo sin guion.

## 1. Elegir el caso

- `npm run clip -- --lista`: la segunda parte son los candidatos, con el canal de cada vídeo.
- **Solo vídeo institucional** (Canal Parlamento, Senado, La Moncloa, parlamentos autonómicos, plenos
  municipales) **o de los canales de los propios partidos**. Nunca cortes de televisión, radio ni
  medios: pueden acabar en reclamaciones de derechos y en una cuenta pequeña hacen mucho daño. Si el
  antes o el después solo está en un medio, el caso no lleva clip (o se hace con otro hito de la
  cronología que sí sea institucional).
- **Frase contra hecho**: si un lado es un hecho con recorte oficial (`documento.imagen`: votación
  nominal, BOE, Diario de Sesiones), ese tramo puede ser el recorte en vez de un vídeo (ver el guion).
  Así entran los casos «dijo / votó». Si el hecho es una cifra que necesita matices largos (Albares y
  las licencias anteriores al 7 de octubre), mejor la imagen OG.
- Que el contraste se entienda en dos frases cortas, una de cada lado. Si necesita explicación larga,
  mejor la imagen OG que un clip.
- Con la vista en mayo de 2027 (autonómicas y municipales), tienen prioridad los casos de cargos que
  vuelven a presentarse y los de actualidad.

## 2. Ajustar los cortes

Mismo entorno que [/transcribir](../transcribir/SKILL.md) (venv con yt-dlp y faster-whisper en el
scratchpad). Descarga un tramo **más amplio** que el del caso (10 s por cada lado) con
`--download-sections "*<desde>-<hasta>" --force-keyframes-at-cuts` y transcríbelo con `--palabras`
(`--idioma ca|eu|gl` si toca).

- **Inicio y final en un silencio**, medidos con la energía del audio (abajo), para no arrastrar el
  final de la palabra anterior ni cortar la última. Si no hay silencio (el político enlaza con la frase
  siguiente), recorta el audio en trozos de 0,3 s alrededor del final y transcribe cada uno por separado
  (`ffmpeg -ss <a> -to <b> -i amplio.mp4 -vn -ac 1 trozo.wav`): así se ve en qué trozo está la última
  palabra y dónde empieza la siguiente. Luego comprueba el clip generado transcribiendo sus últimos
  2–3 s del tramo. En Iglesias, el «hoy» de Montero duraba 0,3 s pegado a «y no solamente…».
- **Empieza donde arranca la idea**, no en la frase destacada: en Illa, «Pues dicen literalmente…»
  antes del «ni habrá amnistía», para que se entienda a qué responde.
- **No cortes la frase final.** Whisper da el inicio de cada palabra, no su final, y a veces toma la
  última sílaba por la palabra siguiente (en Rodalies, el «-ble» de «posible» salía como «y»). Mira la
  energía del audio cada 50 ms en ese segundo y corta en el hueco de silencio antes de la palabra
  siguiente, no en el tiempo de whisper:

  ```bash
  ffmpeg -v error -ss <s> -t 1.6 -i amplio.mp4 -ac 1 -ar 8000 -f s16le - | node -e "
  const c=[];process.stdin.on('data',d=>c.push(d)).on('end',()=>{const b=Buffer.concat(c),w=400;
  for(let i=0;i+w<=b.length/2;i+=w){let s=0;for(let j=i;j<i+w;j++){const v=b.readInt16LE(j*2);s+=v*v}
  console.log((<s>+i/8000).toFixed(2),(10*Math.log10(s/w/2**30+1e-12)).toFixed(1))}})"
  ```
- Cada tramo entre 10 y 20 s; el clip completo, de 30 a 45 s.
- `desde` y `hasta` van en segundos del vídeo de YouTube, con un decimal. Con
  `--force-keyframes-at-cuts` el tramo amplio empieza justo donde se pidió, así que el segundo en YouTube
  es el inicio del tramo amplio más el tiempo de whisper. El `t` de cada subtítulo es ese segundo menos
  `desde`.

## 3. Guion

`investigacion/clips/<slug>.yaml` (formato completo en la cabecera de `scripts/clip.mjs`; ejemplo:
[illa-ni-habra-amnistia.yaml](../../../investigacion/clips/illa-ni-habra-amnistia.yaml)).

- **Subtítulos**: el texto de la **cita verificada del caso**, nunca la transcripción automática. Si el
  tramo incluye frases que no están en la cita, escúchalas y transcríbelas literalmente; si hay duda,
  recorta el tramo. Trozos de 3 a 8 palabras, cortados por pausas o comas; `t` es el inicio de la
  primera palabra según whisper (en segundos desde el inicio del tramo) y cada uno dura hasta el siguiente.
- **Otra lengua** (catalán, euskera, gallego): la traducción que ya está en el contexto del caso, y
  `nota: Subtítulos traducidos del <lengua>`.
- **`destacado: true`** solo en la frase que hace el contraste (dos o tres trozos por tramo). Sale en el
  color del tramo.
- **`credito`** (obligatorio): el canal que publicó el vídeo, comprobado en YouTube, no el medio de la
  fuente textual («Canal Parlamento», «Canal del PSOE en YouTube»).
- **`lugar`**: el órgano o acto, corto («Pleno del Congreso», «Consell Nacional del PSC»).
- **`nota`**: si una frase del clip no se entiende sola («este planteamiento»), acláralo con lo que dice
  el contexto del caso, sin valoraciones. Una línea.
- Un hito de la cronología sale como «ANTES»; si va después del cambio, `etiqueta: despues`.
- **Justificación**: si el caso recoge la del político (o la de su partido) en vídeo institucional, va
  como último tramo con `etiqueta: justificacion` (rótulo gris). Las reglas del proyecto piden incluirla;
  en el clip de Iglesias, la respuesta de Irene Montero en el Congreso.
- **Cifras**: en el texto propio de los subtítulos, los miles con espacio fino U+202F («540 000»),
  como en el resto de la web; el generador falla si llevan espacio normal. En las citas, la forma de la
  fuente («16.600»).
- **Capturas de tuits**: un tramo de documento usa también `tuit.imagen`. Con `franja: [y0, y1]` se
  deja solo el texto del tuit, sin la tarjeta del enlace (que suele llevar el logotipo de un medio).
- **La pregunta del periodista**, si hace falta para entender la respuesta, entra en el tramo con el
  prefijo «Pregunta:» y el texto literal (en Lastra, la del contexto del caso).
- **`congelar: 1.5`** cuando la frase clave acaba justo en el corte y no da tiempo a leerla: mantiene
  el último fotograma en silencio con el subtítulo.
- **Tramo de documento** (`documento: true`, `duracion: 8–9`): el recorte se desplaza de arriba abajo y
  se para 2 s al final, donde suele estar el resaltado. Si el texto sale pequeño, `zona: [x0, x1]`
  amplía solo la franja útil (en una votación nominal, la columna de nombres y el «SÍ»: `[0, 700]`).
  Subtítulos: resumen fiel del `hecho`, sin añadir nada; la `nota`, de dónde sale el documento.
  Un recorte bajo (una frase de una transcripción, un párrafo de un acuerdo) sale como tarjeta blanca
  centrada; si el documento está en otra lengua, los subtítulos son la traducción del contexto del caso.
- **`ampliar: 0.78`** en vídeos del Canal Parlamento que llevan subtítulos automáticos incrustados abajo:
  se queda con la parte de arriba y los quita (si no, se solapan con los nuestros). Compruébalo siempre
  en el mosaico.

## 4. Generar y revisar

```bash
YTDLP="<scratchpad>/venv-whisper/bin/python -P -m yt_dlp" npm run clip -- <slug>
```

Tarda unos 40 s. Revisa con un mosaico de fotogramas (uno por subtítulo, el rótulo y el cierre), leído
con Read:

```bash
for t in 1 8 15 22 30 37; do ffmpeg -v error -y -ss $t -i investigacion/clips/videos/<slug>.mp4 -frames:v 1 -vf scale=540:-1 <scratchpad>/f-$t.png; done
ffmpeg -v error -y $(for t in 1 8 15 22 30 37; do echo -i <scratchpad>/f-$t.png; done) -filter_complex "[0][1][2]hstack=3[a];[3][4][5]hstack=3[b];[a][b]vstack" <scratchpad>/mosaico.png
```

- Ningún texto cortado ni pegado al borde; subtítulos centrados y de tres líneas como mucho.
- El color destacado cae en la frase del contraste.
- Luego pide al usuario que lo vea **con sonido** para confirmar que los subtítulos van a la par de la
  voz. No lo des por bueno sin esa confirmación.

**Portada de Instagram.** Sale con el clip; para rehacerla sola, sin descargar ni montar el vídeo:
`npm run clip -- <slug> --portada`. Lleva el tipo, el nombre, el primer «antes» y el último «después»: de
un tramo de vídeo, sus subtítulos destacados entre comillas; de uno de documento, el resumen entero.
Léela con Read y comprueba que **cada texto se entiende solo y dice lo mismo que en el clip**: un
destacado puede perder fuera del vídeo lo que le da sentido (el de Sánchez de 2016 perdía el «no»). Si
pasa, fija el texto en `portada.antes` / `portada.despues` del guion: el script exige que cada trozo (con
[…] entre ellos) esté literal en los subtítulos del tramo. Instagram muestra en la rejilla solo el centro
de la portada (~760×1010 px): el diseño ya deja todo dentro; para verlo como en el perfil,
`ffmpeg -i <portada> -vf "scale=-1:1920,crop=1080:1440" <scratchpad>/rejilla.png`.

## 5. Texto para publicar

En la respuesta al usuario, junto a la ruta del vídeo:

- **Tuit**: una línea neutra que sitúe sin repetir la frase del político ni calificar: «Salvador Illa
  ante el Consell Nacional del PSC, en 2021 y en 2023.» Sin «mentira», sin ironía ni adjetivos.
- **Respuesta propia** al tuit con el enlace al caso (`https://hijoputismo.com/casos/<slug>/`): X
  penaliza los enlaces en el tuit principal.
- Añade el clip al final del calendario privado del usuario, `investigacion/material/clips/calendario.md`
  (fuera de git: no lo saques de ahí ni lo incluyas en commits), con su día, el tuit y la respuesta,
  alternando personas y temas. Cuando el usuario pregunte qué le toca publicar, la respuesta está ahí.
- **Instagram** (@hijoputismo_com), el día después que en X: el mismo vídeo con recorte «Original» y la
  portada subida en «Foto de portada» → «Seleccionar del ordenador» (solo se puede elegir al publicar;
  luego, desde la web, no se cambia). Texto: quién, cuándo y las citas literales del caso entre «», una
  línea «Fuentes: …» con fechas, «Cita literal, fecha y fuente de cada parte en hijoputismo.com (enlace
  en el perfil)» y tres hashtags. En Instagram los enlaces del texto no se pueden pulsar. Enséñalo al
  usuario antes de publicar.
- Si el usuario lo publica, anótalo en `publicaciones` del guion
  (`{ fecha, cuenta: hijoputismo_com, url }`) para no repetirlo y para medirlo después, y márcalo como
  publicado en el calendario, con el enlace al tuit.

## 6. Commit

Si el usuario lo pide: solo el guion (`investigacion/clips/<slug>.yaml`); los vídeos, las portadas y el
calendario están fuera de git.
