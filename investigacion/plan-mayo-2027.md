# Plan para las autonómicas y municipales del 23 de mayo de 2027

Acordado con el usuario el 07-12-2026. Los casos se difunden desde @hijoputismo_com (crecimiento orgánico, sin
pagar; un poco cada día). Procedimiento de cada paso: skills `/candidatos`, `/fuentes-primarias`,
`/transcribir`, `/publicar-caso` y `/clip`.

## Decisiones del usuario (07-12-2026, «seamos ambiciosos»)

1. **Alcance ampliado a los partidos que se presentaron dentro de Sumar en 2023** (Más Madrid, Compromís,
   Comuns, IU, Chunta, Més per Mallorca, Drago…) y, en Navarra, a Geroa Bai y Contigo-Zurekin. La lista
   completa está en la skill `/candidatos` y en el filtro de `investigacion/rastreo/config.yaml`.
2. **Cataluña entra** (municipales): Barcelona y las capitales donde gobiernan o compiten PSC, ERC, Junts o
   los Comuns.
3. **Candidatos que también suenan para la sucesión del PSOE** (García-Page, Óscar López, Morant…): los casos
   sobre su trayectoria propia se publican ya. Solo va en `draft` lo que dependa de que opten a la Secretaría
   General (mismo criterio que con Patxi López y la gestora).
4. **Página `/elecciones-2027/`**: casos agrupados por comunidad y por ciudad. Se monta en cuanto haya casos
   de varias comunidades (objetivo: febrero). Diseño pendiente; idea inicial: el perfil de la persona recibe la
   candidatura (elección, ámbito, cargo al que opta) solo cuando sea oficial o la haya anunciado su partido,
   y la página se genera a partir de los perfiles y sus casos, sin tocar el esquema de los casos.

## Qué se vota

- **Autonómicas en 10 comunidades:** Asturias, Baleares, Canarias, Cantabria, Castilla-La Mancha, Comunidad
  Valenciana, Madrid, Murcia, Navarra y La Rioja (Extremadura y Aragón adelantaron y no votan; Ceuta y
  Melilla eligen asamblea el mismo día).
- **Municipales en toda España.**

## Paso 1: inventario de candidatos (diciembre)

Las candidaturas cambian: la prensa de julio de 2026 es anterior al 29N y a la gestora del PSOE. Para cada
fila, anotar nombre, fuente del anuncio (nota del partido, mejor que prensa) y fecha. La columna «ya hay» son
los casos o perfiles que existen.

### Autonómicas

| Comunidad | PSOE | Socios y Sumar | Ya hay |
| --- | --- | --- | --- |
| Madrid | Óscar López (prensa, 03-2026) | Más Madrid (Mónica García, ministra; candidato por confirmar) | — |
| C. Valenciana | Diana Morant (prensa) | Compromís (por confirmar) | 5 casos de Morant |
| Canarias | Ángel Víctor Torres (prensa) | Fernando Clavijo (CC, presidente), Drago | perfil de CC |
| Castilla-La Mancha | García-Page (presidente) | — | — |
| Asturias | Adrián Barbón (presidente) | IU (socio de gobierno) | usr-12 en espera (UCO) |
| Navarra | María Chivite (presidenta) | EH Bildu, Geroa Bai, Contigo-Zurekin | perfil de EH Bildu |
| Baleares | por confirmar (Armengol valoraba no repetir) | Més per Mallorca | 1 caso de Armengol |
| Cantabria, Murcia, La Rioja | por confirmar | — | — |

### Municipales (grandes ciudades y capitales)

| Ciudad | Personas | Ya hay |
| --- | --- | --- |
| Madrid | Reyes Maroto (PSOE, primarias 07-2026); Más Madrid | — |
| Barcelona | Jaume Collboni (PSC, alcalde); ERC, Junts y Comuns por confirmar | 3 casos de Colau |
| Valencia | Pilar Bernabé (PSPV, delegada del Gobierno durante la dana); Compromís | — |
| Sevilla | Antonio Muñoz (PSOE) | — |
| Pamplona | Joseba Asirón (EH Bildu, alcalde por la moción de censura de 2023) | `saiz-ni-alcalde-a-joseba-asiron` |
| Las Palmas de Gran Canaria | Carolina Darias (PSOE, alcaldesa) | perfil y 1 caso |
| Vigo, A Coruña | Abel Caballero, Inés Rey (PSOE, alcaldes) | — |
| Bilbao, Vitoria, San Sebastián | PNV y PSE (por confirmar) | — |
| Santiago, Pontevedra | BNG (alcaldes) | — |
| Lleida, Tarragona, Girona | PSC, ERC, Junts (por confirmar) | — |

## Paso 2: investigar (diciembre–marzo)

Un archivo `investigacion/candidatos/<persona>.md` por persona, unas dos personas por semana. Orden: los tres
exministros candidatos y los tres presidentes del PSOE; luego Maroto, Bernabé, Collboni, Asirón, Clavijo,
Darias y Caballero; después el resto.

Por dónde buscar, de más a menos rentable:

1. **Programas de 2023 de quien gobierna** → `/promesas` (cumplida, incumplida, parcial) y casos de promesa
   incumplida: Castilla-La Mancha, Asturias, Navarra, Canarias, Barcelona, Vigo, A Coruña, Las Palmas,
   Pamplona. Es lo que pregunta el votante: «¿cumplió?».
2. **Del ministerio a la comunidad**: lo que dijeron o hicieron en el Gobierno sobre su comunidad frente a lo
   que prometen ahora (Morant y la financiación o la dana, Torres y la migración, López y la vivienda,
   Bernabé y la dana). Fuentes que ya manejamos: Congreso, Senado y La Moncloa.
3. **Parlamentos autonómicos y plenos municipales**: diarios de sesiones de la Asamblea de Madrid, Les Corts,
   el Parlamento de Canarias, el de Navarra, la Junta General de Asturias y las Cortes de Castilla-La Mancha;
   actas de pleno de los ayuntamientos; boletines autonómicos. Hay que añadirlos a `/fuentes-primarias`
   cuando se use el primero.
4. **Pactos postelectorales de 2023** (doble rasero por hechos): lo que se dijo en campaña sobre con quién no
   se pactaría frente a los acuerdos de investidura o de alcaldía.

## Paso 3: publicar y difundir (febrero–mayo)

- Febrero–marzo: uno o dos casos por semana, con perfil e imagen de Wikimedia Commons. Página
  `/elecciones-2027/`.
- Abril: clips de los casos con vídeo institucional o de los canales de los partidos. Añadir las cuentas de
  los candidatos a `investigacion/respuestas/config.yaml` y los canales autonómicos de los partidos al rastreo.
- Mayo (campaña: del 7 al 21): rastreo diario como en el 29N y respuestas con los casos.

## Seguimiento

| Fecha | Qué |
| --- | --- |
| 07-12-2026 | Plan y decisiones del usuario |
