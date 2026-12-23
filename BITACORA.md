# Bitácora del proyecto

Registro de lo que vamos haciendo, en orden cronológico.

## 2026-09-09
- Se creó la cuenta de GitHub `mcpz-math`.
- Se creó el repositorio `mcpz-math/mcpz-math.github.io` (público, para GitHub Pages).
- Se creó la carpeta local del proyecto en el Escritorio.
- Se agregaron los archivos `CLAUDE.md` (preferencias de trabajo) y `BITACORA.md` (este archivo).
- Se instalaron Git y GitHub CLI en la computadora de Carmen; se conectó la cuenta `mcpz-math` mediante autenticación por navegador.
- Se creó una página de inicio provisional (`index.html`) y se subió todo al repositorio. El sitio quedará publicado en https://mcpz-math.github.io (puede tardar 1-2 minutos en activarse la primera vez).

## 2026-09-09 (continuación)
- Se definió el estilo visual "Compás": verde bosque + crema + formas geométricas, tipografías Outfit (títulos) y Karla (texto).
- Se rediseñó la página de inicio con enlaces a los 6 cursos: Matemáticas 1 a 5 y la optativa Probabilidad y Estadística.
- Se creó una página individual para cada curso (`matematicas-1.html` … `matematicas-5.html`, `probabilidad-estadistica.html`), cada una con espacios listos para Temario, Materiales y Tareas (pendientes de llenar).
- Los estilos compartidos quedaron en `assets/style.css`.
- Se agregó la etiqueta "Próximamente" a todos los cursos excepto Matemáticas 3.

## 2026-09-09 (reorganización por materia)
- Se definió el flujo de trabajo para ir agregando temas: Carmen comparte el contenido
  (texto, PDF, Word o imagen) de un tema, se arma la página dentro de la carpeta de esa
  materia, se sincroniza con GitHub y se anota aquí.
- Se reorganizó el sitio: cada materia ahora tiene su propia carpeta con su página
  principal en `index.html` (por ejemplo `matematicas-1/index.html`), en lugar de un
  archivo suelto por curso. Así cada materia puede crecer con varios temas y materiales
  dentro de su propia carpeta.

## 2026-09-09 (temario de Matemáticas 3)
- Carmen compartió la "Hoja de registro_MateIII_2026_2027A.pdf" con el temario oficial
  del curso. Se extrajeron 10 temas: Sistemas de ecuaciones simultáneas, Inecuaciones,
  Valor absoluto, Funciones, Funciones cuadráticas, Productos notables y factorización,
  Circunferencia, Parábola, Elipse e Hipérbola.
- `matematicas-3/index.html` ahora es el temario: lista los 10 temas con sus subtemas,
  cada uno enlazado a su propia página independiente
  (`matematicas-3/tema-01-....html` … `tema-10-....html`).
- Cada página de tema tiene espacios listos para llenar contenido, materiales y tarea
  por subtema (pendiente).

## 2026-09-09 (contenido Tema 1)
- Carmen compartió "Clase 1. Sistemas de ecuaciones.pdf" con el contenido de la primera
  clase. Se llenó `matematicas-3/tema-01-sistemas-de-ecuaciones-simultaneas.html` con:
  introducción, definición, el ejemplo del conejo y la palmera, la lista de métodos de
  solución, y las explicaciones de los subtemas Gráfico y Cramer.
- Materiales y tarea del Tema 1 siguen pendientes.

## 2026-09-09 (subtema Gráfico)
- Carmen compartió "Clase 2. Método gráfico.doc.pdf". Se creó una página propia para el
  subtema `matematicas-3/tema-01-grafico.html` (siguiendo el mismo patrón de página
  independiente que los temas), con: objetivo general, antecedentes, los 3 casos posibles
  (solución única / infinito de soluciones / sin solución, con diagramas en SVG), el
  procedimiento de 5 pasos, y el ejemplo resuelto con una gráfica real de las dos rectas
  y su punto de intersección (2, −1), más la comprobación.
- El bloque "Gráfico" dentro de `tema-01-sistemas-de-ecuaciones-simultaneas.html` ahora
  enlaza a esa página ("Ver contenido completo →").
- Criterio para futuras clases: cuando el material de un subtema sea extenso (como en
  este caso), se le da su propia página `tema-XX-nombre-subtema.html` en vez de meterlo
  en el bloque del temario del tema.

## 2026-09-09 (ejercicios del subtema Gráfico)
- Carmen compartió "Serie1_grafico.pdf" con 10 ejercicios de sistemas de ecuaciones para
  resolver por método gráfico, más una rúbrica de evaluación con 5 competencias.
- Se agregó la sección "Ejercicios — Serie 1" a `matematicas-3/tema-01-grafico.html`,
  con el propósito, las instrucciones, los 10 ejercicios en tarjetas numeradas, y la
  rúbrica completa en una tabla (con desplazamiento horizontal en pantallas pequeñas).

## 2026-09-11 (subtema Cramer)
- Carmen compartió "Clase 3. Método de Cramer.pdf". Se creó la página propia del subtema
  `matematicas-3/tema-01-cramer.html` con: objetivo general, antecedentes, definición de
  determinante, observación (determinante = 0), el procedimiento de 5 pasos, y el ejemplo
  resuelto completo (sistema 4x−y=5, 2x+5y=−1) con los determinantes principal, de x y de
  y, la solución (x=12/11, y=−7/11) y la comprobación en ambas ecuaciones.
- Se agregó un estilo nuevo en `assets/style.css` para mostrar determinantes con barras
  verticales (clases `.det`, `.det-grid`, `.det-frac`), reutilizable en futuros temas.
- El bloque "Cramer" dentro de `tema-01-sistemas-de-ecuaciones-simultaneas.html` ahora
  enlaza a esa página ("Ver contenido completo →"), igual que el bloque de Gráfico.
- Nota: el PDF original tenía dos pequeñas erratas (decía "método gráfico" en vez de
  "método de Cramer" en el ejemplo, y "y = 3/11" en vez de "y = −7/11"); se corrigieron
  en la página para que coincidan con el procedimiento mostrado.

## 2026-09-11 (ejercicios del subtema Cramer)
- Carmen compartió "Serie 1_Cramer.pdf" con 10 ejercicios de sistemas de ecuaciones para
  resolver por el método de Cramer, más una rúbrica de evaluación con 5 competencias
  específicas del método (organización en determinantes, cálculo del determinante
  principal, aplicación del método, argumentación y verificación).
- Se agregó la sección "Ejercicios — Serie 1" a `matematicas-3/tema-01-cramer.html`, con
  el propósito, las instrucciones, los 10 ejercicios en tarjetas numeradas, y la rúbrica
  completa en una tabla.

## 2026-09-11 (cambio de nombre en el sitio)
- Se reemplazó "Prof. Carmen Pérez" por "DTI. Maria del Carmen Pérez Zarate" en las 19
  páginas del sitio (título de pestaña, menú superior y pie de página de cada página).

## 2026-09-11 (IEMS en vez de Bachillerato)
- Se reemplazó "Bachillerato" por "IEMS" en el pie de página de las 19 páginas del sitio
  y en el eyebrow de la página de inicio ("Matemáticas · IEMS").

## 2026-09-11 (contenido del Tema 2: Inecuaciones)
- Carmen compartió "Clase 4. Inecuaciones.pdf". Se llenó `matematicas-3/tema-02-inecuaciones.html`
  con propósito, aprendizajes esperados y antecedentes de la clase, y se enlazaron sus dos
  subtemas a páginas propias:
  - `tema-02-intervalos-y-desigualdades.html`: qué es una desigualdad, tabla de símbolos
    (<, >, ≤, ≥), Actividad 1 (tabla para llenar: expresión verbal → desigualdad →
    intervalo), clasificación de intervalos (cerrado/abierto/semiabierto), enlace al
    recurso de Khan Academy, y el ejercicio de clase con 15 desigualdades para representar
    como intervalo y gráfica.
  - `tema-02-inecuaciones-lineales.html`: qué es una inecuación, los 3 pasos para
    resolverla, y los dos ejemplos resueltos completos paso a paso, cada uno con su
    gráfica en la recta numérica (círculo relleno o vacío según el signo) y su intervalo.
- Se reutilizaron los estilos existentes (`callout`, `steps`, `example-box`, `blocks`,
  `exercise-grid`, `table-scroll`, `graph-figure`) sin necesidad de agregar CSS nuevo.

## 2026-09-11 (un solo cuadro por ejemplo, Tema 2)
- En `tema-02-inecuaciones-lineales.html`, se unieron los pasos, la gráfica en la recta
  numérica y el intervalo de cada ejemplo en un solo cuadro (antes eran tres cuadros
  separados por ejemplo).

## 2026-09-11 (fracciones sin diagonal)
- Carmen pidió que, de ahora en adelante, las fracciones se escriban apiladas
  (numerador sobre denominador) en vez de con diagonal "/". Se agregó la clase
  reutilizable `.frac` (con `.num`/`.den`, y el modificador `.frac-inline` para texto
  corrido o tarjetas pequeñas) en `assets/style.css`.
- Se corrigieron todas las fracciones existentes en `matematicas-3/tema-01-cramer.html`,
  `matematicas-3/tema-01-grafico.html`, `matematicas-3/tema-02-inecuaciones-lineales.html`
  y `matematicas-3/tema-02-intervalos-y-desigualdades.html`, incluyendo las etiquetas de
  valores dentro de las gráficas SVG de recta numérica.
- Este formato debe usarse en todo el contenido nuevo de aquí en adelante.

## 2026-09-11 (corrección: el sitio se veía vacío en pantallas grandes)
- Carmen reportó que el sitio se veía bien en el celular pero muy vacío en la
  computadora. Se encontró la causa: un estilo en línea
  (`margin-left:0; margin-right:0;`) en el encabezado de cada una de las 21 páginas
  dejaba el contenido pegado a la izquierda en vez de centrarlo, y la mayoría de las
  secciones (textos, cuadros, tablas, cuadrículas) no tenían un ancho máximo, así que
  en monitores anchos se estiraban o dejaban un enorme espacio vacío a la derecha.
- Se corrigió en `assets/style.css`: cada tipo de sección ahora tiene su propio ancho
  máximo centrado (encabezados y cuadrícula de cursos a 1040px, texto/cuadros/tablas a
  760px, párrafos a 68ch), usando `width: min(100% - 3rem, Npx); margin: 0 auto;` — esto
  se ve igual que antes en el celular (mismo margen de 1.5rem) y centrado en pantallas
  grandes.
- También se aseguró que la cuadrícula de cursos de la portada muestre siempre 1, 2 o 3
  columnas según el ancho de pantalla (antes podía dejar una columna vacía a la derecha).
- Se quitó el estilo en línea roto de las 21 páginas (`class="course-header wrap"
  style="margin-left:0; margin-right:0;"` → `class="course-header"`, y lo mismo para
  `.hero` en la portada).

## 2026-09-11 (fórmulas de Cramer como una sola pieza, no cuadros sueltos)
- Carmen notó que en la fórmula del determinante (y en los pasos 2, 3 y 4 del ejemplo
  resuelto) cada pedazo de texto ("Δ =", "= ad − bc", etc.) se veía en su propia
  pastilla con borde, separado del diagrama del determinante, en vez de leerse como una
  sola fórmula.
- Se agregó la clase `.eq-plain` en `assets/style.css` (mismo estilo tipográfico que
  `.eq`, pero sin fondo ni borde) y se usó en esos fragmentos de `tema-01-cramer.html`,
  dejando intactas las ecuaciones que sí van solas en su propia línea (como
  "4x − y = 5"), que conservan su pastilla.

## 2026-09-13 (video recomendado en Cramer)
- Carmen pidió sugerencias de video sobre el método de Cramer para complementar el
  ejemplo resuelto de la clase. Se buscó y se agregó la sección "Video recomendado" en
  `matematicas-3/tema-01-cramer.html`, con un enlace a "Sistemas de ecuaciones lineales
  2x2 | Determinantes - Método de Cramer | Ejemplo 1" (canal julioprofe en YouTube), que
  sigue el mismo procedimiento (Δ, Δx, Δy) que la página.

## 2026-09-13 (color de los cuadros de observación)
- Carmen pidió cambiar el color de los cuadros de observación (los que antes eran verde
  bosque con texto crema, usados para "Objetivo general", "Propósito" y "Observación") a
  un verde más claro. Se agregaron las variables `--callout-bg` (#e4f1d3) y
  `--callout-border` (#c3dba3) en `assets/style.css`, con texto en verde bosque y la
  etiqueta en verde musgo, aplicado automáticamente en todas las páginas del sitio.

## 2026-09-13 (videos recomendados en Método gráfico)
- Carmen pidió videos sobre cómo transformar la ecuación general de la recta a su forma
  normal y graficar usando pendiente y ordenada al origen. Se agregó la sección "Videos
  recomendados" en `matematicas-3/tema-01-grafico.html`, con dos enlaces: "Pasar de la
  ecuación General (Fundamental) a la Ordinaria (pendiente-ordenada)" y "La gráfica de
  una ecuación en la forma pendiente-ordenada al origen" (Khan Academy).

## 2026-09-19 (videos incrustados, se reproducen directo en la página)
- Carmen pidió que los videos de Matemáticas 3 se vean desde que se abre la página, sin
  tener que dar clic para abrir YouTube en otra pestaña. Se agregó el estilo
  `.video-embed` en `assets/style.css` (marco con esquinas redondeadas, proporción 16:9,
  responsivo) y se incrustó el reproductor directo de YouTube en:
  - `matematicas-3/tema-01-grafico.html` (video "Pasar de la ecuación General...").
  - `matematicas-3/tema-01-cramer.html` (video del método de Cramer).
  El enlace a Khan Academy en esas mismas páginas y en
  `matematicas-3/tema-02-intervalos-y-desigualdades.html` se dejó como enlace (Khan
  Academy no permite incrustar sus páginas directamente en otros sitios).

## 2026-09-19 (animación interactiva de pendiente y ordenada al origen)
- Carmen pidió un video que explicara cómo graficar una recta usando la pendiente y la
  ordenada al origen. Como no se puede generar un video real, en su lugar se creó una
  página nueva con una animación interactiva: `matematicas-3/tema-01-pendiente-ordenada.html`.
  Permite mover controles (sube, corre y ordenada b) y ver la ecuación, el punto (0, b),
  el segundo punto y la recta actualizarse en vivo, además de un botón "Reproducir
  animación" que muestra el procedimiento paso a paso y un botón "Otro ejemplo" para
  practicar con valores aleatorios. Se agregaron los estilos correspondientes
  (`.pg-*` y el estado `.steps li.active`) en `assets/style.css`, y se enlazó esta
  página desde los antecedentes de `matematicas-3/tema-01-grafico.html`.

## 2026-09-19 (el enlace a la animación no se veía)
- Carmen avisó que no encontraba cómo llegar a la animación interactiva desde la página
  de Método gráfico (el enlace anterior era texto chico dentro de un paréntesis). Se
  reemplazó por un bloque destacado con un botón claro: "Practicar con la animación
  interactiva →", justo después de los antecedentes.

## 2026-09-19 (ordenada b con fracciones)
- Carmen pidió que la animación de pendiente y ordenada también contemplara valores de
  b con fracciones (ordenada racional), no solo enteros. Se cambió el control de
  "Ordenada b" por dos controles (numerador y denominador), igual que ya existían para
  la pendiente. La ecuación, las coordenadas de los puntos y las fracciones se
  simplifican automáticamente (por ejemplo 4/2 se muestra como 2). El ejemplo inicial
  ahora usa b = −3/2, el mismo valor del ejemplo resuelto en la página de Método
  gráfico.

## 2026-09-19 (un solo control para la ordenada b)
- Carmen avisó que, al mover el control de la ordenada, sólo podía usar valores
  enteros. El motivo era que se había dividido en dos controles (numerador y
  denominador) y cada uno, por separado, sólo se mueve en enteros. Se simplificó a un
  solo control "Ordenada b" que se mueve en cuartos, así que al arrastrarlo ya se
  obtienen enteros, medios y cuartos (por ejemplo −3/2 o 5/4), y el valor se muestra ya
  simplificado debajo del control.

## 2026-09-19 (casillas para escribir los valores)
- Carmen pidió poder escribir directamente los valores de la pendiente y la ordenada,
  en lugar de solo usar deslizadores. Se agregó una casilla de texto junto a cada
  deslizador (sube, corre y ordenada b), sincronizada en ambos sentidos: se puede
  arrastrar el deslizador o escribir el número. En la casilla de b también se puede
  escribir una fracción directamente (por ejemplo "-3/2" o "7/3"), no solo enteros o
  decimales. Si lo que se escribe no es válido, la casilla se marca en rojo y, al salir
  de ella, regresa al último valor válido.

## 2026-09-19 (escala de la cuadrícula según el denominador de b)
- Carmen pidió ver la escala en el plano cartesiano: por ejemplo, si la ordenada es
  3/4, que se vea que cada 4 cuadros equivale a una unidad. Se agregó una cuadrícula
  que se subdivide automáticamente según el denominador de b (ya simplificado): si
  b = 3/4 se dibujan 4 cuadros por unidad, si b = 5/3 se dibujan 3, etc. Debajo de la
  gráfica aparece una nota ("Escala de esta cuadrícula: cada N cuadros = 1 unidad")
  que se actualiza junto con los controles; cuando b es un número entero no se
  muestra ninguna nota y la cuadrícula vuelve a su forma normal.

## 2026-09-27 (contenido Tema 3: Valor absoluto)
- Carmen notó que no se veían cambios en Valor absoluto: la página seguía vacía porque
  su contenido nunca se había subido a GitHub. Compartió el PDF "Clase 5. Valor
  absoluto" y con él se llenó `matematicas-3/tema-03-valor-absoluto.html`.
- La página incluye: objetivo general, definición (con la fórmula por casos), el
  ejercicio en clase (10 ecuaciones), la gráfica de y = |x|, los 5 pasos para resolver
  desigualdades con valor absoluto y los dos ejemplos (|3x − 2| < 4 y |4x + 3| ≥ 2) con
  su gráfica en la escala indicada y la solución como intervalo.
- En cada ejemplo hay un botón "Ver cómo se hizo en el cuaderno" que muestra la foto
  original de la hoja cuadriculada.
- Nueva carpeta `matematicas-3/materiales/` con el PDF de la clase (descargable desde
  la página) y las fotos de los ejemplos.
- Carmen pidió marcar en las gráficas la parte del valor absoluto que da la solución.
  En los dos ejemplos se resalta en rojo el tramo de la "V" que cumple la desigualdad
  (debajo de y = 4 en el ejemplo 1; arriba de y = 2 en el ejemplo 2), igual que en las
  fotos del cuaderno, y se actualizó el texto debajo de cada gráfica.

## 2026-09-27 (videos paso a paso de Inecuaciones)
- Carmen pidió un video que muestre, paso por paso, la solución de los ejemplos de
  Inecuaciones. Se crearon dos videos cortos (unos 45 segundos cada uno, sin audio) con el
  estilo "Compás": aparece la inecuación y luego cada paso con su explicación; en el
  último paso se resalta el signo (se invierte en el ejemplo 1 y no cambia en el 2) y al
  final se dibuja la solución en la recta numérica y se escribe el intervalo.
- Los videos están en `matematicas-3/materiales/` (`tema-02-inecuaciones-ejemplo-1.mp4`
  y `-2.mp4`, con su imagen de portada) y se muestran en
  `tema-02-inecuaciones-lineales.html`, debajo de cada ejemplo.
- A pedido de Carmen, los videos se hicieron más lentos (ahora cada paso dura unos
  8 segundos; cada video dura 1 min 12 s) y se reacomodaron para que **los 6 pasos se
  vean completos en pantalla** al mismo tiempo (antes los primeros pasos se subían y
  desaparecían). Ahora cada paso ocupa una fila: explicación a la izquierda y ecuación a
  la derecha. La portada del video muestra todos los pasos.

## 2026-09-27 (videos paso a paso de Valor absoluto)
- Carmen pidió videos también para los ejemplos de Valor absoluto. Se crearon dos
  videos (55 segundos cada uno, sin audio, estilo "Compás"): del lado izquierdo aparecen
  los 5 pasos del método y del lado derecho se dibuja la gráfica al mismo tiempo: se
  traza la recta con su escala, la parte negativa se "dobla" hacia arriba, se traza la
  horizontal, se resalta en rojo la parte de la "V" que cumple la desigualdad y se marca
  la solución sobre el eje x junto con el intervalo.
- Archivos en `matematicas-3/materiales/` (`tema-03-valor-absoluto-ejemplo-1.mp4` y
  `-2.mp4`, con su portada); se muestran en `tema-03-valor-absoluto.html` debajo de la
  solución de cada ejemplo.

## 2026-09-27 (Inecuaciones: solo videos en los ejemplos)
- A pedido de Carmen, en `tema-02-inecuaciones-lineales.html` se quitó el desarrollo
  escrito de los Ejemplos 1 y 2 (pasos, recta numérica e intervalo). Ahora cada ejemplo
  muestra solo su video paso a paso. Se conservan la explicación inicial, los pasos para
  resolver una inecuación lineal y la observación final.

## 2026-09-27 (música clásica en los videos)
- A pedido de Carmen, los 4 videos (Inecuaciones y Valor absoluto, ejemplos 1 y 2)
  ahora tienen música de fondo: el **Preludio en Do mayor, BWV 846, de J. S. Bach**
  (obra de dominio público), generado como piano suave, a volumen bajo, con entrada y
  salida graduales. Los videos siguen sin voz.

## 2026-09-27 (Tema 4: Funciones — Definición y prueba de la recta vertical)
- Carmen compartió el PDF "Clase 6. Funciones" para el subtema "Definición y prueba de
  la recta vertical". Se creó la página `matematicas-3/tema-04-definicion.html`, enlazada
  desde el bloque de ese subtema en `tema-04-funciones.html`.
- Contenido: objetivo, definición de función y de relación, Actividad 1 (tabla para
  llenar), formas de representación, Actividad 2 (diagramas sagitales a–d), Actividad 3
  (conjuntos de pares A–E), representación geométrica y prueba de la recta vertical,
  Actividad 4 (9 gráficas), representación analítica y =  f(x), clasificación de funciones
  (con las tres que se ven en el curso resaltadas).
- Los diagramas sagitales, las gráficas y la clasificación se redibujaron con el estilo
  del sitio (la imagen original de la clasificación traía marca de agua de otro sitio).
- Correcciones al texto: "y: variable **dependiente**" (el PDF decía independiente) y en
  el conjunto C el primer par se escribió (1, 1) (el PDF decía (1.1)).
- El PDF se agregó a `matematicas-3/materiales/clase-06-funciones.pdf` y se puede
  descargar desde la página del subtema y desde "Materiales" del Tema 4.

## 2026-09-27 (Tema 1: ejercicios y rúbrica del método gráfico pasan a Tareas)
- A pedido de Carmen, los "Ejercicios — Serie 1" y la "Rúbrica" del método gráfico se
  movieron de `tema-01-grafico.html` a una nueva página de tareas:
  `matematicas-3/tema-01-tarea.html` ("Tarea: método gráfico"), sin cambiar su contenido.
- El bloque "Tarea" de `tema-01-sistemas-de-ecuaciones-simultaneas.html` ahora enlaza a
  esa página, y al final de la página del método gráfico queda un aviso con el enlace.
- También se movieron los "Ejercicios — Serie 1" y la "Rúbrica" del método de Cramer
  (`tema-01-cramer.html`) a la misma página de tareas, que ahora se llama "Tareas:
  sistemas de ecuaciones simultáneas" y tiene dos partes: método gráfico y método de
  Cramer. Los avisos de cada método enlazan directo a su parte.
- A pedido de Carmen, las dos rúbricas de la página de tareas del Tema 1 ahora son
  **desplegables**: aparecen cerradas con un botón "+ Ver rúbrica del método …" y se
  abren al tocarlo (el botón cambia a "−" para cerrarla). Estilo `details.rubric` en
  `assets/style.css`, reutilizable en otras páginas.
- A pedido de Carmen, los títulos "Método gráfico — Ejercicios, Serie 1" y "Método de
  Cramer — Ejercicios, Serie 1" de la página de tareas se hicieron más grandes (títulos
  en letra Outfit, verde bosque, con una línea verde-lima debajo). Estilo `.task-title`
  en `assets/style.css`.
- A pedido de Carmen, "Serie 1" ahora aparece **después del propósito**: los títulos
  grandes quedan como "Método gráfico — Ejercicios" y "Método de Cramer — Ejercicios";
  debajo va el Propósito, luego el subtítulo "Serie 1" y después las instrucciones y los
  ejercicios. Estilo `.task-subtitle` en `assets/style.css`.
- A pedido de Carmen, el **Propósito** de cada método (gráfico y Cramer) en la página de
  tareas ahora va dentro de un cuadro verde (el mismo estilo `callout` que se usa para
  "Objetivo" y "Observación" en otras páginas).
- Respuestas de la Serie 1 del método gráfico: a pedido de Carmen, cada ejercicio tiene
  un botón desplegable **"Ver respuesta"** con el resultado (solución única con x y y,
  infinitas soluciones o sin solución), las dos rectas en forma y = mx + b y una gráfica
  pequeña con el punto de intersección. Arriba de los ejercicios se agregó la indicación
  "Resuélvelo primero en tu cuaderno y después revisa". La idea es que la Serie 1 sea de
  práctica (con respuestas) y la Serie 2 de evaluación (sin respuestas; pendiente de que
  Carmen revise la propuesta).
- Se publicó la **Serie 2 del método gráfico** (evaluación, sin respuestas en la página),
  debajo de la Serie 1 y antes de la rúbrica: 10 sistemas con los tres casos (8 con
  solución única, 1 sin solución, 1 con infinitas soluciones), respuestas distintas entre
  sí y dos ejercicios que requieren escala. Las respuestas se le dieron a Carmen en el
  chat; no se guardan en el repositorio porque es público.
- **Cramer, igual que el método gráfico:** cada ejercicio de la Serie 1 de Cramer tiene
  ahora un botón "Ver respuesta" con los determinantes (Δ, Δx, Δy) y el resultado; en los
  casos con Δ = 0 se explica si hay infinitas soluciones (misma recta) o ninguna (rectas
  paralelas). Se publicó también la **Serie 2 de Cramer** (evaluación, sin respuestas):
  10 sistemas con 8 de solución única (algunas con fracciones), 1 sin solución y 1 con
  infinitas soluciones, todas las respuestas distintas. Las respuestas de la Serie 2 se
  le dieron a Carmen en el chat; no se guardan en el repositorio porque es público.
- A pedido de Carmen, en las respuestas de la Serie 1 de Cramer ahora se justifica cada
  valor con la fórmula: x = Δx/Δ = (valores) = resultado, y lo mismo para y (con la
  fracción simplificada cuando aplica, por ejemplo −6/4 = −3/2).
- A pedido de Carmen, en Cramer, cuando Δ = 0 (ejercicios 2, 3 y 6 de la Serie 1) la
  respuesta ahora dice solo: "Δ = 0 — Conclusión: el sistema tiene un infinito de
  soluciones o no tiene solución", igual que la Observación de la página de Cramer (ya no
  se especifica cuál de los dos casos es).
- Carmen pidió regresar a la versión anterior: en Cramer, cuando Δ = 0, la respuesta
  vuelve a decir "Δ = 0: no se puede aplicar Cramer" y a especificar el caso (infinitas
  soluciones porque es la misma recta, o sin solución porque son rectas paralelas).

## 2026-09-27 (Tema 2: respuestas de la Actividad 1 de Intervalos y desigualdades)
- A pedido de Carmen, la tabla de la Actividad 1 ("Comparando expresiones") en
  `tema-02-intervalos-y-desigualdades.html` ya tiene las respuestas: h > 1.60 → (1.60, ∞);
  0 ≤ v ≤ 80 → [0, 80]; 8:00 ≤ t ≤ 8:15 → [8:00, 8:15]; c > 500 → (500, ∞). Debajo de la
  tabla se indica qué representa cada variable (h, v, t, c).
- A pedido de Carmen, las respuestas de esa tabla ahora están escondidas: la tabla de la
  Actividad 1 vuelve a mostrarse vacía y debajo hay un botón desplegable "Ver respuestas"
  que abre la misma tabla ya contestada, con la nota de las variables.
- Actividad 2 (representar como intervalo las expresiones de la Actividad 1): a pedido de
  Carmen, se agregó un botón desplegable "Ver respuestas" con cada expresión, su intervalo
  y su representación en la recta numérica (círculo relleno = extremo incluido, círculo
  vacío = extremo no incluido).
- A pedido de Carmen, el "Ejercicio de clase" de esa página ahora se llama **Actividad 3**
  y, como las otras actividades, tiene un botón desplegable "Ver respuestas" con las 15
  desigualdades: su intervalo y su recta numérica (no a escala), más el recordatorio de
  cuándo va corchete o paréntesis.
- A pedido de Carmen, en `tema-02-intervalos-y-desigualdades.html` se reemplazó el enlace
  a Khan Academy por un video de YouTube incrustado: "Ejercicios con INTERVALOS — Expresar
  como Desigualdad, Intervalo y Representación en Recta Numérica"
  (https://www.youtube.com/watch?v=PmWyGkQ1gtg). Pendiente: que Carmen confirme que el
  video le parece adecuado (desde aquí no se pudo reproducir).
- A pedido de Carmen, las respuestas de la Actividad 3 ahora están **dentro de cada cuadro
  de ejercicio** (botón "Ver respuesta" en cada uno, con el intervalo y su recta numérica),
  en lugar de un solo desplegable al final. El recordatorio de corchetes/paréntesis quedó
  debajo de los ejercicios.
- Carmen eligió otro video para Intervalos y desigualdades: ahora se muestra
  "Representación gráfica de intervalos | Ejemplo 1" (https://www.youtube.com/watch?v=tyt6T1Ukq3w)
  en lugar del de "Ejercicios con INTERVALOS".

## 2026-10-02 (Tema 5: subtema f(x) = x²)
- Carmen no tenía material para este subtema y pidió una propuesta. Se creó
  `matematicas-3/tema-05-x-cuadrada.html` con: objetivo, situación inicial (área de un
  cuadrado), definición, aviso sobre los signos ((−3)² = 9), Actividad 1 (tabla de valores
  de −3 a 3 con "Ver respuestas"), gráfica de la parábola con su eje de simetría,
  características (vértice, abertura, eje de simetría, dominio, rango, crece/decrece),
  Actividad 2 (evaluar la función), Actividad 3 (¿el punto está en la parábola?) y
  Actividad 4 (¿qué x da ese resultado?), cada ejercicio con su botón "Ver respuesta".
- El bloque "f(x) = x²" de `tema-05-funciones-cuadraticas.html` ahora enlaza a esta página.
- Pendiente: que Carmen revise la propuesta y diga qué quiere cambiar.

## 2026-10-02 (Tema 5: subtema f(x) = ax²)
- Carmen pidió seguir con f(x) = ax² (sin material propio; se hizo una propuesta). Se creó
  `matematicas-3/tema-05-ax-cuadrada.html` con: objetivo, recordatorio de x², qué es el
  coeficiente a (y por qué a ≠ 0), Actividad 1 (tabla comparativa de x², 2x², ½x² y −x² con
  "Ver respuestas"), dos gráficas comparativas (a > 0 y a < 0), qué hace el signo y el tamaño
  de a, lo que no cambia (vértice, eje, dominio, rango), Actividad 2 (describir la parábola
  sin graficar), Actividad 3 (evaluar) y Actividad 4 (encontrar a a partir de un punto),
  cada ejercicio con "Ver respuesta".
- El bloque "f(x) = ax²" de `tema-05-funciones-cuadraticas.html` ahora enlaza a esta página.
- Carmen aprobó la propuesta: se publicó en el sitio y se le entregó también en Word
  (con las respuestas en la última hoja).

## 2026-10-02 (Tema 5: x² y ax² reescritos con la Clase 8 de Carmen)
- Carmen compartió "Clase 8. Funciones cuadráticas" (PDF) y pidió reescribir con esa
  información las páginas del sitio. El PDF se guardó en
  `matematicas-3/materiales/clase-08-funciones-cuadraticas.pdf` y se enlaza desde las dos
  páginas y desde "Materiales" del Tema 5.
- `tema-05-x-cuadrada.html`: se quitó "Para empezar" (terreno cuadrado) y se agregaron,
  con el texto de Carmen, la definición general f(x) = ax² + bx + c (a, b, c reales, a ≠ 0),
  los "Elementos principales" (gráfica, mínimo/máximo, vértice, eje de simetría, cortes con
  los ejes) y "Pero empecemos de a poco…". Las actividades se quedaron igual.
- `tema-05-ax-cuadrada.html`: objetivo de Carmen (efecto de a, mínimo, máximo y raíces);
  "¿Qué hace el número a?" con su redacción (|a|, “gorda”); "Lo que NO cambia" sólo con
  vértice y eje de simetría; nueva sección "Raíces" (repetidas, reales y diferentes,
  imaginarias). En el recuadro final se agregó que f(x) = ax² tiene raíz repetida x = 0.
- La antigua Actividad 2 se reemplazó por los **Ejercicios de Carmen** ("Para cada función
  grafica": 3x², −½x², 2/10 x², −4x², 5/2 x², −x²), cada uno con "Ver respuesta" (gráfica,
  abertura, mínimo/máximo, vértice, eje y raíz). Las actividades de evaluar y de encontrar a
  pasan a ser Actividad 2 y Actividad 3.

## 2026-10-02 (escalas en las gráficas de los Ejercicios de ax²)
- A pedido de Carmen, las gráficas de las respuestas de los Ejercicios de
  `tema-05-ax-cuadrada.html` ahora tienen escala completa: todos los números en el eje x
  (−4 a 4) y en el eje y (−1 a 9, o −9 a 1), con los nombres de los ejes x, y; también son
  un poco más grandes.
- Se corrigió el texto de los puntos: decía "f(1) = 3 · f(2) = 12" (parecía una
  multiplicación); ahora dice "f(1) = 3; f(2) = 12".

## 2026-10-04 (video: f(x) = ax² variando a)
- A pedido de Carmen se hizo un video animado (51 s, sin audio) de cómo cambia la parábola
  f(x) = ax² cuando varía a: de 1 a 4 (más cerrada), a 0.2 (más abierta), se detiene en
  a = 0 (recta, "ya no es cuadrática, por eso a ≠ 0"), y luego valores negativos hasta −4
  (abre hacia abajo, máximo). Siempre muestra y = x² punteada como referencia, un
  deslizador con el valor de a, y al final un resumen.
- Archivos: `matematicas-3/materiales/tema-05-ax-cuadrada-variando-a.mp4` y su portada
  `tema-05-ax-cuadrada-variando-a-portada.jpg`.
- Se insertó en `tema-05-ax-cuadrada.html`, antes de "¿Qué hace el número a?".

## 2026-10-04 (video: f(x) = ax² + b)
- Se hizo un segundo video (60 s, sin audio), con el mismo estilo que el de ax².
  Primero se ve el efecto de **a** con b = 2 fijo (de 1 a 3, a 0.3, se detiene en a = 0
  con el aviso "ya no es cuadrática", luego hasta −3). Después, el efecto de **b** con
  a = 1 (sube a 4, baja a −4, regresa a 0). Siempre se marcan el vértice V(0, b) y las
  raíces (repetida, reales y diferentes o imaginarias). Termina con un resumen. El orden
  (primero a, luego b) lo eligió Carmen.
- Archivos: `matematicas-3/materiales/tema-05-ax-cuadrada-mas-b.mp4` y su portada
  `tema-05-ax-cuadrada-mas-b-portada.jpg`. Carmen todavía no tiene el material del subtema, así que
  se creó `matematicas-3/tema-05-ax-cuadrada-mas-b.html` sólo con el video y un aviso de
  "Próximamente", y el bloque "f(x) = ax² + b" de la página del Tema 5 ya enlaza a ella.

## 2026-10-08 (Serie 2 de binomios conjugados, en Word)
- A pedido de Carmen se hizo la **Serie 2 de binomios conjugados** en Word, con 18 ejercicios
  de menor a mayor dificultad: coeficientes enteros, dos variables, exponentes, signo negativo
  al inicio, fracciones (½, ⅓), decimales y exponentes literales (xᵐ, yⁿ). Incluye recuadro
  "Recuerda" con (a + b)(a − b) = a² − b², espacio para Nombre/Grupo/Fecha y una segunda
  hoja con las respuestas.
- Archivo: `matematicas-3/materiales/tema-06-serie-2-binomios-conjugados.docx` (todavía no
  está enlazado desde la página del Tema 6).

## 2026-10-10 (Serie 2 de binomios conjugados en la página del Tema 6)
- En `tema-06-productos-notables-y-factorizacion.html`, el bloque **Tarea** ahora tiene el
  enlace "Descargar Serie 2. Binomios conjugados (Word)". El archivo incluye la hoja de
  respuestas en la segunda página.

## 2026-10-10 (Serie 3 de binomios conjugados, en Word)
- Se hizo la **Serie 3 de binomios conjugados** en Word, con la misma estructura que la
  Serie 2 (encabezado, Nombre/Grupo/Fecha, recuadro "Recuerda", 18 ejercicios de menor a
  mayor dificultad y hoja de respuestas), pero con ejercicios nuevos.
- Archivo: `matematicas-3/materiales/tema-06-serie-3-binomios-conjugados.docx` (todavía no
  está enlazado desde la página del Tema 6).

## 2026-10-10 (subtema Función constante + Serie 1 en Word)
- Nueva página `matematicas-3/tema-04-constante.html`, enlazada desde el bloque "Constante"
  de `tema-04-funciones.html`. Sigue el plan de clase que se platicó con Carmen: objetivo,
  ejemplo del estacionamiento ($30 sin importar las horas), definición f(x) = c, aviso de que
  "no aparece la x", Actividad 1 (tabla de f(x) = 3), gráfica de f(x) = 3 y de f(x) = 3, 0,
  −2 juntas, comparación con la prueba de la recta vertical (y = 3 sí es función, x = 3 no),
  cuadro de características (dominio, rango {c}, cortes con los ejes) y Actividades 2 a 5
  (evaluar, ¿es constante?, encontrar la función por un punto y una situación de la vida
  real), todas con "Ver respuesta".
- **Serie 1 · Función constante** en Word (18 ejercicios: Parte A evaluar, Parte B dominio,
  rango, eje y y raíces, Parte C función que pasa por un punto) con hoja de respuestas:
  `matematicas-3/materiales/tema-04-serie-1-funcion-constante.docx`. Está enlazada al final
  de la página del subtema.

## 2026-10-10 (video: cómo se mueven los puntos de x² con el parámetro a)
- A pedido de Carmen se hizo un tercer video (61 s, sin audio). Primero se grafica
  f(x) = x² en **azul** con sus puntos principales V(0, 0), (±1, 1) y (±2, 4). Después x²
  queda punteada como referencia y se ve cómo cada punto (x, y) se mueve a (x, a·y), con
  flechas y una tabla x | x² | ax² que se actualiza. Se detiene en a = 2 (delgada), ½
  (gorda), 0 (ya no es cuadrática), −1 (abre hacia abajo), −2 y −½, y regresa a 1. Termina
  con un resumen (signo de a, |a| mayor o menor que 1, el vértice no se mueve).
- Archivos: `matematicas-3/materiales/tema-05-ax-cuadrada-puntos.mp4` y su portada
  `tema-05-ax-cuadrada-puntos-portada.jpg`. Se insertó en `tema-05-ax-cuadrada.html`, justo
  debajo del video "variando el número a".

## 2026-10-10 (gráfica interactiva: elige el valor de a)
- A pedido de Carmen, en `tema-05-ax-cuadrada.html` (debajo de los videos) se agregó la
  sección **"Pruébalo tú · Elige el valor de a"**. Se escribe a como **fracción común**
  (1/2, −3/4), entero o decimal (0.25 se convierte en ¼) y se oprime "Graficar"; también hay
  botones rápidos (2, ½, ¼, 3/2, −1, −⅓, −5/2, 0).
- La parábola x² queda azul punteada de referencia y los puntos (±1, 1), (±2, 4) se mueven
  con una animación a (x, a·y). Las coordenadas, la ecuación f(x) = ax², el mensaje
  (abre arriba/abajo, más delgada/gorda, a = 0 ya no es cuadrática) y la tabla
  x | x² | ax² se muestran con fracciones comunes. Avisa si se escribe algo inválido o un
  denominador 0; se limita a −10 ≤ a ≤ 10.

## 2026-10-10 (gráfica interactiva: puntos (±3, 9))
- A pedido de Carmen, la gráfica interactiva de `tema-05-ax-cuadrada.html` ahora también
  muestra los puntos (±3, 9) de x² y su movimiento a (±3, 9a); la tabla tiene esas filas.
- Las etiquetas de los puntos ahora buscan solas un lugar libre (a un lado, arriba o abajo)
  para no encimarse cuando los puntos quedan muy juntos (por ejemplo a = 1/3 o a = 0).

## 2026-10-10 (video de los puntos de x²: explicación y puntos (±3, 9))
- A pedido de Carmen se rehízo `matematicas-3/materiales/tema-05-ax-cuadrada-puntos.mp4`
  (ahora 78 s) y su portada:
  - Ahora también muestra los puntos (±3, 9) en la gráfica y en la tabla.
  - Nueva escena **"¿Qué observamos en la tabla?"** antes del resumen: la x no cambia, sólo
    cambia la y; la nueva y es a · 0, a · 1, a · 4, a · 9 (abre hacia arriba, ej. a = 2:
    0, 2, 8, 18) y, si a < 0, los valores son negativos: |a| · 0, |a| · (−1), |a| · (−4),
    |a| · (−9) (ej. a = −2: 0, −2, −8, −18). Se escribió con |a| para que no se confunda
    con multiplicar un número negativo por −1, −4, −9.
- Se actualizó la descripción del video en `tema-05-ax-cuadrada.html`.

## 2026-10-10 (la tabla muestra la multiplicación a · x²)
- A pedido de Carmen, para justificar de dónde salen los valores de y: en la tabla de la
  gráfica interactiva de `tema-05-ax-cuadrada.html` la columna ahora dice "y = a · x²" y
  muestra la multiplicación completa con fracciones, por ejemplo (−¾) · 9 = −27/4.
- Lo mismo en el video `tema-05-ax-cuadrada-puntos.mp4`: la tabla del panel ahora tiene la
  columna "a · x² = ax²" y cada renglón muestra la multiplicación, por ejemplo 2 · 9 = 18 o
  (−1) · 4 = −4. Se actualizó la portada.

## 2026-10-10 (página aparte con sólo la gráfica interactiva de ax²)
- Carmen quiere compartir por correo la gráfica interactiva sin compartir todavía la página
  del tema. Se creó `matematicas-3/prueba-ax-cuadrada.html`: sólo título, instrucciones y la
  gráfica interactiva (copia de la de `tema-05-ax-cuadrada.html`). No tiene menú ni enlaces
  al resto del sitio, ninguna página la enlaza y tiene `noindex` para que no aparezca en
  buscadores. Enlace para compartir:
  https://mcpz-math.github.io/matematicas-3/prueba-ax-cuadrada.html
- Ojo: si se cambia la gráfica interactiva, hay que cambiarla en los dos archivos.

## 2026-10-10 (video: cómo se resuelve un binomio conjugado)
- A pedido de Carmen se hizo un video (1 min 41 s, sin audio, estilo "Compás"): qué es un
  binomio conjugado (mismos términos, sólo cambia el signo; primer término en azul y segundo
  en naranja); de dónde sale la regla, multiplicando (x + 5)(x − 5) término por término y
  cancelando −5x + 5x; la regla (a + b)(a − b) = a² − b², "el cuadrado del primero menos el
  cuadrado del segundo"; Ejemplo 1 (3x + 4)(3x − 4) = 9x² − 16 en 4 pasos; Ejemplo 2
  (2m² − 7n)(2m² + 7n) = 4m⁴ − 49n² (no importa el orden de los signos); "¡Cuidado!"
  ((3x)² = 9x², no 3x²; el resultado siempre es una resta); "Ahora tú" (5y + 2)(5y − 2), con
  cuenta regresiva para pausar y luego la respuesta 25y² − 4; y un resumen en 4 pasos.
- Archivos: `matematicas-3/materiales/tema-06-binomios-conjugados.mp4` y su portada
  `tema-06-binomios-conjugados-portada.jpg`.
- En `tema-06-productos-notables-y-factorizacion.html` el bloque "Binomios conjugados y DCP"
  ya no dice "Próximamente": tiene una frase y un enlace "Ver video ↓" a la nueva sección
  **"Video: binomios conjugados"** (debajo de los subtemas), donde está el video.
- Enlace directo para compartir por correo:
  https://mcpz-math.github.io/matematicas-3/materiales/tema-06-binomios-conjugados.mp4

## 2026-10-10 (video de binomios conjugados sin "¿De dónde sale la regla?")
- A pedido de Carmen se quitó del video `tema-06-binomios-conjugados.mp4` la escena
  "¿De dónde sale la regla?" (la multiplicación término por término de (x + 5)(x − 5)).
  Ahora dura 1 min 23 s. Se quitó la frase "Ya no hace falta multiplicar término por
  término" y en "¡Cuidado!" la nota final ahora dice "El resultado sólo tiene dos términos:
  el cuadrado del primero y el cuadrado del segundo". Se actualizó la descripción del video
  en la página del Tema 6.

## 2026-10-10 (video de binomios conjugados: observación "elevar al cuadrado")
- A pedido de Carmen, en la escena "La regla" del video `tema-06-binomios-conjugados.mp4`
  se agregó un recuadro: **"Observación: elevar al cuadrado significa multiplicar por el
  mismo"**, con a² = a · a, b² = b · b y el ejemplo (3x)² = 3x · 3x = 9x². Ahora dura
  1 min 28 s. Se actualizó la portada.

## 2026-10-10 (canal de YouTube — en proceso)
- Carmen quiere un canal de YouTube para sus videos. Decidió **no borrar** su canal viejo
  (Google pedía un código de verificación con la tablet) y creó un **canal nuevo** con la
  misma cuenta: "Profesora Carmen Pèrez" (@ProfesoraCarmenPèrez).
- Se diseñaron la foto de perfil y el banner con el estilo "Compás", guardados en
  `materiales-youtube/foto-perfil.png` (800×800) y `materiales-youtube/banner.png`
  (2560×1440).
- **Pendiente para la próxima sesión:**
  1. Corregir el nombre a "Profesora Carmen **Pérez**" (é, no è) y el identificador a
     @ProfesoraCarmenPerez (sin acento), en studio.youtube.com → Personalización → Perfil →
     "Publicar". Carmen intentó y "siguió igual"; revisar con una captura de esa pantalla.
  2. Subir la foto de perfil y el banner.
  3. Escribir la descripción del canal.
  4. Subir los videos como "No listado" con título y descripción.

## 2026-10-11 (video: raíces reales o imaginarias de f(x) = ax² + b)
- A pedido de Carmen se hizo un video (2 min 30 s, estilo "Compás") que enseña a
  decidir con la gráfica si f(x) = ax² + b tiene raíces **reales y diferentes** o
  **imaginarias**. Escenas: qué es una raíz (donde la parábola corta al eje x); las dos
  preguntas clave (¿hacia dónde abre? → signo de a; ¿dónde está el vértice V(0, b)? →
  signo de b); cuatro ejemplos paso a paso con comprobación algebraica (x² − 9 → ±3;
  x² + 4 → ±2i; −2x² + 8 → ±2; −3x² − 3 → ±i); caso especial b = 0 (2x², raíz doble
  x = 0); y un resumen con la regla rápida: signos contrarios → reales y diferentes,
  mismo signo → imaginarias.
- Archivos: `matematicas-3/materiales/tema-05-raices-ax-cuadrada-mas-b.mp4` y su portada
  `tema-05-raices-ax-cuadrada-mas-b-portada.jpg`. Se puso en
  `matematicas-3/tema-05-ax-cuadrada-mas-b.html`, debajo del video "variando a y b".
- Cambios pedidos por Carmen: (1) se le puso **música de fondo** como a los otros videos
  (Preludio en Do mayor, BWV 846, de Bach, piano suave a volumen bajo, sin voz); (2) los
  ejemplos con raíces **reales y diferentes** ahora se resuelven como **diferencia de
  cuadrados**: x² − 9 = x² − 3² = (x + 3)(x − 3) = 0 → x = −3, x = 3; y −2x² + 8 = 0 →
  ÷(−2): x² − 4 = (x + 2)(x − 2) = 0 → x = −2, x = 2. En el resumen, la regla dice
  "signos contrarios → reales y diferentes (diferencia de cuadrados)".

## 2026-10-11 (se quita el video "variando a y b")
- A pedido de Carmen se quitó de `matematicas-3/tema-05-ax-cuadrada-mas-b.html` el video
  "Video: variando a y b". En la página sólo queda el video de raíces reales o imaginarias.
  El archivo `materiales/tema-05-ax-cuadrada-mas-b.mp4` se conserva en el repositorio (por
  si alguien tiene la liga directa), pero ya no se muestra en ninguna página.

## 2026-10-11 (aplicación "Prueba tú: f(x) = ax² + b")
- A pedido de Carmen, en lugar del video "variando a y b" se puso en
  `matematicas-3/tema-05-ax-cuadrada-mas-b.html` una versión de la gráfica interactiva de ax²
  **con el parámetro b**. El alumno escribe a y b (enteros, decimales o fracciones) o usa los
  botones rápidos; la parábola se anima desde la anterior. Muestra x² punteada de referencia,
  los puntos de x = −3 a 3 con sus coordenadas, el vértice V(0, b) y las raíces como rombos
  sobre el eje x. Debajo explica hacia dónde abre, si es más delgada o más abierta, dónde está
  el vértice y qué tipo de raíces tiene: reales y diferentes (resueltas como **diferencia de
  cuadrados** cuando salen exactas; si no, x = ±√… aproximado), imaginarias o raíz repetida.
  También trae la tabla x | x² | a · x² + b.
- La aplicación de ax² (`tema-05-ax-cuadrada.html` y `prueba-ax-cuadrada.html`) no se cambió.
- Se creó la página aparte `matematicas-3/prueba-ax-cuadrada-mas-b.html` (sólo la gráfica
  interactiva de ax² + b, para compartir con los alumnos por liga directa):
  https://mcpz-math.github.io/matematicas-3/prueba-ax-cuadrada-mas-b.html
- En celulares angostos, los cuadros de a y b y el botón "Graficar" ahora se acomodan en
  dos renglones para que no se corten.

## 2026-10-11 (ejercicios de binomios conjugados con revisión automática)
- A pedido de Carmen se agregó en `matematicas-3/tema-06-productos-notables-y-factorizacion.html`
  la sección **"Ejercicios: binomios conjugados"** (debajo del video), con 16 ejercicios de
  menor a mayor dificultad: enteros, coeficientes, dos variables, exponentes, (6 − y)(6 + y),
  (−x + 8)(−x − 8), fracciones, decimales y x²y. El bloque "Binomios conjugados y DCP" tiene
  el enlace "Practicar ejercicios ↓".
- El alumno escribe su respuesta (con ^ o con los botones ², ³, ⁴, ⁶, −; fracciones con /) y
  oprime "Comprobar". La página acepta cualquier forma equivalente (por ejemplo −25 + x²,
  0.25 o 1/4) y le dice si es correcta. Si no lo es, le da una pista según el error: signo
  más en lugar de menos, orden invertido, dejar paréntesis sin desarrollar, tres términos,
  letras que no van, o no elevar al cuadrado el coeficiente; y un botón "Ver la respuesta"
  con (a)² − (b)². Abajo lleva la cuenta "Llevas X de 16 correctas".
- Estilos nuevos `.practice-*` en `assets/style.css`.

## 2026-10-11 (nombre de Carmen en todos los videos)
- A pedido de Carmen, los 9 videos de `matematicas-3/materiales/` (y sus portadas) ahora
  muestran durante todo el video una etiqueta verde oscuro abajo a la derecha con su nombre:
  **"DTI. Maria del Carmen Pérez Zarate"** (el nombre lo eligió ella). En los videos de
  Inecuaciones y Valor absoluto la etiqueta tapa el pie de página chiquito que ya tenían.
  La música y la duración de los videos no cambiaron.
- Para videos nuevos: agregar la misma etiqueta.
- En la pantalla de inicio del video de raíces (`tema-05-raices-ax-cuadrada-mas-b.mp4`) se
  cambió "Profesora Carmen Pérez" por "DTI. Maria del Carmen Pérez Zarate", a pedido de Carmen.

## 2026-10-11 (ejercicios de binomios conjugados: banco de 100 y "volver a intentar")
- A pedido de Carmen, los ejercicios de binomios conjugados del Tema 6 ahora salen de un
  **banco de 100 ejercicios** (de menor a mayor dificultad: x ± n, kx ± n, dos variables,
  exponentes, productos de letras, orden invertido como (6 − y)(6 + y), primer término
  negativo como (−m − 3)(−m + 3), fracciones y decimales). Cada vez se muestran **10 al azar**,
  ordenados de más fácil a más difícil, y el botón **"Otros 10 ejercicios (volver a
  intentar)"** reparte 10 nuevos.
- Cuando la respuesta es incorrecta, además de la pista ahora se muestra directamente
  **la respuesta correcta**, por ejemplo: (5x)² − (3)² = 25x² − 9.
- Se agregó el botón ⁸ (para respuestas como 16x⁸ − 36).
- Se probó que los 100 ejercicios aceptan su respuesta correcta.

## 2026-10-11 (subtema "Binomios conjugados y DCP" con página propia)
- A pedido de Carmen, todo lo de binomios conjugados se pasó de
  `tema-06-productos-notables-y-factorizacion.html` a su propia página
  `matematicas-3/tema-06-binomios-conjugados.html`: el video, los ejercicios con revisión
  automática (banco de 100) y la tarea (Serie 2, en Word).
- En la página del Tema 6, el bloque "Binomios conjugados y DCP" ahora tiene el enlace
  "Ver subtema →", y el bloque "Tarea" indica que la Serie 2 está en el subtema.
- A pedido de Carmen se quitó el bloque "Tarea" de la página del Tema 6 (la sección ahora se
  llama sólo "Materiales"). La Serie 2 sigue disponible en la página del subtema
  `tema-06-binomios-conjugados.html`.
- También se quitó, por el momento, la sección "Materiales" de la página del Tema 6. Ahora
  sólo muestra los subtemas.

## 2026-10-11 (DCP: ejercicios y descripción del subtema)
- En `matematicas-3/tema-06-binomios-conjugados.html` se agregó la sección **"Ejercicios:
  diferencia de cuadrados perfectos (DCP)"** (debajo de los de binomios conjugados), igual que
  la de binomios: banco de 100 ejercicios, 10 al azar ordenados de fácil a difícil, botón
  "Otros 10 ejercicios (volver a intentar)" y la respuesta correcta al fallar. Aquí el alumno
  **factoriza**: por ejemplo 9x² − 16 = (3x + 4)(3x − 4). Acepta los binomios en cualquier orden.
  Pistas: si vuelve a escribir la diferencia sin factorizar, si los dos binomios llevan el
  mismo signo, si usa letras que no van. La respuesta correcta se muestra como
  √9x² = 3x y √16 = 4 → (3x + 4)(3x − 4). Botones ( ) ² ³ ⁴ −.
- Al inicio de la página se agregó la sección **"¿Qué vamos a estudiar?"** con el texto que
  escribió Carmen: qué es un binomio conjugado, ejemplos, por qué su producto es una diferencia
  de cuadrados, la regla práctica y el proceso inverso (factorización).
- La parte que lee y compara las respuestas de los alumnos se pasó a un archivo compartido,
  `assets/practica-algebra.js`, que usan las dos secciones de ejercicios.
- Se probó que los 100 ejercicios de cada banco aceptan su respuesta correcta.
- A pedido de Carmen se quitó la sección "Tarea" (Serie 2) de la página de binomios conjugados.
  El archivo `materiales/tema-06-serie-2-binomios-conjugados.docx` sigue guardado, pero ya no
  está enlazado en ninguna página.

## 2026-10-18 (f(x) = ax² + b: a y b de −50 a 50)
- A pedido de Carmen, en la gráfica de `matematicas-3/tema-05-ax-cuadrada-mas-b.html` (y en la
  página aparte `prueba-ax-cuadrada-mas-b.html`) ahora **a** y **b** aceptan valores de **−50 a 50**
  (antes a sólo llegaba a ±10 y b a ±9).
- El eje y cambia de escala solo (cada cuadrito vale 1, 2, 5, 10 o 20 unidades) para que siempre
  se vean el vértice y los puntos en x = ±1. Debajo de la gráfica se indica cuánto vale cada cuadrito.
- Las instrucciones ahora dicen que los valores van entre −50 y 50.

## 2026-10-18 (f(x) = ax² + b: explicación más clara de cómo se mueve cada punto)
- A pedido de Carmen, en `matematicas-3/tema-05-ax-cuadrada-mas-b.html` (y en
  `prueba-ax-cuadrada-mas-b.html`) se cambió la frase "Cada punto (x, y) de x² se mueve a (x, a·y + b)"
  por una explicación en pasos: la **x no cambia** y sólo cambia la **y**: (1) se multiplica por a,
  (2) al resultado se le suma b.
- El ejemplo con el punto (2, 4) ahora muestra cada paso por separado con los valores de a y b que
  eligió el alumno (por ejemplo, con a = −1 y b = −2: 4 · (−1) = −4, luego −4 − 2 = −6 → (2, −6)).

## 2026-10-18 (Etiquetas con fórmulas ya no salen en MAYÚSCULAS)
- A pedido de Carmen: el estilo pone en mayúsculas las etiquetas pequeñas (títulos de sección,
  recuadros, campos), y eso convertía `f(x) = ax² + b` en `F(X) = AX² + B`.
- Se agregó la clase `no-caps` en `assets/style.css`. Las etiquetas que tienen fórmulas o letras
  matemáticas (a, b, x, f(x)) se muestran tal cual, con minúsculas.
- Se aplicó en Matemáticas 3: `tema-04-constante`, `tema-05-x-cuadrada`, `tema-05-ax-cuadrada`,
  `tema-05-ax-cuadrada-mas-b` y las páginas `prueba-ax-cuadrada` y `prueba-ax-cuadrada-mas-b`.
- Regla para páginas nuevas: si una etiqueta lleva letras matemáticas, agregarle `no-caps`.

## 2026-10-18 (f(x) = ax² + b: explicación del número b)
- A pedido de Carmen, en `matematicas-3/tema-05-ax-cuadrada-mas-b.html` se agregó, antes del video,
  la sección "¿Qué hace el número b?": si **b > 0** la gráfica **sube**, si **b < 0** la gráfica
  **baja**, y si b = 0 se queda igual. Ejemplos: x² + 3 (sube 3, V(0, 3)) y x² − 2 (baja 2, V(0, −2)).
- También se aclara que b no cambia la forma ni hacia dónde abre, y que el vértice es V(0, b).

## 2026-10-18 (f(x) = ax² + b: ejercicios con revisión automática)
- A pedido de Carmen, al final de `matematicas-3/tema-05-ax-cuadrada-mas-b.html` se agregó la
  sección "Ejercicios: analiza f(x) = ax² + b": un banco de **100 funciones** del que se toman
  **10 al azar** cada vez (botón "Otros 10 ejercicios").
- En cada función el alumno contesta: (1) si abre hacia arriba o hacia abajo, (2) si es gorda o
  flaca comparada con x², (3) el vértice V(0, ___) y (4) si las raíces son reales y diferentes,
  reales y repetidas o imaginarias. Al oprimir "Comprobar" se califica y, si algo está mal, se
  explica por qué. Abajo se muestra cuántas lleva bien de 10.
- El banco está balanceado: 50 abren hacia arriba y 50 hacia abajo; 50 flacas y 50 gordas
  (no hay a = ±1 para que siempre sea gorda o flaca); 40 con raíces reales y diferentes,
  40 imaginarias y 20 reales y repetidas (b = 0). b va de −9 a 9.
- Se agregaron estilos para los botones de opción (`.practice-ask`, `.practice-opts`) en `assets/style.css`.

## 2026-10-18 (Ejercicios ax² + b: opción "igual que x²")
- A pedido de Carmen, en los ejercicios de `tema-05-ax-cuadrada-mas-b.html` la pregunta 2 ahora
  tiene tres opciones: **gorda**, **flaca** o **igual que x²** (cuando |a| = 1).
- Se cambiaron 20 funciones del banco para que tengan a = 1 o a = −1. El banco sigue con 100:
  40 flacas, 40 gordas y 20 iguales que x²; 50 arriba y 50 abajo; 40 raíces reales y diferentes,
  40 imaginarias y 20 reales y repetidas.

## 2026-10-18 (ax² + b: se quita "Próximamente")
- A pedido de Carmen se quitó el recuadro "Próximamente" al final de
  `matematicas-3/tema-05-ax-cuadrada-mas-b.html`.

## 2026-10-18 (Ejercicios ax² + b: se ve claramente la opción elegida)
- A pedido de Carmen, en los botones de opción de los ejercicios (`.practice-opts` en
  `assets/style.css`) la opción elegida ahora se pinta de **verde-lima** con borde oscuro y una
  palomita ✓. Las opciones no elegidas tienen un círculo ○ y se ven más tenues después de elegir.

## 2026-10-18 (ax² + b: rúbrica por competencias)
- A pedido de Carmen, al final de `matematicas-3/tema-05-ax-cuadrada-mas-b.html` (donde antes estaba
  "Próximamente") se agregó una **rúbrica por competencias** desplegable ("Ver rúbrica por
  competencias"), con el mismo formato que la rúbrica del método gráfico del Tema 1.
- Niveles: Excelente, Satisfactorio, En proceso y Suficiente.
- Competencias: (1) hacia dónde abre (signo de a), (2) abertura comparada con x² (|a|),
  (3) vértice V(0, b) y desplazamiento vertical, (4) naturaleza de las raíces, (5) tabla de
  valores y gráfica, (6) argumenta y comunica el procedimiento.

## 2026-10-18 (f(x) = x²: se quita la Actividad 1 · Tabla de valores)
- A pedido de Carmen se quitó de `matematicas-3/tema-05-x-cuadrada.html` la "Actividad 1 · Tabla de
  valores" (tabla para completar y su botón "Ver respuestas").
- Las demás actividades se renumeraron: Evaluar la función (ahora 1), ¿El punto está en la
  parábola? (ahora 2) y De regreso: ¿qué x da ese resultado? (ahora 3).
- El texto de la gráfica decía "los puntos de la tabla"; ahora menciona los puntos directamente
  ((−3, 9), (−2, 4), …, (3, 9)).

## 2026-10-18 (Clase de repaso: leyes de los signos)
- A pedido de Carmen (los alumnos se confunden con los signos, tema de Matemáticas 1), se creó
  la página `matematicas-3/tema-05-repaso-signos.html` con una clase de repaso:
  1. Multiplicar y dividir (ley de los signos, contar signos menos: par/impar).
  2. Potencias de números negativos: (−3)² = 9 vs −3² = −9, (−2)³, −(−4)²; sustituir siempre
     entre paréntesis.
  3. Sumar y restar (mismo signo, signos diferentes, restar un negativo).
  4. Evaluar f(x) = ax² + b paso a paso (sustituir, potencia, multiplicar por a, sumar b) con
     dos ejemplos.
  5. Tabla de errores más comunes (error / correcto / por qué).
  6. Ejercicios con revisión automática: banco de 100 (25 de cada tipo), 10 al azar; si la
     respuesta sólo tiene el signo mal, se le avisa al alumno, y siempre se muestra el procedimiento.
- Se enlazó desde `tema-05-x-cuadrada.html`, justo debajo del recuadro "¡Cuidado con los signos!".

## 2026-10-18 (La clase de signos pasa a Matemáticas 1)
- A pedido de Carmen, la clase de repaso de los signos se movió a la sección de Matemáticas 1:
  ahora es `matematicas-1/leyes-de-los-signos.html` (antes `matematicas-3/tema-05-repaso-signos.html`).
- `matematicas-1/index.html` tiene una nueva sección "Clases" con la tarjeta "Las leyes de los
  signos". Los recuadros de Temario, Materiales y Tareas siguen en "Próximamente".
- La tarjeta de la página `matematicas-3/tema-05-x-cuadrada.html` sigue y ahora lleva a la nueva dirección.

## 2026-10-18 (Matemáticas 1 sin "Próximamente"; se quita tarjeta de signos en x²)
- A pedido de Carmen se quitó de `matematicas-3/tema-05-x-cuadrada.html` la tarjeta "¿Te confunden
  los signos?". La clase de signos queda sólo en Matemáticas 1.
- En la página de inicio (`index.html`) se quitó la etiqueta "Próximamente" de Matemáticas 1,
  porque ya tiene contenido. Se actualizó CLAUDE.md.

## 2026-10-18 (Leyes de los signos: se quita "¡Cuidado al sustituir!")
- A pedido de Carmen se quitó el recuadro "¡Cuidado al sustituir!" de la sección 2 (potencias)
  en `matematicas-1/leyes-de-los-signos.html`.

## 2026-10-18 (Leyes de los signos: se quita "Todo junto: evaluar f(x) = ax² + b")
- A pedido de Carmen se quitó la sección "4 · Todo junto: evaluar f(x) = ax² + b" (los 4 pasos y
  los dos ejemplos) de `matematicas-1/leyes-de-los-signos.html`. Las secciones siguientes se
  renumeraron: Errores más comunes (4) y Ejercicios (5).
- Se actualizó la descripción de la tarjeta en `matematicas-1/index.html`.

## 2026-10-18 (Leyes de los signos: sección 4 regresa como "Jerarquía de operaciones")
- A pedido de Carmen, en lugar de quitar la sección 4 se restauró con el título
  **"4 · Jerarquía de operaciones"** (mismo contenido: los 4 pasos y los dos ejemplos).
  Errores más comunes vuelve a ser la 5 y Ejercicios la 6.
- La tarjeta de `matematicas-1/index.html` menciona la jerarquía de operaciones.

## 2026-10-18 (Leyes de los signos: se quitan los ejemplos de la sección 4)
- A pedido de Carmen se quitaron los dos ejemplos (f(x) = −2x² + 3 y f(x) = −x² − 4) de la sección
  "4 · Jerarquía de operaciones" en `matematicas-1/leyes-de-los-signos.html`. Quedan los 4 pasos.

## 2026-10-18 (Leyes de los signos: sin botón "−" en los ejercicios)
- A pedido de Carmen se quitó el botón "−" que aparecía debajo de cada cuadro de respuesta en los
  ejercicios de `matematicas-1/leyes-de-los-signos.html`. El signo menos se escribe con el guion
  del teclado (la página acepta - y −). Se ajustaron las instrucciones.

## 2026-10-18 (Video: jerarquía de operaciones)
- A pedido de Carmen se hizo un video (3 min 7 s, estilo "Compás", con la música de fondo de los
  otros videos —Preludio en Do mayor de Bach— y la etiqueta "DTI. Maria del Carmen Pérez Zarate").
  Escenas: portada; el orden de las operaciones (paréntesis, potencias, multiplicaciones y
  divisiones, sumas y restas; "usa las leyes de los signos"); Ejemplo 1: 5 − 2(3 − 7)² = −27 en
  4 pasos, con "¡Cuidado!: no hagas primero 5 − 2"; Ejemplo 2: −3² + 12 ÷ (−4) · 2 − (−5) = −10
  en 6 pasos; y "Para recordar".
- Archivos: `matematicas-1/materiales/jerarquia-de-operaciones.mp4` y su portada
  `jerarquia-de-operaciones-portada.jpg`. Se puso en `matematicas-1/leyes-de-los-signos.html`,
  en la sección "4 · Jerarquía de operaciones", debajo de los 4 pasos.
- Enlace directo para compartir:
  https://mcpz-math.github.io/matematicas-1/materiales/jerarquia-de-operaciones.mp4
- A pedido de Carmen, el encabezado de la página ahora dice sólo "Matemáticas 1" (se quitó
  "Clase de repaso").

## 2026-10-18 (Jerarquía de operaciones: pasos generales e imágenes de los ejemplos)
- A pedido de Carmen, en la sección "4 · Jerarquía de operaciones" de
  `matematicas-1/leyes-de-los-signos.html` los 4 pasos ahora son el orden general: paréntesis,
  potencias, multiplicaciones y divisiones (de izquierda a derecha), sumas y restas (de izquierda
  a derecha), usando las leyes de los signos en cada paso.
- Debajo del video se agregaron dos imágenes con cada ejemplo completo, igual que se ve en el
  video: `materiales/jerarquia-de-operaciones-ejemplo-1.jpg` y `-ejemplo-2.jpg`. Al tocarlas se
  abren en grande.

## 2026-10-18 (Leyes de los signos: banco sin funciones y ejercicios de jerarquía)
- A pedido de Carmen, el banco de 100 ejercicios de signos (`matematicas-1/leyes-de-los-signos.html`,
  sección 6) ya **no tiene ejercicios de evaluar funciones** (f(x) = …; f(−3)), porque todavía no
  se ven en Matemáticas 1. Ahora tiene 34 de multiplicar y dividir, 30 de potencias y 36 de sumar
  y restar.
- Nueva sección **"7 · Ejercicios: jerarquía de operaciones"** con el mismo formato: banco de 100,
  10 al azar, "Comprobar", aviso cuando sólo el signo está mal y procedimiento paso a paso. Diez
  formas, de la más sencilla a la más larga (10 de cada una): a + b·c, a − b÷c, (a + b)·c,
  a·b − c·d, a − b(c − d), con potencias, (a − b)²÷c, a − b(c − d)², −k² + a÷b·c − (d) y
  a(b + c) − d÷e. Todas las respuestas son enteras y se verificaron con la computadora.
- Las dos secciones de ejercicios usan ahora la misma función en el código (`practice`).

## 2026-10-18 (Leyes de los signos: rúbrica por competencias)
- A pedido de Carmen, al final de `matematicas-1/leyes-de-los-signos.html` se agregó una
  **rúbrica por competencias** desplegable ("Ver rúbrica por competencias"), con el mismo formato
  que las otras rúbricas (Excelente, Satisfactorio, En proceso, Suficiente).
- Competencias: (1) ley de los signos al multiplicar y dividir, (2) potencias de números negativos,
  (3) suma y resta con signo, (4) jerarquía de operaciones, (5) identifica y corrige errores,
  (6) argumenta y comunica el procedimiento.

## 2026-10-18 (Jerarquía de operaciones: ejercicios Nivel 2)
- A pedido de Carmen, los ejercicios de jerarquía de operaciones de
  `matematicas-1/leyes-de-los-signos.html` ahora tienen dos niveles:
  - **"7 · … Nivel 1"**: el banco de 100 que ya existía.
  - **"8 · … Nivel 2"** (nuevo): banco de 100 ejercicios más largos, con **paréntesis dentro de
    paréntesis, corchetes [ ] y llaves { }**. Diez formas (10 de cada una), por ejemplo
    a − [b + c(d − e)], [(a + b)² − c] ÷ d, a − p[b − q(c − d)], {a − [b + (c − d)]} · p y
    a − {p · [c − (d + e)²] + f}.
- Mismo formato (10 al azar, "Comprobar", aviso de signo). Si la respuesta está mal, el
  procedimiento muestra **cómo va quedando toda la operación** después de cada paso, de adentro
  hacia afuera. Todas las respuestas son enteras y se verificaron con la computadora; se evitaron
  divisiones entre ±1 y grupos que valen 0.

## 2026-10-18 (Jerarquía de operaciones: potencias y raíces)
- A pedido de Carmen, en `matematicas-1/leyes-de-los-signos.html` el paso 2 de la jerarquía ahora
  dice **"Potencias y raíces"** (ejemplo: (−4)² = 16 y √25 = 5). También se actualizaron las
  instrucciones de los ejercicios y la rúbrica (competencia "Aplica la jerarquía de operaciones").
- Los ejercicios de jerarquía ahora incluyen **raíces cuadradas con resultado natural** (de √4 a √144):
  - **Nivel 1:** 30 de los 100 tienen raíz: a + b · √c, √c ÷ b − a, (a − √c) · b. Los otros 70 son
    de las 10 formas que ya había (7 de cada una).
  - **Nivel 2:** 30 de los 100 tienen raíz: a − [b + √c · (d − e)], {a − √(b + c)} · p (raíz de una
    operación) y [√c − (d − e)²] ÷ p. Los otros 70 son de las 10 formas anteriores (7 de cada una).
- El banco de signos (sección 6) no cambió. Todas las respuestas se verificaron con la computadora.
- Pendiente de decidir con Carmen: el video y las imágenes de los ejemplos todavía dicen "Potencias".

## 2026-10-18 (Matemáticas 1: temario)
- A partir de la hoja de registro de Carmen (27 evaluaciones con su objetivo), se armó el temario de
  Matemáticas 1 en `matematicas-1/index.html`, con el mismo formato que el de Matemáticas 3. Los
  puntos se agruparon en 6 temas, en el orden de la hoja:
  1. **Números racionales** (`tema-01-numeros-racionales.html`): definición de racionales, racionales y
     fracciones, clasificación, fracciones decimales, orden, operaciones, problemas, jerarquía de operaciones.
  2. **Proporcionalidad y porcentajes** (`tema-02-…`): proporciones directas, proporciones inversas, porcentajes.
  3. **Ecuaciones lineales** (`tema-03-…`): a(x + b) + c = d(x + e) + f.
  4. **Geometría analítica: la recta** (`tema-04-la-recta.html`): plano cartesiano, ecuación general de
     la recta, recta dados m y A, recta dados A y B, rectas perpendiculares y paralelas, distancia entre
     dos puntos, punto medio.
  5. **Trigonometría** (`tema-05-trigonometria.html`): teorema de Pitágoras, razones trigonométricas,
     valores de los ángulos más importantes, signos de las razones trigonométricas, resolución de
     triángulos rectángulos y oblicuángulos, semejanza y teorema de Tales.
  6. **Probabilidad** (`tema-06-probabilidad.html`).
- Cada tema tiene su página con un bloque por subtema (indica su objetivo y "Próximamente") y
  "Materiales y tareas". El subtema "Jerarquía de operaciones" del Tema 1 enlaza a la clase
  "Las leyes de los signos".
- En `matematicas-1/index.html` se quitó el recuadro "Temario: Próximamente"; siguen la sección
  "Clases" y los recuadros de Materiales y Tareas.
- Nota: la hoja que compartió Carmen dice "Matemáticas II" en el encabezado; se usó para
  Matemáticas 1 como ella pidió.

## 2026-10-18 (Raíces con barra que cubre el radicando)
- A pedido de Carmen (no se veía claro qué quedaba dentro de la raíz en √(−9 + 73)), todas las raíces
  de `matematicas-1/leyes-de-los-signos.html` (ejercicios, procedimientos y textos) ahora se dibujan
  con la **barra del radical** encima de todo lo que está adentro, sin paréntesis: √‾‾‾‾‾‾‾ −9 + 73.
- Estilos nuevos `.rad` y `.radicand` en `assets/style.css`. En el código se escribe
  `<span class='rad'>√<span class='radicand'>…</span></span>`.

## 2026-10-18 (El temario es de Matemáticas 2)
- Carmen aclaró que la hoja de registro es de **Matemáticas 2**. El temario y las 6 páginas de temas
  se movieron de `matematicas-1/` a `matematicas-2/` (mismos nombres de archivo), con el encabezado
  "Matemáticas 2 · Tema N de 6".
- `matematicas-2/index.html` ahora tiene el temario, más los recuadros de Materiales y Tareas.
- `matematicas-1/index.html` vuelve a tener el recuadro "Temario: Próximamente"; la clase
  "Las leyes de los signos" se queda en Matemáticas 1.
- El subtema "Jerarquía de operaciones" del Tema 1 de Matemáticas 2 enlaza a la clase de
  Matemáticas 1 (`../matematicas-1/leyes-de-los-signos.html`).
- En la página de inicio se quitó la etiqueta "Próximamente" de Matemáticas 2 y se cambió su
  descripción por los temas de la hoja. Se actualizó CLAUDE.md.

## 2026-10-18 (Temario de Matemáticas 2: sin la ecuación en el Tema 3)
- A pedido de Carmen se quitó del temario (`matematicas-2/index.html`) la etiqueta
  "a(x + b) + c = d(x + e) + f" debajo de "Ecuaciones lineales". La página del Tema 3 no cambió.

## 2026-10-18 (Matemáticas 1: temario)
- A partir de la hoja de registro de Matemáticas I (semestre 2025_2026A, 28 temas con su objetivo)
  se armó el temario en `matematicas-1/index.html`, con el mismo formato que Matemáticas 2 y 3.
  Los puntos se agruparon en 11 temas, en el orden de la hoja (cada uno con su página
  `matematicas-1/tema-XX-….html`, un bloque por subtema con su objetivo y "Materiales y tareas"):
  01 Razonamiento lógico y datos · 02 Sistemas de numeración y sucesiones · 03 Operaciones básicas ·
  04 Notación científica · 05 Números enteros · 06 Ecuaciones de primer grado · 07 Divisibilidad ·
  08 Geometría plana · 09 Ángulos · 10 Rectas y puntos notables del triángulo · 11 Áreas de figuras
  combinadas.
- El subtema "Jerarquía de operaciones usando números ℤ" (Tema 5) enlaza a la clase "Las leyes de
  los signos". Se quitó el recuadro "Temario: Próximamente".
- En la página de inicio se cambió la descripción de Matemáticas 1 por los temas de la hoja.
- Por confirmar con Carmen: los nombres de los temas (la hoja no los trae), si "Suma, resta…" del
  punto 5 son operaciones básicas y las del punto 7 son con notación científica, y si "Medianas y
  bisectriz" (punto 24) debería decir "Medianas y baricentro".

## 2026-10-18 (La clase de signos pasa al Tema 5 de Matemáticas 1)
- A pedido de Carmen, la tarjeta "Las leyes de los signos" ya no está en la sección "Clases" de
  `matematicas-1/index.html` (se quitó esa sección). Ahora se llega desde el **Tema 5 · Números
  enteros** (`tema-05-numeros-enteros.html`):
  - "Algoritmo de operaciones con números enteros" → la clase completa.
  - "Jerarquía de operaciones usando números ℤ" → directo a la sección 4 de la clase
    (`leyes-de-los-signos.html#jerarquia`).
- El enlace de regreso de la clase ahora dice "← Tema 5". El enlace desde Matemáticas 2 (Tema 1,
  Jerarquía de operaciones) también lleva directo a la sección de jerarquía.

## 2026-10-18 (Jerarquía de operaciones: página propia en el Tema 5 de Matemáticas 1)
- A pedido de Carmen, todo lo de jerarquía de operaciones salió de `matematicas-1/leyes-de-los-signos.html`
  y ahora está en su propia página: `matematicas-1/tema-05-jerarquia-de-operaciones.html`
  ("Matemáticas 1 · Tema 5 · Subtema"). Contiene: objetivo, 1 · El orden de las operaciones (pasos,
  video y las dos imágenes de los ejemplos), 2 · Ejercicios Nivel 1, 3 · Ejercicios Nivel 2 y una
  rúbrica por competencias propia (orden de las operaciones, signos de agrupación, potencias y raíces
  en el momento correcto, identifica y corrige errores, argumenta y comunica).
- "Las leyes de los signos" quedó con: 1 Multiplicar y dividir, 2 Potencias de números negativos,
  3 Sumar y restar, 4 Errores más comunes, 5 Ejercicios de signos y su rúbrica (sin la fila de jerarquía).
  A pedido de Carmen, su objetivo ahora termina: "…en álgebra y al evaluar funciones en los siguientes
  cursos de matemáticas y en otras áreas de conocimiento."
- El código de los ejercicios (función `practice`) se pasó a un archivo compartido:
  `assets/practica.js`, que usan las dos páginas.
- En el Nivel 2 se cambiaron los ejercicios que tenían un grupo que vale 0 elevado al cuadrado
  (por ejemplo (8 + (−8))²). Todas las respuestas se volvieron a verificar.
- Enlaces: en el Tema 5, "Jerarquía de operaciones usando números ℤ" lleva a la página nueva;
  también el subtema de jerarquía del Tema 1 de Matemáticas 2.

## 2026-10-18 (Nuevo título de la clase de signos)
- A pedido de Carmen, la clase `matematicas-1/leyes-de-los-signos.html` ahora se titula
  **"Los números enteros y las leyes de los signos en sus operaciones"** (también en la pestaña
  del navegador, en el título de su rúbrica y en el recuadro del Tema 5). El nombre del archivo no
  cambió, para que los enlaces sigan funcionando.

## 2026-10-18 (Tema 5 de Matemáticas 1: introducción a los números enteros)
- A pedido de Carmen, en `matematicas-1/tema-05-numeros-enteros.html` (antes de los subtemas) se agregó
  una introducción sobre por qué se extienden los números naturales a los enteros:
  - Recuadro "Introducción": en los naturales, 3 − 5 no tiene resultado.
  - "¿Por qué necesitamos los números enteros?": ejemplos de la vida diaria (temperaturas, dinero,
    alturas, sótanos, línea del tiempo) y porque así las restas y ecuaciones sencillas tienen solución
    (ℤ = {…, −3, −2, −1, 0, 1, 2, 3, …}; 3 − 5 = −2; x + 5 = 2 → x = −3).
  - Recta numérica de −6 a 6 (naturales a la derecha, negativos a la izquierda, opuestos).
  - "Para recordar": todo natural es entero, pero no todo entero es natural.

## 2026-10-18 (Matemáticas 1: Tema 3 cambia de nombre)
- A pedido de Carmen, el Tema 3 de Matemáticas 1 ahora se llama **"Números naturales y sus operaciones
  básicas"** (antes "Operaciones básicas"), en el temario y en su página. El archivo sigue siendo
  `matematicas-1/tema-03-operaciones-basicas.html`.

## 2026-10-18 (Matemáticas 1: se juntan los temas 2 y 3; el temario queda con 10 temas)
- A pedido de Carmen, "Sistemas antiguos de numeración" y "Sucesiones" pasaron al tema
  **"Números naturales y sus operaciones básicas"**, que ahora es el **Tema 2**
  (`matematicas-1/tema-02-numeros-naturales.html`) con los subtemas: Sistemas antiguos de numeración,
  Sucesiones, Suma, Resta, Multiplicación y División. Se borraron las páginas
  `tema-02-numeracion-y-sucesiones.html` y `tema-03-operaciones-basicas.html`.
- Los temas siguientes se recorrieron un número (archivos y encabezados "Tema N de 10"):
  03 Notación científica · 04 Números enteros (con sus subtemas `tema-04-jerarquia-de-operaciones.html`
  y la clase `leyes-de-los-signos.html`) · 05 Ecuaciones de primer grado · 06 Divisibilidad ·
  07 Geometría plana · 08 Ángulos · 09 Rectas y puntos notables del triángulo · 10 Áreas de figuras combinadas.
- Se actualizaron todos los enlaces (también el de Matemáticas 2 a la página de jerarquía). Se revisó
  que no quedara ningún enlace roto.

## 2026-10-18 (Tema 2 de Matemáticas 1: introducción a los números naturales)
- A pedido de Carmen, en `matematicas-1/tema-02-numeros-naturales.html` (antes de los subtemas) se agregó
  una introducción breve:
  - "¿De dónde vienen?": se contaba con marcas en huesos o palos (hueso de Ishango, unos 20 000 años);
    luego los sistemas de numeración de egipcios, babilonios, mayas (con cero) y romanos; las cifras
    indoarábigas (India → mundo árabe → Europa) y el valor posicional.
  - "¿Por qué son importantes?": ℕ = {1, 2, 3, …}; sirven para contar, ordenar, identificar y son la
    base de los demás conjuntos de números.
  - "Para recordar": no tienen fin; algunos libros incluyen el 0, en el curso se usa ℕ = {1, 2, 3, …}.

## 2026-10-18 (Matemáticas 1: "Medianas y baricentro")
- A pedido de Carmen, el subtema "Medianas y bisectriz" del Tema 9 (Rectas y puntos notables del
  triángulo) ahora dice **"Medianas y baricentro"**, en el temario y en la página del tema.

## 2026-10-18 (Video: medianas y baricentro)
- A pedido de Carmen se hizo un video (2 min 41 s, estilo "Compás", con la misma música de fondo y la
  etiqueta "DTI. Maria del Carmen Pérez Zarate") que explica cómo construir las medianas de un
  **triángulo escaleno** (lados de 6, 7 y 8 cm) para hallar el **baricentro**. Escenas: portada;
  ¿qué es una mediana? (necesitas regla y lápiz); construcción en 6 pasos, con el dibujo apareciendo
  al mismo tiempo (medir cada lado, marcar su punto medio M₁, M₂, M₃ con marcas de partes iguales y
  unirlo con el vértice opuesto); las tres medianas se cortan en G; ¿qué tiene de especial? (siempre
  queda dentro, AG = 2 · GM₁, centro de gravedad); y "Para recordar".
- Archivos: `matematicas-1/materiales/medianas-y-baricentro.mp4` y su portada `…-portada.jpg`.
- Nueva página del subtema: `matematicas-1/tema-09-medianas-y-baricentro.html` (objetivo, definiciones
  y el video), enlazada desde el bloque "Medianas y baricentro" del Tema 9.
- Enlace directo para compartir:
  https://mcpz-math.github.io/matematicas-1/materiales/medianas-y-baricentro.mp4

## 2026-10-18 (Videos de puntos notables con regla y compás)
- Regla de Carmen para **toda la geometría plana**: las construcciones se hacen **con regla y compás,
  sin medir** (la regla sólo traza rectas) y no hace falta conocer las medidas de los lados. Se anotó
  en CLAUDE.md.
- Por eso se **rehízo el video de medianas** (antes medía los lados con regla): ahora el punto medio de
  cada lado se encuentra trazando su mediatriz con el compás (línea punteada auxiliar).
- Videos nuevos, con el mismo estilo, música y etiqueta de nombre, sobre el mismo triángulo escaleno
  (sin medidas): portada · ¿qué es? · construcción paso a paso · ¿qué tiene de especial? · para recordar.
  - **Mediatrices y circuncentro** (2 min 45 s): arcos desde los extremos de cada lado y recta por los
    cruces; O equidista de los vértices; circunferencia circunscrita.
  - **Bisectrices e incentro** (2 min 39 s): arco desde el vértice (P y Q), arcos iguales desde P y Q (R),
    recta vértice–R; I equidista de los lados; circunferencia inscrita.
  - **Alturas y ortocentro** (2 min 48 s): arco con centro en el vértice que corta el lado opuesto (se
    prolonga el lado si hace falta) y arcos iguales que se cruzan del otro lado; H dentro en un
    acutángulo, en el vértice del ángulo recto en un rectángulo, afuera en un obtusángulo; área = base ×
    altura ÷ 2.
- Archivos en `matematicas-1/materiales/`: `medianas-y-baricentro.mp4` (reemplazado),
  `mediatriz-y-circuncentro.mp4`, `bisectriz-e-incentro.mp4`, `alturas-y-ortocentro.mp4`, cada uno con
  su portada.
- Páginas de subtema (objetivo, definiciones, material y video): `tema-09-medianas-y-baricentro.html`
  (actualizada), `tema-09-mediatriz-y-circuncentro.html`, `tema-09-bisectriz-e-incentro.html` y
  `tema-09-alturas-y-ortocentro.html`, enlazadas desde el Tema 9.

## 2026-10-21 (valor de las raíces imaginarias en el análisis de f(x) = ax² + b)
- Carmen pidió que, cuando la gráfica interactiva de f(x) = ax² + b da raíces imaginarias,
  el cuadro de análisis diga también cuánto valen (antes solo explicaba por qué no hay
  raíces reales).
- Ahora el cuadro explica la unidad imaginaria (i = √−1, i² = −1) y da el valor: por
  ejemplo, con a = 1 y b = 4: x² = −4 → x = ±√4 · i = ±2i → x₁ = 2i, x₂ = −2i. Si el
  número no es cuadrado perfecto muestra el valor aproximado (por ejemplo ±1.73i), y las
  fracciones salen apiladas.
- El cambio está en `matematicas-3/tema-05-ax-cuadrada-mas-b.html` y en la página para
  compartir `matematicas-3/prueba-ax-cuadrada-mas-b.html` (misma gráfica, mismo texto).

## 2026-10-21 (rúbricas con la matriz de niveles de evaluación)
- Carmen compartió `matrizNivelesEvaluación2.xlsx` (competencias de Matemáticas con
  Niveles 1 a 5 y Nivel 0) y pidió rehacer con ella todas las rúbricas del sitio.
- Se reemplazaron las 5 rúbricas: `matematicas-1/leyes-de-los-signos.html`,
  `matematicas-1/tema-04-jerarquia-de-operaciones.html`, Método gráfico y Método de
  Cramer en `matematicas-3/tema-01-tarea.html`, y `matematicas-3/tema-05-ax-cuadrada-mas-b.html`.
- Cada rúbrica usa las competencias de la matriz (Comunicación, Representación
  geométrica / algebraica / aritmética según la actividad, Modelación y resolución de
  problemas, y Argumentación) con los textos de la matriz para los Niveles 1 a 5, y una
  nota con el Nivel 0 (no hay elementos). En la primera columna, un recuadro "En esta
  actividad" dice qué se evalúa en esa tarea.
- Como en la matriz, Niveles 2 y 3 comparten texto (en desarrollo) salvo en Argumentación,
  y en Modelación los Niveles 4 y 5 comparten texto.
- Se corrigieron erratas del documento ("sin embrago", "explíctas", etc.). Dos ajustes
  por celdas incompletas de la matriz: el Nivel 1 de Representación algebraica estaba
  vacío (queda "Aún no logra lo descrito para el Nivel 2…") y una frase suelta marcada
  "nivel 2" dentro de Modelación se pasó a la columna de Niveles 2 y 3.
- Estilos nuevos de la tabla (`.rubric-matriz`) en `assets/style.css`.

## 2026-10-21 (rúbricas: qué observar en cada actividad + guía en Word)
- Carmen notó que las rúbricas solo copiaban la matriz y pidió que, para cada actividad,
  se diga qué debe ver ella para evaluar según la matriz. Se hizo en las dos formas
  (rúbricas del sitio y guía aparte).
- Las 5 rúbricas del sitio (Leyes de los signos, Jerarquía de operaciones, Método gráfico,
  Método de Cramer y f(x) = ax² + b) ahora traen en cada criterio un recuadro "Qué observar" y,
  en cada nivel, lo que se ve en el trabajo del alumno en esa actividad (por ejemplo
  «(−4)(−3) = −12»), conservando la idea del nivel de la matriz.
- Guía para Carmen en Word (no está en el sitio): `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx`.
  Por actividad trae la evidencia a revisar, qué observar por competencia, una tabla con lo que
  dice la matriz frente a lo que debe ver en esa actividad, y los errores típicos.
- La fuente está en `materiales-fuente/rubricas-por-actividad.json` y se regenera todo con
  `materiales-fuente/generar-rubricas.ps1`. Se agregó el estilo de las listas "Qué observar".

## 2026-10-21 (se quita la tabla de la gráfica interactiva de f(x) = ax² + b)
- Carmen pidió quitar la tabla que aparecía debajo del análisis (columnas x, y = x²,
  y = a · x² + b y "El punto se mueve").
- Se quitó en `matematicas-3/tema-05-ax-cuadrada-mas-b.html` y en la página para compartir
  `matematicas-3/prueba-ax-cuadrada-mas-b.html` (HTML y el código que la llenaba). El
  análisis (incluido "¿Cómo se mueve cada punto de x²?" con el ejemplo del punto (2, 4)) y la
  gráfica quedan igual.
- La página de f(x) = ax² (`tema-05-ax-cuadrada.html` y `prueba-ax-cuadrada.html`) tiene una
  tabla parecida y no se tocó.

## 2026-10-21 (Serie 1 de f(x) = ax² + b en Word)
- Carmen pidió una Serie 1 en Word que evalúe el tema f(x) = ax² + b, con 10 ejercicios y su
  rúbrica. Se hizo `Serie 1_Analisis de f(x)=ax2+b.docx` en
  `Escritorio\IEMS\Matemàticas III\Cuadraticas\` (no está en el sitio), con el formato de sus
  series: título, Estudiante / Fecha / Grupo, propósito, instrucciones a) a e), tabla de 10
  ejercicios en dos bloques con ecuaciones de Word (fracciones apiladas) y la rúbrica.
- Los 10 ejercicios mezclan a positivo, negativo y fraccionario, y b positivo, negativo y 0, de
  modo que salgan las tres clases de raíces (5 reales y diferentes, 4 imaginarias y 1 raíz doble).
  Los incisos piden: hacia dónde abre, comparar |a| con 1, vértice, tabla de valores y gráfica, y
  tipo de raíces comparando los signos de a y b (sin resolver; las raíces se calculan en las
  Series 2 y 3).
- La rúbrica usa la matriz de niveles (Comunicación, Representación geométrica, Representación
  algebraica y Argumentación; Niveles 1 a 5 y nota del Nivel 0) con "Qué observar" y niveles
  concretos de esta serie, en una hoja horizontal.
- Fuente y generador guardados en `materiales-fuente/` (`rubricas-por-actividad.json`, bloque
  "serie1" y actividad "serie1ax2b"; `generar-serie-1-ax2-mas-b.ps1`). La guía en Word para
  evaluar también incluye esta serie.
- Aviso: el archivo `Cuadraticas\Serie 1_ f(x)=ax2+b.docx` que ya existía contiene en realidad la
  "Serie 2. Raíces de f(x)=ax²+b" (copia de la Serie 2); no se tocó.

## 2026-10-21 (se quita "¿Cómo se mueve cada punto de x²?" del análisis de f(x) = ax² + b)
- Carmen pidió quitar del cuadro de análisis de la gráfica interactiva el bloque "¿Cómo se mueve
  cada punto de x²?" (los dos pasos: multiplicar por a y sumar b, con el ejemplo del punto (2, 4)).
- Se quitó en `matematicas-3/tema-05-ax-cuadrada-mas-b.html` y en la página para compartir
  `matematicas-3/prueba-ax-cuadrada-mas-b.html`. El análisis ahora termina con las raíces
  (reales, repetidas o imaginarias con su valor); la gráfica no cambia.

## 2026-10-22 (Serie 2 de f(x) = ax² + b en Word)
- Carmen pidió una Serie 2 igual a la Serie 1 de ayer, para evaluar el tema f(x) = ax² + b. Se hizo
  `Serie 2_Analisis de f(x)=ax2+b.docx` en `Escritorio\IEMS\Matemàticas III\Cuadraticas\` (no está
  en el sitio), con el mismo formato (título, Estudiante / Fecha / Grupo, propósito, instrucciones
  a) a e), tabla de 10 ejercicios con ecuaciones de Word y fracciones apiladas) y la misma rúbrica
  según la matriz de niveles (Niveles 1 a 5 y nota del Nivel 0), en hoja horizontal.
- Los 10 ejercicios son nuevos (distintos de la Serie 1) y mantienen la mezcla: 5 con raíces reales
  y diferentes, 4 imaginarias y 1 raíz doble (b = 0), con a positivo, negativo y fraccionario.
  Funciones: 3x² − 12, −x² − 4, ½x² + 4, −4x², −⅓x² + 3, 2x² + 5, 5x² − 5, −½x² + 8, ¼x² − 4, x² + 4.
- Fuente guardada en `materiales-fuente/rubricas-por-actividad.json` (bloque "serie2" y actividad
  "serie2ax2b"). El generador se renombró a `generar-serie-ax2-mas-b.ps1` y ahora recibe `-Serie`
  (serie1 o serie2). La guía en Word para evaluar se regeneró e incluye también esta serie.
- Aviso: en esa carpeta ya existe `Serie 2_Raices f(x)=ax2+b.docx` (la serie de raíces); la nueva
  tiene otro nombre para no encimarse.

## 2026-10-22 (Serie 4 de Binomios conjugados en Word)
- Carmen pidió una Serie 4 siguiendo la Serie 3 de Binomios conjugados. Se hizo
  `Serie4_Binomios conjugados.docx` en `Escritorio\IEMS\Matemàticas III\DCP y Binomios conjugados\`
  (no está en el sitio), con el mismo formato de la Serie 3: encabezado verde, recuadro "Recuerda",
  instrucciones, 18 ejercicios en dos columnas (con espacio para resolver) y una página de
  respuestas. Las fracciones van apiladas (ecuaciones de Word) y los exponentes en superíndice.
- Los 18 ejercicios son nuevos (ninguno repite las Series 2 y 3) y siguen la misma progresión:
  1–5 un término con número, 6–7 dos letras, 8–9 potencias, 10 con signo negativo, 11–13 monomios
  de varias letras, 14–16 fracciones y 17–18 coeficientes literales con fracción.
- Generador guardado en `materiales-fuente/generar-serie-binomios-conjugados.ps1` (parte del .docx
  de la Serie 3 y cambia título y las dos tablas; parámetro `-Num` para otras series).
- Aviso: en la respuesta de la Serie 3 (`Serie3_Binomios conjugados.docx`) los ejercicios 16, 17 y
  18 no coinciden con el enunciado (el 16 y el 18 usan otras fracciones en el enunciado que en la
  respuesta, y la respuesta del 17 es a⁴x − b²y en lugar de a⁴x² − b²y²). No se tocó.

## 2026-10-24 (video y 100 ejercicios: ecuaciones ax² + b = 0 con raíces imaginarias)
- Carmen pidió un video paso a paso y 100 ejercicios (10 al azar) de ecuaciones ax² + b = 0 que no se
  pueden factorizar como DCP y cuyas raíces son imaginarias. Todo se publicó en
  `matematicas-3/tema-06-binomios-conjugados.html`, debajo de los ejercicios de DCP.
- **Video** (2 min 58 s, estilo "Compás", con la música de Bach de los otros videos y la etiqueta
  "DTI. Maria del Carmen Pérez Zarate"): portada; "¿Se puede factorizar como DCP?" (resta de
  cuadrados x² − 9 → raíces reales, frente a suma de cuadrados x² + 9 → raíces imaginarias, y la
  regla: a y b con el mismo signo); el número i (i = √−1, i² = −1, √−k = √k · i); los 4 pasos del
  método; Ejemplo 1 x² + 25 = 0 (con comprobación), Ejemplo 2 4x² + 49 = 0 (raíces fraccionarias),
  Ejemplo 3 3x² + 24 = 0 (simplificar √8 = 2√2); "¡Cuidado con estos errores!" (olvidar la i, dar
  una sola raíz, i² = 1); "Ahora tú" 2x² + 32 = 0 con cuenta regresiva para pausar; y "Para recordar".
- Archivos: `matematicas-3/materiales/tema-06-ecuaciones-raices-imaginarias.mp4` (7 MB) y su portada
  `tema-06-ecuaciones-raices-imaginarias-portada.jpg`.
- **Ejercicios:** banco de 100 ecuaciones, con a y b del mismo signo, de menor a mayor dificultad:
  1–15 a = 1 y b cuadrado perfecto (±5i); 16–35 a > 1 con b/a cuadrado perfecto (2x² + 8 = 0);
  36–50 a = 1 con raíz que se simplifica (x² + 8 = 0 → ±2√2 i); 51–65 a > 1 con radical
  (3x² + 6 = 0); 66–80 raíces fraccionarias (4x² + 9 = 0 → ±3/2 i); 81–100 a y b negativos
  (−2x² − 32 = 0). Todas las raíces quedan simplificadas sin racionalizar. Cada vez se sacan 10 al
  azar y el botón "Otros 10 ejercicios" las cambia.
- **Revisión automática:** el alumno escribe las raíces (±5i, 5i y −5i, ±2√2 i, ±3/2 i; botones ±, √,
  i, ( ), /). La página entiende varias formas de escribirlas y avisa si falta la i, si hay una sola
  raíz, si las dos tienen el mismo signo, si todavía hay que sacar la i de la raíz, si falta
  simplificar el radical o reducir la fracción; siempre muestra cómo se resuelve. Se probaron los
  100 ejercicios con respuestas correctas e incorrectas.
- En `tema-06-productos-notables-y-factorizacion.html` el bloque del subtema menciona ahora las
  ecuaciones con raíces imaginarias.
- Cómo se hizo el video (esta computadora no tiene ffmpeg ni Python): el generador está en
  `materiales-fuente/generar-video-ecuaciones-imaginarias.html`; dibuja los cuadros en un canvas y
  los codifica con WebCodecs (H.264 + AAC) y mp4-muxer desde Chrome/Edge; la música se toma del audio
  de `matematicas-1/materiales/jerarquia-de-operaciones.mp4`. Necesita un servidor local (ver el
  comentario al inicio del archivo).

## 2026-10-24 (Cramer: ejercicios y rúbrica regresan a su propia página)
- A pedido de Carmen, "Método de Cramer — Ejercicios" (propósito, Serie 1 con "Ver respuesta", Serie 2)
  y "Método de Cramer — Rúbrica" se movieron de `matematicas-3/tema-01-tarea.html` a
  `matematicas-3/tema-01-cramer.html`, después del video recomendado (sin cambiar su contenido). Se
  quitó el aviso "Tarea" que enviaba a la página de tareas.
- `tema-01-tarea.html` ahora sólo tiene el método gráfico (se llama otra vez "Tarea: método gráfico");
  el bloque "Tarea" de `tema-01-sistemas-de-ecuaciones-simultaneas.html` se ajustó a ese texto.

## 2026-10-24 (rúbrica por competencias de Binomios conjugados y DCP)
- Carmen pidió una rúbrica por competencias para la sección de Binomios conjugados y DCP, con opción de
  mostrar u ocultar. Se publicó al final de `matematicas-3/tema-06-binomios-conjugados.html`, como
  "Rúbrica · Binomios conjugados y DCP": un botón desplegable "Ver rúbrica por competencias" (cerrada
  al abrir la página; el botón cambia de + a −).
- Hecha con la matriz de niveles de Carmen (Niveles 1 a 5 y nota del Nivel 0), con cuatro competencias:
  Comunicación, Representación algebraica, Modelación y resolución de problemas y Argumentación. Cada
  criterio tiene "Qué observar" y lo que se ve en cada nivel en esta sección (multiplicar binomios
  conjugados, factorizar DCP y resolver ax² + b = 0 con raíces imaginarias).
- Fuente en `materiales-fuente/rubricas-por-actividad.json` (actividad "binomios"). La guía en Word
  `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx` se regeneró e incluye también esta rúbrica
  (con los errores típicos).
- Se corrigió en ese archivo la ubicación de la rúbrica de Cramer (ahora está en `tema-01-cramer.html`,
  desde que se movió de la página de tareas).

## 2026-10-24 (video propio: de la ecuación general a la ordinaria, en el método gráfico)
- Carmen pidió un video como el de YouTube "Pasar de la ecuación General (Fundamental) a la Ordinaria"
  y sustituirlo. Se hizo un video propio (2 min 53 s, estilo "Compás", con la música de Bach de los
  otros videos y la etiqueta "DTI. Maria del Carmen Pérez Zarate"). Escenas: portada; las dos formas
  (Ax + By + C = 0 y y = mx + b, qué es la pendiente m y la ordenada al origen b, con la gráfica de
  y = 2x − 5); los 3 pasos (pasar términos cambiando el signo, dividir todo entre el coeficiente de y,
  identificar m y b); Ejemplo 1 2x − y − 5 = 0 → y = 2x − 5; Ejemplo 2 3x + 2y − 4 = 0 →
  y = −3/2 x + 2; el atajo m = −A/B, b = −C/B; "Graficamos con m y b" (las dos rectas del ejemplo
  resuelto de la página, que se cortan en (2, −1)); "¡Cuidado!" (no cambiar el signo, dividir sólo un
  término, dejar −y); "Ahora tú" 6x + 3y − 9 = 0 con cuenta regresiva; y "Para recordar".
- Archivos: `matematicas-3/materiales/tema-01-general-a-ordinaria.mp4` (6.5 MB) y su portada.
  En `matematicas-3/tema-01-grafico.html` sustituye al video de YouTube (sección "Videos recomendados");
  el enlace a Khan Academy se conservó. Generador: `materiales-fuente/generar-video-ecuaciones-ordinaria.html`.

## 2026-10-24 (video propio del método de Cramer)
- Carmen pidió un video como el de YouTube "Sistemas de ecuaciones lineales 2x2 | Determinantes - Método
  de Cramer | Ejemplo 1" y sustituirlo. Se hizo un video propio (3 min 5 s, estilo "Compás", con la música
  de Bach de los otros videos y la etiqueta "DTI. Maria del Carmen Pérez Zarate"). Escenas: portada;
  el determinante 2×2 (Δ = ad − bc, con las dos diagonales dibujadas); un sistema y sus tres
  determinantes (Δ, Δx y Δy, con la columna cambiada resaltada); los 5 pasos del método; Ejemplo 1
  7x + 4y = 13, 5x − 2y = 19 (x = 3, y = −2, con comprobación); Ejemplo 2 con negativos
  2x − 3y = 13, 3x + 5y = −9 (x = 2, y = −3); "¿Y si el determinante es 0?" (x + y = 4, 2x + 2y = 10:
  no se puede aplicar Cramer, el sistema no tiene solución o tiene un infinito de soluciones);
  "¡Cuidado!" (sumar en vez de restar las diagonales, cambiar la columna equivocada, no dividir entre Δ);
  "Ahora tú" 3x + 2y = 8, x − y = 1 con cuenta regresiva; y "Para recordar".
- Archivos: `matematicas-3/materiales/tema-01-cramer.mp4` (6.8 MB) y su portada. En
  `matematicas-3/tema-01-cramer.html` sustituye al video de YouTube (sección "Video recomendado").
  Generador: `materiales-fuente/generar-video-cramer.html` (agrega una pieza para dibujar determinantes).
- Los sistemas del video no repiten los de la Serie 1 ni la Serie 2 de ejercicios.

## 2026-10-24 (video general a ordinaria: sin atajo, con la gráfica tras cada ejemplo y b racional)
- A pedido de Carmen se rehízo el video `matematicas-3/materiales/tema-01-general-a-ordinaria.mp4`
  (ahora 2 min 58 s):
  - Se quitó el atajo (m = −A/B, b = −C/B), tanto su escena como el recuadro del resumen.
  - **La gráfica se traza inmediatamente después de encontrar m y b:** cada ejemplo tiene dos escenas
    seguidas, primero los pasos y luego "la gráfica" (marcar b en el eje y, usar m = sube/avanza para el
    segundo punto y unir con la regla). Se quitó la escena que juntaba las dos rectas en un sistema.
  - **Ejemplo 1:** 2x − y − 5 = 0 → y = 2x − 5 (m = 2, b = −5), escala de 1 en 1.
  - **Ejemplo 2, con b racional:** 4x + 2y − 3 = 0 → y = −2x + 3/2 (m = −2, b = 3/2). El video dice que el
    denominador de b (2) dicta la escala: cada unidad se divide en 2 partes (escala de medios); la
    rejilla y los números del eje y aparecen en medios (½, 1, 3/2, 2…), se cuentan 3 cuadritos desde el
    origen para marcar (0, 3/2) y la pendiente se cuenta en cuadritos (avanza 1 = 2 cuadritos, baja 2 = 4).
  - "¡Cuidado!" se ajustó al nuevo Ejemplo 2 (dividir también el 3 entre 2), "Ahora tú" suma el paso
    "Grafica: marca (0, 3), avanza 1 y baja 2" y "Para recordar" termina con cómo graficar y la regla de
    la escala en lugar del atajo.
- Se actualizó la descripción del video en `matematicas-3/tema-01-grafico.html`. El generador
  (`materiales-fuente/generar-video-ecuaciones-ordinaria.html`) tiene ahora `planoEsc`, que dibuja el plano
  con rejilla en fracciones.

## 2026-10-24 (video general a ordinaria: la pendiente es una fracción, m = y/x)
- A pedido de Carmen, el video `matematicas-3/materiales/tema-01-general-a-ordinaria.mp4` (ahora 3 min 4 s)
  muestra que **la pendiente debe ser una fracción** y que **m = y/x**:
  - Escena nueva "La pendiente es una fracción", antes de los ejemplos: m = y/x, con y arriba (cuánto
    subes o bajas) y x abajo (cuánto avanzas); ejemplo m = 3/2 (avanza 2 en x y sube 3 en y) dibujado en
    el plano con x = 2 y y = 3; y la regla "si m no es una fracción, escribe 1 en el denominador"
    (2 = 2/1, −2 = −2/1).
  - En las gráficas de los ejemplos, m se escribe como fracción: Ejemplo 1, m = 2 = 2/1 (y: sube 2,
    x: avanza 1); Ejemplo 2, m = −2 = −2/1 (y: baja 2 = 4 cuadritos, x: avanza 1 = 2 cuadritos). En el
    triángulo de la gráfica se rotulan x = … (verde) y y = … (morado).
  - "Ahora tú" termina con "m = −2/1: avanza 1, baja 2". Se acortaron algunas escenas para que el video
    siga cabiendo en la música (3 min 4 s).
- Se actualizó la descripción del video en `matematicas-3/tema-01-grafico.html`.

## 2026-10-24 (se quita el enlace a Khan Academy del método gráfico)
- A pedido de Carmen se quitó de `matematicas-3/tema-01-grafico.html` el enlace "También puedes consultar
  este recurso de Khan Academy: La gráfica de una ecuación en la forma pendiente-ordenada al origen".
  Debajo del video sólo queda la sección "Tarea".

## 2026-10-24 (Método gráfico: ejercicios y rúbrica regresan a su propia página)
- A pedido de Carmen, "Método gráfico — Ejercicios" (propósito, Serie 1 con "Ver respuesta", Serie 2) y
  "Método gráfico — Rúbrica" se movieron de `matematicas-3/tema-01-tarea.html` a
  `matematicas-3/tema-01-grafico.html`, después del video (sin cambiar su contenido). Se quitó el aviso
  "Tarea" que enviaba a la página de tareas.
- Como la página de tareas se quedó sin contenido, se eliminó `tema-01-tarea.html` (sigue en el historial
  de git) y se quitó el bloque "Tarea" de `tema-01-sistemas-de-ecuaciones-simultaneas.html`; ese tema
  muestra ahora sólo "Materiales".
- En `materiales-fuente/rubricas-por-actividad.json` la rúbrica del método gráfico apunta ahora a
  `tema-01-grafico.html`.

## 2026-10-25 (Serie 2 de Binomio al cuadrado en Word)
- Carmen pidió una serie de 20 binomios al cuadrado con el formato de sus series en Word. Se hizo
  `Serie-2-binomio-al-cuadrado.docx` en `Escritorio\IEMS\Matemàticas III\Productos notables\Binomios al cuadrado\`
  (junto a la Serie 1; no está en el sitio), con el mismo diseño de la Serie 1: título, Estudiante / Fecha /
  Grupo, propósito con (a ± b)² = a² ± 2ab + b², instrucciones y tabla de 20 ejercicios en dos bloques (1–10 y
  11–20) con ecuaciones de Word (fracciones apiladas).
- Los 20 ejercicios son nuevos (ninguno repite la Serie 1) y siguen su progresión: 1–4 suma o resta con un
  número, 5–7 con coeficiente, 8–9 dos letras, 10–11 potencias, 12–13 primer término negativo, 14–15
  monomios de varias letras, 16–18 fracciones, 19 decimales y 20 exponentes literales.
- Se agregó un inciso c) (comprobar multiplicando el binomio por sí mismo) para que la rúbrica pueda evaluar
  la verificación. La rúbrica usa la matriz de niveles (Comunicación, Representación algebraica y
  Argumentación; Niveles 1 a 5 y nota del Nivel 0) con "Qué observar" y niveles concretos de esta serie, en
  hoja horizontal.
- Fuente y generador guardados en `materiales-fuente/` (`rubricas-por-actividad.json`, bloque y actividad
  "serie2cuad", con las respuestas en el campo "respuestas"; `generar-serie-binomio-cuadrado.ps1`).
- No se pudo abrir en Word para revisar cómo se ve (Word no se deja automatizar en esta PC); sólo se
  comprobó que el XML es válido y que los 20 ejercicios salen en su lugar.

## 2026-10-25 (ecuaciones ax² + b = 0: se acepta la raíz sin simplificar)
- A pedido de Carmen, en los ejercicios de ecuaciones ax² + b = 0 con raíces imaginarias
  (`matematicas-3/tema-06-binomios-conjugados.html`) una respuesta como ±√18 i ahora se marca
  **correcta** aunque no esté simplificada. Antes decía "No es correcta, simplifica".
- Cuando la respuesta no está simplificada, junto al "¡Correcto!" aparece un consejo para dejarla en su
  forma más sencilla (±3√2 i). Siguen siendo incorrectas las respuestas sin i, con una sola raíz o con
  un valor equivocado. La instrucción de la página se ajustó a esto.

## 2026-10-25 (subtema Binomio al cuadrado y TCP: explicación, 2 videos y 200 ejercicios)
- Carmen pidió, en la sección de binomio al cuadrado y trinomio cuadrado perfecto (TCP) del Tema 6, 100
  ejercicios de cada tema (10 al azar cada vez), una explicación breve de su importancia y un video por
  tema. Se creó la página `matematicas-3/tema-06-binomio-al-cuadrado-y-tcp.html` y el bloque "Binomio al
  cuadrado y TCP" de `tema-06-productos-notables-y-factorizacion.html` ya no dice "Próximamente": enlaza a
  esa página ("Ver subtema →").
- La página trae: "¿Por qué es importante?" (ahorra tiempo y errores, sirve para factorizar y resolver
  ecuaciones, prepara completar el cuadrado, y la figura del cuadrado de lado a + b); luego "Binomio al
  cuadrado" (explicación, video y ejercicios) y "Trinomio cuadrado perfecto" (explicación, cómo reconocerlo,
  video y ejercicios); al final la rúbrica con la matriz de niveles.
- **Ejercicios con revisión automática** (mismo estilo de los de binomios conjugados, con botones ², ³… y
  fracciones apiladas): banco de 100 binomios al cuadrado para desarrollar (el alumno escribe el trinomio,
  sin paréntesis) y banco de 100 TCP para factorizar (acepta (a ± b)^2 o (a ± b)(a ± b)). Los dos bancos
  van de menor a mayor dificultad: letra ± número, con coeficiente, dos letras, potencias, primer término
  negativo (sólo al desarrollar), varias letras, fracciones y decimales. La respuesta correcta y los
  mensajes de error (olvida el doble producto, signo del término de en medio, signo del binomio…) salen
  del cálculo, no de respuestas escritas a mano. Los bancos son listas de binomios dentro de la página.
- **Videos** (≈3 min, estilo Compás, con la música de siempre): `materiales/tema-06-binomio-al-cuadrado.mp4`
  (qué es, por qué (a + b)² no es a² + b², la figura del cuadrado de lado a + b, la regla, 3 ejemplos con
  comprobación, errores comunes, "Ahora tú" y repaso) y `materiales/tema-06-trinomio-cuadrado-perfecto.mp4`
  (qué es un TCP, cómo reconocerlo, los pasos, 3 ejemplos, un trinomio que no es TCP, errores comunes,
  "Ahora tú" y repaso), con su portada. Generadores en `materiales-fuente/generar-video-binomio-al-cuadrado.html`
  y `generar-video-trinomio-cuadrado-perfecto.html` (misma plantilla que los demás).
- Rúbrica del subtema: actividad "binomioscuad" en `materiales-fuente/rubricas-por-actividad.json`
  (Comunicación, Representación algebraica y Argumentación; Niveles 1 a 5 y nota del Nivel 0, con "Qué observar" de
  esta actividad). Se regeneró la guía en Word `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx`.

## 2026-10-25 (el video "de la ecuación general a la ordinaria" pasa a Matemáticas 2)
- A pedido de Carmen, el video de pasar de la ecuación general (Ax + By + C = 0) a la ordinaria (y = mx + b) ya
  no está en Matemáticas 3 (método gráfico): se movió a Matemáticas 2, en el subtema "Ecuación general de la
  recta" del Tema 4. Archivos: `matematicas-2/materiales/tema-04-general-a-ordinaria.mp4` y su portada (antes
  estaban en `matematicas-3/materiales/tema-01-general-a-ordinaria…`).
- Matemáticas 2 tiene ahora la página `matematicas-2/tema-04-ecuacion-general-de-la-recta.html` (con el video y,
  por ahora, "Próximamente" para el resto), enlazada desde el bloque "Ecuación general de la recta" de
  `tema-04-la-recta.html`. Esa página trae una liga para volver al método gráfico de Matemáticas 3.
- En `matematicas-3/tema-01-grafico.html` el lugar del video quedó con "Conocimiento previo · ¿Ya se te olvidó?" y la
  liga "da clic aquí para repasarlo", que lleva directo al video en Matemáticas 2.

## 2026-10-25 (video de binomio al cuadrado, más concreto)
- A pedido de Carmen, el video `matematicas-3/materiales/tema-06-binomio-al-cuadrado.mp4` ya no muestra el
  desarrollo del producto término a término: se quitó la escena "Multiplica término a término" y la escena de la
  figura del cuadrado de lado a + b. Ahora, después de decir qué es un binomio al cuadrado, va directo a la
  regla (a ± b)² = a² ± 2ab + b², con 3 ejemplos, errores comunes, "Ahora tú" y repaso. Dura 3:02 (antes 3:24).
- La figura del cuadrado sigue en la explicación escrita de la página. Generador actualizado en
  `materiales-fuente/generar-video-binomio-al-cuadrado.html`.

## 2026-10-25 (ejercicios de TCP: "sí es / no es un TCP" + Serie 1 de TCP en Word)
- A pedido de Carmen, en los ejercicios de trinomio cuadrado perfecto de `matematicas-3/tema-06-binomio-al-cuadrado-y-tcp.html`
  ahora hay trinomios que **no** son un TCP. Cada tarjeta tiene dos botones, "Sí es un TCP" y "No es un TCP". Si el
  alumno dice que no lo es y tiene razón, la página explica por qué. **Sólo si dice que sí lo es (y lo es)** aparece el
  cuadro para factorizar. Si se equivoca al decidir, ve la respuesta correcta y la razón.
- El banco de 100 quedó con **80 TCP y 20 que no lo son**, repartidos en todos los niveles (letra ± número, coeficientes,
  dos letras, potencias, varias letras, fracciones, decimales). Cada "no TCP" falla por una razón y la página la calcula
  sola: el primer o el último término no es cuadrado perfecto, o el doble producto 2ab no coincide con el término de en
  medio (la página revisa al cargar que ninguno de los 20 sea en realidad un TCP).
- **Serie 1 de TCP en Word** (20 ejercicios, 14 TCP y 6 que no lo son, para evaluar): `Escritorio\IEMS\Matemàticas III\Productos notables\
  Trinomio cuadrado perfecto\Serie-1-trinomio-cuadrado-perfecto.docx` (no está en el sitio). Mismo formato de sus series:
  título, Estudiante / Fecha / Grupo, propósito, instrucciones a) a d) (raíces, doble producto 2ab, decir si es o no es un
  TCP y por qué, y factorizar sólo si lo es y comprobarlo), tabla de 20 trinomios en dos bloques con ecuaciones de Word y
  la rúbrica con la matriz de niveles (Comunicación, Representación algebraica y Argumentación), en hoja horizontal.
- Fuente y generador: `materiales-fuente/rubricas-por-actividad.json` (bloque y actividad "serie1tcp", con las respuestas)
  y `generar-serie-binomio-cuadrado.ps1` (ahora también hace series de trinomios con "tipo": "trinomio"; con 3 o más
  incisos las filas de la tabla son un poco más bajas para que quepa en la primera hoja). La guía en Word para evaluar se
  regeneró e incluye esta serie.
- No se pudo abrir en Word para revisar el aspecto (sólo se comprobó que el XML es válido). La Serie 2 de binomio al
  cuadrado estaba abierta en Word, así que no se regeneró; si su tabla se pasa a una segunda hoja, hay que bajar la altura
  de las filas como en esta serie.

## 2026-10-25 (video de TCP: ejemplos sin "comprueba multiplicando")
- A pedido de Carmen, en los tres ejemplos del video `matematicas-3/materiales/tema-06-trinomio-cuadrado-perfecto.mp4` se
  quitó la fila "Comprueba multiplicando" (por ejemplo (x + 6)(x + 6) = x² + 12x + 36). Cada ejemplo termina en el
  paso 4, con el binomio al cuadrado, como en "Ahora tú". El video dura 3:03 (antes 3:20). Generador actualizado en
  `materiales-fuente/generar-video-trinomio-cuadrado-perfecto.html`.

## 2026-10-25 (subtítulos de sección más visibles en todo el sitio)
- A pedido de Carmen, los subtítulos de sección que eran una etiqueta pequeña en mayúsculas (por ejemplo "TRINOMIO CUADRADO
  PERFECTO (TCP): CÓMO SE FACTORIZA") y se perdían en el texto ahora son un **título con línea verde-lima debajo**: tipografía
  Outfit, verde bosque, sin mayúsculas, un poco más grande y con más espacio arriba. Se cambió una sola regla (`.section-label`)
  en `assets/style.css`, así que aplica a las ~160 etiquetas de las 49 páginas del sitio (portada, temarios, temas y subtemas).

## 2026-10-25 (el video de general a ordinaria, como tema nuevo de la recta en Matemáticas 2)
- A pedido de Carmen, en `matematicas-2/tema-04-la-recta.html` el video aparece ahora como un **tema nuevo**, "De la ecuación
  general a la ordinaria", justo después de "Ecuación general de la recta" (que vuelve a decir "Próximamente"). La página del
  video se renombró a `matematicas-2/tema-04-general-a-ordinaria.html` (antes `tema-04-ecuacion-general-de-la-recta.html`).
- En el método gráfico de Matemáticas 3 se dejó el repaso, ahora con el mismo estilo del recuadro "Repaso" de arriba (centrado,
  con botón): "¿Ya se te olvidó cómo pasar la ecuación general a la ordinaria? Lo viste en Matemáticas 2." y el botón
  "Ver el video en Matemáticas 2 →", que lleva directo al video.

## 2026-10-25 (se quita la liga de regreso en la página del video de Matemáticas 2)
- A pedido de Carmen, en `matematicas-2/tema-04-general-a-ordinaria.html` se quitó el recuadro "Más contenido" (versión anterior)
  y la liga "← Volver al método gráfico (Matemáticas 3)". La página queda sólo con el video y su descripción.

## 2026-10-25 (el video vuelve a "Ecuación general de la recta" y se quita el bloque extra)
- A pedido de Carmen, el contenido del bloque "De la ecuación general a la ordinaria" (el video) se pasó al bloque
  "Ecuación general de la recta" de `matematicas-2/tema-04-la-recta.html`, y el bloque "De la ecuación general a la
  ordinaria" se quitó del menú. La página se llama otra vez `matematicas-2/tema-04-ecuacion-general-de-la-recta.html`
  (título "Ecuación general de la recta"); el video sigue siendo `materiales/tema-04-general-a-ordinaria.mp4`.
- El botón "Ver el video en Matemáticas 2 →" del repaso en el método gráfico (Matemáticas 3) apunta a esa página.

## 2026-10-25 (la animación de pendiente y ordenada pasa a Matemáticas 2)
- A pedido de Carmen, la página "Cómo graficar una recta con la pendiente y la ordenada al origen" (con la animación interactiva) se
  movió de Matemáticas 3 a Matemáticas 2, como un bloque nuevo de la sección de la recta: **"Ecuación ordinaria de la recta y su
  gráfica"** (`matematicas-2/tema-04-ecuacion-ordinaria-y-grafica.html`, antes `matematicas-3/tema-01-pendiente-ordenada.html`).
  Se adaptó el encabezado ("Matemáticas 2 · Tema 4 · Subtema"), el texto de entrada y el "← Tema 4"; se quitó la liga "Volver a
  Método gráfico". El bloque aparece en el menú de `tema-04-la-recta.html` después de "Ecuación general de la recta".
- En el método gráfico de Matemáticas 3 quedó el cuadrito "Repaso" (¿Necesitas repasar cómo graficar una recta con la pendiente y la
  ordenada al origen? Lo viste en Matemáticas 2) con el botón "Practicar con la animación interactiva →", que ahora lleva a la página
  de Matemáticas 2.

## 2026-10-25 (se quita "Materiales y tareas" de Sistemas de ecuaciones simultáneas)
- A pedido de Carmen, en `matematicas-3/tema-01-sistemas-de-ecuaciones-simultaneas.html` se quitó la sección "Materiales y tareas"
  (el cuadro "Materiales: Próximamente: apuntes, presentaciones y ejercicios"). La página termina con los métodos Gráfico y Cramer.

## 2026-10-25 (el tema "Ecuación ordinaria de la recta y su gráfica" aparece en el temario de Matemáticas 2, con su video)
- Carmen no veía el tema nuevo en el temario de Matemáticas 2: faltaba en la lista de subtemas de `matematicas-2/index.html`
  (la fila "Geometría analítica: la recta"). Se agregó el chip **"Ecuación ordinaria de la recta y su gráfica"** después de
  "Ecuación general de la recta".
- El video "de la ecuación general a la ordinaria" se pasó a esa página (`matematicas-2/tema-04-ecuacion-ordinaria-y-grafica.html`),
  antes de la animación interactiva. La página de "Ecuación general de la recta" (sólo tenía el video) se eliminó y su bloque
  en `tema-04-la-recta.html` vuelve a decir "Próximamente". El bloque de la ecuación ordinaria dice ahora que trae el video y la
  animación interactiva.
- En el método gráfico de Matemáticas 3, los dos recuadros de repaso (animación y video) apuntan a la página de la ecuación
  ordinaria de Matemáticas 2 (el del video, directo a la sección del video).

## 2026-10-25 (el video vuelve a "Ecuación general de la recta"; la ordinaria se queda con la animación)
- A pedido de Carmen: son dos cosas distintas. **Ecuación general de la recta** (`matematicas-2/tema-04-ecuacion-general-de-la-recta.html`)
  tiene otra vez el video que muestra cómo se transforma la ecuación general a la ordinaria para después graficar.
  **Ecuación ordinaria de la recta y su gráfica** (`tema-04-ecuacion-ordinaria-y-grafica.html`) tiene sólo la animación de cómo se grafica
  una recta dadas la pendiente y la ordenada. Los dos temas aparecen en el temario de Matemáticas 2 (lista de la recta y bloques de
  `tema-04-la-recta.html`).
- En el método gráfico de Matemáticas 3: el repaso de la animación lleva a la ecuación ordinaria y el del video, a la ecuación general.

## 2026-10-25 (se quitan "Materiales" y "Tareas" de los temarios de los cursos)
- A pedido de Carmen, se quitaron los cuadros "Materiales: Próximamente: apuntes, presentaciones y ejercicios" y "Tareas: Próximamente:
  tareas y fechas de entrega" de los temarios (páginas de inicio) de **Matemáticas 1 y 2** (sección "Curso" completa) y de **Matemáticas
  4, Matemáticas 5 y Probabilidad y Estadística** (quedó el cuadro "Temario"). Matemáticas 3 ya no los tenía.
- Las páginas de cada tema (por ejemplo `tema-04-la-recta.html`) siguen teniendo su sección "Materiales y tareas" con esos mismos
  cuadros; no se tocaron.

## 2026-10-25 (orden de los temas de la ecuación de la recta en Matemáticas 2)
- A pedido de Carmen se invirtió el orden: ahora va primero "Ecuación ordinaria de la recta y su gráfica" y después "Ecuación general de la
  recta", tanto en la lista de subtemas del temario (`matematicas-2/index.html`) como en los bloques de `tema-04-la-recta.html`.

## 2026-10-25 (se quita "Materiales y tareas" de Geometría analítica: la recta)
- A pedido de Carmen, en `matematicas-2/tema-04-la-recta.html` se quitó la sección "Materiales y tareas" (los cuadros "Materiales" y
  "Tarea" con "Próximamente"). La página termina con la lista de subtemas.

## 2026-10-25 (video del método gráfico con los 5 pasos)
- A pedido de Carmen se hizo el video `matematicas-3/materiales/tema-01-metodo-grafico.mp4` (3:35, con portada) y se puso en
  `matematicas-3/tema-01-grafico.html`, justo después del "Procedimiento" y antes del "Ejemplo resuelto".
- Sigue los 5 pasos del Procedimiento de la página: (1) observar las ecuaciones y ponerlas en la forma y = mx + b, (2) graficar cada recta
  con m y b (y una escala si hace falta), (3) determinar con la gráfica si hay solución única, ninguna o infinitas, (4) si es única,
  leer la coordenada de intersección y (5) comprobar en las dos ecuaciones.
- Contenido: los tres casos con dibujos (se cruzan / coincidentes / paralelas), los 5 pasos, **Ejemplo 1** (el de la página: 2x − y = 5 y
  3x + 2y = 4, solución (2, −1), con las gráficas trazadas paso a paso y la comprobación), **Ejemplo 2** (2x − y = 1 y 4x − 2y = 6:
  paralelas, no tiene solución), **Ejemplo 3** (x + y = 3 y 2x + 2y = 6: coincidentes, infinitas soluciones), errores comunes, "Ahora tú"
  (x + y = 5 y x − y = 1, solución (3, 2)) y repaso.
- Generador: `materiales-fuente/generar-video-metodo-grafico.html` (misma plantilla de los demás videos).

## 2026-10-25 (video del método gráfico: la comprobación en dos columnas)
- A pedido de Carmen, en el Ejemplo 1 del video `matematicas-3/materiales/tema-01-metodo-grafico.mp4` el Paso 5 (comprobación) se ve
  como en la página: dos columnas, "Ecuación 1" y "Ecuación 2", cada una con la ecuación, la sustitución, la operación y el
  resultado con ✓ (5 = 5 ✓ y 4 = 4 ✓), que aparecen renglón por renglón. Se quitó la frase final de esa escena. Dura igual (3:35).

## 2026-10-25 (aplicación interactiva de f(x) = (x − h)²)
- A pedido de Carmen se hizo una aplicación como la de f(x) = ax² + b, pero sólo para ver qué pasa con el parámetro **h** en
  f(x) = (x − h)². Está en la página nueva `matematicas-3/tema-05-x-menos-h-cuadrada.html`, enlazada desde el bloque
  "f(x) = (x − h)²" de `tema-05-funciones-cuadraticas.html` (que antes decía "Próximamente").
- **Explicación:** qué hace h (h > 0 mueve la parábola a la derecha; h < 0, a la izquierda; h = 0 no la mueve), que sólo la mueve hacia
  los lados (misma forma, siempre abre hacia arriba), vértice V(h, 0), eje de simetría x = h y raíz única x = h (repetida); un apartado
  "¿Por qué parece al revés?" (el paréntesis vale 0 en x = h; (x + 5)² = (x − (−5))²) y un recuadro "Para recordar".
- **Aplicación:** se escribe h (entero, fracción o decimal, entre −5 y 5) y se oprime "Graficar" (o uno de 8 botones rápidos). Muestra la
  parábola azul punteada x² como referencia, flechas horizontales de cada punto de x² a su nueva posición, la parábola verde
  (x − h)², los puntos con sus coordenadas (fracciones apiladas), el vértice V(h, 0) y un rombo en la raíz. Debajo, un cuadro dice
  en palabras qué pasó con h (dirección del movimiento, la ecuación escrita con el signo correcto, vértice, forma y raíz).
  La parábola se mueve con una pequeña animación.
- Las demás parábolas de ese tema (a(x − h)², a(x − h)² + b…) siguen en "Próximamente".

## 2026-10-25 (se quita "Materiales y tareas" de Funciones cuadráticas)
- A pedido de Carmen, en `matematicas-3/tema-05-funciones-cuadraticas.html` se quitó la sección "Materiales y tareas" (el cuadro
  "Materiales" con la descarga "Clase 8. Funciones cuadráticas (PDF)" y el cuadro "Tarea"). El archivo
  `matematicas-3/materiales/clase-08-funciones-cuadraticas.pdf` sigue guardado en el repositorio, pero ya no tiene liga en el sitio.

## 2026-10-25 (título "En f(x) = (x − h)²" en minúsculas)
- A pedido de Carmen, el encabezado del recuadro "Para recordar" de `matematicas-3/tema-05-x-menos-h-cuadrada.html` ("En f(x) = (x − h)²")
  ya no sale todo en mayúsculas (se le puso la clase `no-caps`), para que se lea bien la fórmula.

## 2026-10-25 (la aplicación de f(x) = (x − h)² muestra el corte con el eje y)
- A pedido de Carmen, la aplicación de `matematicas-3/tema-05-x-menos-h-cuadrada.html` ahora marca el punto donde la parábola corta al
  eje y, **(0, h²)**, con un cuadro naranja y su etiqueta (con fracciones apiladas si h es fracción). Con h = 0 ese punto es el vértice.
- Como h² puede llegar a 25, la escala del eje y se ajusta sola (1, 2 o 3 unidades por cuadrito) para que el punto siempre se vea; la nota
  de debajo dice cuántas unidades vale cada cuadrito. En el cuadro de texto se agregó "Corte con el eje y" con la cuenta
  f(0) = (0 − h)² = h², y en la explicación y en "Para recordar" se agregó que corta al eje y en (0, h²).

## 2026-10-25 (la aplicación de f(x) = (x − h)² muestra la escala cuando h es racional)
- A pedido de Carmen, cuando h es una fracción (o decimal) la aplicación de `matematicas-3/tema-05-x-menos-h-cuadrada.html` divide cada
  cuadrito del eje x en D partes iguales (D = denominador de h) con líneas finas, y para D = 2 o 3 marca las fracciones en el eje
  (±1/2, 3/2…; ±1/3, 2/3…). La nota de debajo dice "cada cuadrito = 1 unidad, dividido en D partes iguales (cada línea fina = 1/D)", y el
  cuadro de texto agrega "Escala" con cómo ubicar x = h (por ejemplo, para 5/2: avanza 2 cuadritos completos y luego 1 de las 2 partes
  del siguiente).
- Ahora h puede ser una fracción con denominador de 2 a 10 (antes, hasta 99), para que la rejilla fina se pueda leer; con otro
  denominador la página pide usar una fracción como 1/2, 3/4 o 5/3.

## 2026-10-25 (100 ejercicios de f(x) = a(x − h)², con trinomios cuadrados perfectos)
- A pedido de Carmen, `matematicas-3/tema-05-x-menos-h-cuadrada.html` tiene al final la sección "Ejercicios: analiza f(x) = a(x − h)²":
  un banco de **100 ejercicios** de los que se toman **10 al azar** cada vez (botón "Otros 10 ejercicios"), con revisión automática.
- Mezcla (de menor a mayor dificultad): 24 funciones **factorizadas** con h entero ((x − 3)², −(x + 2)²…), 28 **trinomios cuadrados perfectos**
  con h entero (x² − 6x + 9, −x² + 4x − 4…), 22 factorizadas con h fraccionario y 26 trinomios con h fraccionario (medios, tercios, cuartos y
  quintos). La mitad lleva signo menos delante (a = −1), para que "hacia dónde abre" y "máximo o mínimo" no siempre tengan la misma respuesta.
- Preguntas: en los trinomios, primero **factorizar** (escribir el binomio al cuadrado, p. ej. (x − 3)^2 o −(x + 2)^2; se aceptan los
  signos − y ^ o ²) y de ahí hallar h; después, en todos: ¿hacia dónde abre?, ¿máximo o mínimo?, ¿dónde está el vértice V(h, 0)? (dos
  casillas) y ¿dónde corta al eje y, (0, a·h²)? Cada ejercicio cuenta si todo está bien; si no, la página dice cuántas lleva bien y explica
  cada error (cómo se factoriza el TCP, el signo de a, el vértice con (x + k) = (x − (−k)), el corte f(0)).
- Los números pueden escribirse como enteros, fracciones o decimales. Se revisó con 140 tarjetas de prueba (todas correctas) y los 100
  ejercicios son distintos.

## 2026-10-25 (la aplicación y los ejercicios pasan a f(x) = a(x − h)²)
- A pedido de Carmen se quitó el subtema "f(x) = (x − h)²" del temario de Matemáticas 3 (chip de `matematicas-3/index.html`) y de la lista del
  Tema 5 (`tema-05-funciones-cuadraticas.html`). Todo lo que se había hecho para él (explicación, aplicación interactiva de h con corte con
  el eje y y escala racional, y los 100 ejercicios) quedó en el subtema **f(x) = a(x − h)²**.
- La página se renombró `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` (antes `tema-05-x-menos-h-cuadrada.html`), con título y
  encabezado "La función f(x) = a(x − h)²" y un párrafo de entrada: a decide hacia dónde abre y qué tan abierta es; h la mueve hacia los
  lados; para ver bien qué hace h se toma primero a = 1. Los demás subtemas siguen igual.

## 2026-10-25 (explicación de cómo se factoriza, más clara)
- A pedido de Carmen, en los ejercicios de `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` la explicación que sale cuando el alumno se
  equivoca al factorizar un trinomio cuadrado perfecto no se entendía. Ahora es "Cómo se factoriza:" en pasos cortos: (si hay un signo menos
  adelante, se saca como factor común), raíz del primer término, raíz del último término, doble producto comparado con el término de en
  medio, el signo de ese término como signo del binomio, y al final "Respuesta:" con la función factorizada.

## 2026-10-25 (botones para escribir en los ejercicios de f(x) = a(x − h)²)
- A pedido de Carmen: en los ejercicios de `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` no había cómo escribir el binomio al cuadrado
  (el teclado del celular o la tableta no tiene fácil el ^). Ahora, debajo de la casilla de la función factorizada hay botones
  ( ) x ² + − , y debajo del vértice y del corte con el eje y hay botones − y / (se escribe en la casilla donde se esté escribiendo). Se
  sigue aceptando ^2 con el teclado. Las instrucciones lo mencionan. Se probó tecleando sólo con los botones (6 trinomios, todos correctos).

## 2026-10-25 (la aplicación ahora es f(x) = a(x − h)², con casilla para a)
- A pedido de Carmen, la aplicación de `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` tiene ahora **dos casillas, a y h** (con botones
  rápidos como a = 2, h = 1 o a = −1/2, h = 5/2), y el título que se ve arriba de la gráfica es f(x) = a(x − h)² con los valores elegidos
  (por ejemplo f(x) = −2(x + 1)²). a puede ser un entero, fracción o decimal entre −50 y 50, distinto de 0; h sigue entre −5 y 5.
- La gráfica muestra cómo la parábola azul punteada x² se convierte en la verde: primero a la estira o la voltea (flechas verticales claras) y
  luego h la mueve hacia los lados (flechas con punta). Con a < 0 la ventana baja para que se vea la parábola completa (máximo en el
  vértice); la escala del eje y se ajusta sola (1, 2, 3, 5, 10, 20 o 50 unidades por cuadrito). Se sigue marcando el vértice V(h, 0), la raíz,
  el corte con el eje y, **(0, a·h²)**, y la escala del eje x cuando h es racional.
- El cuadro de texto explica a (hacia dónde abre, máximo o mínimo, delgada o gorda), h, vértice, eje de simetría, raíz y el corte con el eje y
  con la cuenta f(0) = a(0 − h)². Se actualizaron las instrucciones, el párrafo de entrada y "Para recordar".
- El título de la sección de ejercicios ahora dice "Ejercicios: analiza f(x) = a(x − h)² cuando a = 1 o a = −1".

## 2026-10-25 (segunda serie de 100 ejercicios de f(x) = a(x − h)², con a distinta de 1 y −1)
- A pedido de Carmen, `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` tiene una **segunda serie de 100 ejercicios** (10 al azar cada vez)
  "Ejercicios: analiza f(x) = a(x − h)² con otros valores de a", justo después de la serie de a = 1 y a = −1. Aquí la función siempre viene
  **factorizada** (no hay trinomio para factorizar), con a entero o fraccionario, positivo o negativo (2, −3, 1/2, −2/3, 3/2…), nunca 1 ni −1,
  y h entero o fraccionario distinto de 0. 50 abren hacia arriba y 50 hacia abajo; 66 son flacas (|a| > 1) y 34 gordas (|a| < 1).
- Siete preguntas: (1) hacia dónde abre, (2) máximo o mínimo, (3) **¿es gorda o flaca?** (pedido después por Carmen), (4) vértice V(h, 0),
  (5) **desarrolla el binomio** (x − h)² con la regla, (6) **multiplícalo por a** para obtener f(x) desarrollada y (7) dónde corta al eje y
  (el término sin x). Con botones para escribir x, ², signos y fracciones. Si hay errores, explica cada uno (por ejemplo "te faltó el doble
  producto" o "todavía falta multiplicar por a") y muestra los pasos con las cuentas.
- La serie de a = 1 y a = −1 no tiene la pregunta de gorda o flaca (siempre sería "igual que x²"). Se probó con 140 tarjetas (todas correctas).

## 2026-10-25 (rúbrica de f(x) = a(x − h)²)
- A pedido de Carmen, `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` tiene al final "Rúbrica · f(x) = a(x − h)²", **plegada** ("Ver rúbrica
  por competencias": el lector la despliega si quiere verla). Usa la matriz de niveles (Niveles 1 a 5 y nota del Nivel 0) con cuatro
  competencias: Comunicación, Representación geométrica, Representación algebraica y Argumentación, cada una con "Qué observar" y lo que se
  ve en cada nivel en esta actividad (aplicación y las dos series de ejercicios: abre, máximo o mínimo, gorda o flaca, vértice, factorizar,
  desarrollar el binomio, multiplicar por a y corte con el eje y).
- Fuente: actividad "axhcuad" en `materiales-fuente/rubricas-por-actividad.json`; se generó con `generar-rubricas.ps1`, que también regeneró la guía
  en Word `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx` (incluye esta actividad con evidencia por revisar y errores típicos).

## 2026-10-30 (raíces: valor y clasificación en los ejercicios de f(x) = a(x − h)²)
- A pedido de Carmen, las **dos series de ejercicios** de `matematicas-3/tema-05-a-x-menos-h-cuadrada.html` (a = 1 o −1, y otros valores de a)
  preguntan ahora también por las **raíces de la curva**: (1) **su valor**, con dos casillas x₁ y x₂ (en esta función las dos son iguales a h), y
  (2) **su clasificación**: reales y diferentes, reales y repetidas o imaginarias (la respuesta es siempre "reales y repetidas", porque el vértice
  está sobre el eje x). Van después del vértice y antes del corte con el eje y; la serie 1 pasa de 4–5 a 6–7 preguntas y la serie 2 de 7 a 9
  (se renumeraron los pasos). Si hay errores, explica cómo salen las raíces (a(x − h)² = 0 → x − h = 0) y por qué son repetidas y no
  diferentes ni imaginarias.
- Se actualizaron las instrucciones de ambas series, "Para recordar" (x₁ = x₂ = h, reales y repetidas) y la rúbrica (`rubricas-por-actividad.json`,
  actividad "axhcuad": qué observar y errores típicos de las raíces); se regeneró la guía en Word `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx`.
- Se probó con 120 tarjetas de la serie 1 y 100 de la serie 2 (respuestas correctas y con errores en las raíces).
- Entre las instrucciones y las tarjetas de la primera serie de ejercicios de `tema-05-a-x-menos-h-cuadrada.html` hay un recuadro "Repaso" con un
  botón a `tema-06-binomio-al-cuadrado-y-tcp.html`, para quien ya olvidó cómo factorizar un trinomio cuadrado perfecto o desarrollar un binomio al cuadrado.

## 2026-10-30 (raíces en los ejercicios de binomio al cuadrado y TCP)
- A pedido de Carmen, en `matematicas-3/tema-06-binomio-al-cuadrado-y-tcp.html` la explicación de por qué **no** es un TCP ya no dice sólo
  "el último término no es un cuadrado perfecto": ahora saca la raíz de cada extremo, **aunque sea con radical** (√(10y²) = √10 y), calcula el
  doble producto (2√10 xy) y lo compara con el término de en medio (6xy). Lo que decide es el doble producto, no que la raíz sea exacta. Se agregó
  esa aclaración (con el ejemplo x² − 6xy + 10y²) en la explicación del TCP. El ejercicio 2a² + 8a + 8 salió del banco, porque con radicales sí es un
  TCP: (√2 a + 2√2)²; en su lugar quedó 2a² + 8a + 9.
- **Dos series nuevas de ejercicios con raíces en el segundo término** (10 al azar cada vez): "binomio al cuadrado con raíces" (85 ejercicios:
  (x + √5)², (x − 2√3)², (2x + 3√2)², (√2x + 3)², (a − √3 b)²…, con la ayuda (√n)² = n y (k√n)² = k² · n) y "trinomio cuadrado perfecto con raíces"
  (100 ejercicios, 85 que sí son TCP, como x² + 2√5x + 5, y 15 que no, como x² + 3√5x + 5). Botón √ debajo de cada cuadro.
- `assets/practica-algebra.js` ahora lee raíces (√5, √(12), sqrt(3), 2√5x) y las simplifica (√20 = 2√5; acepta √2, √3, √5, √7, √11 y √13 y sus
  productos). También se subió un poco el interlineado de las soluciones (`.sol`) para que se vean bien las barras de las raíces.
- Se actualizó la rúbrica (`rubricas-por-actividad.json`, "binomioscuad") y la guía en Word. Se probaron ida y vuelta las 4 series (más de 600 tarjetas).

## 2026-10-30 (nuevo subtema: completar el trinomio cuadrado perfecto)
- A pedido de Carmen, se agregó el tema **completar trinomios cuadrados perfectos** en la sección "Binomio factor común y trinomio de la forma
  x² + bx + c" del Tema 6. Es una página nueva, `matematicas-3/tema-06-trinomio-x2-bx-c.html`, enlazada ("Ver subtema →") desde el bloque de esa
  sección en `tema-06-productos-notables-y-factorizacion.html`. El resto de la sección (binomio factor común y factorizar x² + bx + c) sigue "Próximamente".
- La página tiene: un recuadro de **Repaso** que enlaza a "Binomio al cuadrado y TCP"; qué significa completar, con la figura del cuadrado de lado
  x + 3 al que le falta la esquina (9); los pasos (b, b ÷ 2, (b ÷ 2)², factorizar) con fracciones apiladas; cuatro ejemplos (b = 8, −10, 5 y −1); los
  errores comunes; y un ejemplo de para qué sirve (x² + 6x = 7).
- **Dos series de ejercicios con revisión automática** (10 al azar cada vez): (1) "falta el último término" (banco de 100: b par, negativo, impar,
  fracción y decimal; 3 pasos: b ÷ 2, el término que falta y la factorización) y (2) "falta el término de en medio" (banco de 50: raíz del último
  término, el término de en medio, con las dos respuestas posibles + o −, y la factorización con el signo elegido). Explica cada error (por ejemplo "hay
  que elevar al cuadrado b ÷ 2, no b" o "revisa el signo del binomio"). Se probó con 250 tarjetas de cada serie.
- Rúbrica por competencias (plegada) al final de la página, actividad "completartcp" en `rubricas-por-actividad.json`; se regeneró la guía en Word.

## 2026-10-30 (ajuste: las raíces van mezcladas en el banco de TCP, no en binomios al cuadrado)
- A pedido de Carmen, en `matematicas-3/tema-06-binomio-al-cuadrado-y-tcp.html` se **quitó** la serie "binomio al cuadrado con raíces": la sección de
  binomio al cuadrado quedó como antes (banco de 100, sin raíces).
- Los ejercicios de **TCP con raíces** ya no son una sección aparte: se **mezclaron con el banco de 100 de TCP**, que ahora tiene **200 ejercicios**
  (los 100 de siempre y, al final del banco, 100 con raíces: 85 que sí son TCP y 15 que no). Salen 10 al azar de los 200, así que en cada tanda
  puede haber ejercicios con y sin raíces. El botón √ está en todos los cuadros de factorización de TCP.
- Se actualizaron las instrucciones del TCP, la rúbrica ("binomioscuad") y la guía en Word. Se probaron 400 tarjetas del banco mezclado.

## 2026-10-30 (nuevo subtema: factorizar trinomios de la forma x² + bx + c)
- A pedido de Carmen, se escribió el subtema de los trinomios x² + bx + c y cómo se factorizan, en una página nueva:
  `matematicas-3/tema-06-factorizar-x2-bx-c.html`. En el temario del Tema 6 (`tema-06-productos-notables-y-factorizacion.html`) el bloque
  "Binomio factor común y trinomio de la forma x² + bx + c" ahora tiene dos enlaces: "Completar el TCP →" y "Factorizar x² + bx + c →".
  La página de completar el TCP termina con un botón "Factorizar x² + bx + c →". "Binomio factor común" sigue "Próximamente".
- Contenido: qué es un trinomio x² + bx + c (b y c con su signo); de dónde sale (multiplicar (x + 3)(x + 4) y la regla
  (x + p)(x + q) = x² + (p + q)x + pq, con la figura del rectángulo de lados x + 4 y x + 3); al revés, cómo se factoriza (dos números con **producto c** y
  **suma b**, en 5 pasos) con la ayuda de los signos (c positivo: mismo signo que b; c negativo: signos diferentes, el mayor lleva el signo de b);
  cuatro ejemplos (x² + 7x + 12, x² − 9x + 20, x² + 2x − 15, x² − 5x − 14); casos especiales (p = q es un TCP, p = −q una diferencia de cuadrados y el
  trinomio que no se factoriza con enteros) y errores comunes.
- **100 ejercicios** con revisión automática (10 al azar cada vez): 85 que sí se factorizan (los dos números positivos, negativos, de signos diferentes y más
  grandes; también TCP y x² − 25) y 15 que no se factorizan con enteros. Primero se elige "Sí se factoriza" o "No se factoriza"; si sí, se escribe
  (x + p)(x + q) en cualquier orden. Si hay error, dice si falla el producto, la suma o los signos y muestra la lista de pares de números; si no se factoriza,
  muestra todos los pares y sus sumas. Se probó con 400 tarjetas.
- Rúbrica por competencias (plegada) al final de la página, actividad "factorizarxbc" en `rubricas-por-actividad.json`; se regeneró la guía en Word.
- Ajuste en `matematicas-3/tema-06-trinomio-x2-bx-c.html` (serie "falta el término de en medio"), a pedido de Carmen: ya no todos los ejercicios traen el signo más
  antes del espacio. **2 de cada 5 traen el signo menos escrito** (x² − ___ + 121) y los demás el más. Con el signo − ya escrito, el alumno escribe sólo el número
  con la letra (16x) y el trinomio queda x² − 16x + 64 = (x − 8)²; con el signo +, sigue habiendo dos respuestas posibles (16x o −16x). La revisión toma en cuenta
  el signo escrito (si pone −16x en el espacio con −, queda +16x y el binomio debe ser (x + 8)²). Se actualizaron las instrucciones y se probaron 300 tarjetas.

## 2026-10-30 (la sección x² + bx + c empieza con "Binomio factor común")
- A pedido de Carmen, la sección "Binomio factor común y trinomio de la forma x² + bx + c" del Tema 6 ahora **empieza con binomio factor común**. Se entendió como
  el producto de dos binomios que comparten un término, **(x + a)(x + b) = x² + (a + b)x + ab**, que es el producto que después se factoriza al revés. Es la
  página nueva `matematicas-3/tema-06-binomio-factor-comun.html`: qué es, la regla (con la figura del rectángulo y los 3 pasos), cuatro ejemplos con signos
  (x² + 7x + 12, x² − 7x + 10, x² + 4x − 12, x² − 5x − 24), casos especiales (números iguales → binomio al cuadrado; opuestos → binomios conjugados) y errores
  comunes, y "¿para qué sirve?" (factorizar al revés).
- **100 ejercicios** con revisión automática (10 al azar): multiplicar (x + a)(x + b) con los dos números positivos, los dos negativos, de signos diferentes, más
  grandes, iguales y opuestos. Si falla, dice si el error está en la suma (término de en medio), en el producto (último término), en un signo, si falta el
  término con x o si faltó reducir. Se probaron 400 tarjetas.
- El bloque del temario (`tema-06-productos-notables-y-factorizacion.html`) tiene ahora tres enlaces en orden: 1. Binomio factor común, 2. Completar el TCP,
  3. Factorizar x² + bx + c. La página de factorizar enlaza a la de binomio factor común y ésta termina con un botón a "Completar el TCP". Rúbrica nueva
  (actividad "binomiofactorcomun") y guía en Word regenerada.
- Si Carmen se refería a otro tema con "binomio factor común" (por ejemplo, sacar un binomio como factor común, a(x + y) + b(x + y)), hay que agregarlo.
- A pedido de Carmen, en `matematicas-3/tema-06-factorizar-x2-bx-c.html` el recuadro "Conocimiento previo" ahora manda **primero a "Binomio factor común"** (factorizar es
  deshacer la multiplicación (x + a)(x + b)) y después a "Completar el trinomio cuadrado perfecto", con el mismo orden que en el temario.
- A pedido de Carmen, en `matematicas-3/tema-06-binomio-factor-comun.html` la regla (x + a)(x + b) = x² + (a + b)x + ab ahora está en un **cuadro grande y muy llamativo**
  ("★ LA REGLA ★"): la fórmula en una franja verde-lima con cada parte de un color (x² verde oscuro, (a + b)x naranja, a · b azul), tres tarjetas con los pasos
  más simples (1. x² "la letra por la letra"; 2. SUMA "suma los dos números y ponle la x"; 3. PRODUCTO "multiplica los dos números, sin x"), el ejemplo
  (x + 3)(x + 4) con los mismos colores y la ayuda de signos (mismo signo → producto +, signos diferentes → producto −). Reemplaza la lista de pasos de antes.
  Los estilos (`.regla-box` y demás) están en `assets/style.css` para poder usarlos en otras reglas del sitio.
- Ajuste: a pedido de Carmen, el cuadro de la regla de `tema-06-binomio-factor-comun.html` quedó **más sencillo y con pocas palabras**: tres tarjetas "PASO 1", "PASO 2",
  "PASO 3" con lo que se escribe en cada una en grande (x² · (a + b)x · a · b) y una sola palabra debajo (letra · letra, suma, producto). Se quitó el texto largo de los
  signos: sólo quedan las dos etiquetas "mismo signo: +" y "signos diferentes: −". Se conservan la fórmula de colores y el ejemplo.

## 2026-10-30 (binomio factor común con exponentes y con fracciones)
- A pedido de Carmen, `matematicas-3/tema-06-binomio-factor-comun.html` tiene una sección nueva "Con exponentes y con fracciones": explica en dos líneas lo que cambia
  (xⁿ · xⁿ = x²ⁿ, el término de en medio lleva xⁿ, y la suma y el producto de fracciones) con un ejemplo de colores, (x² + 1/2)(x² + 1/3) = x⁴ + 5/6 x² + 1/6, y un
  **banco de 100 ejercicios** (10 al azar) donde la letra siempre tiene exponente distinto de 1 (2, 3, 4 o 5; letras x, y, a, m, n) y los números son fracciones
  (positivas, negativas, de signos diferentes; algunas con suma 0). La revisión explica si falla el exponente, la suma, el producto o un signo, o si falta reducir. Se probaron
  400 tarjetas (también con los términos en otro orden).
- Carmen vio el cuadro de la regla sin estilos (texto suelto): su navegador conservaba la hoja de estilos anterior (GitHub Pages la guarda hasta 10 minutos). Para evitarlo, esta
  página pide la hoja de estilos con una versión (`style.css?v=20261030c`); cuando se cambien estilos de una página nueva, conviene subir ese número. Las fracciones dentro de las
  etiquetas de color tienen más espacio.
- Se actualizó la rúbrica (actividad "binomiofactorcomun") y la guía en Word.
- A pedido de Carmen, se agregó un **recordatorio de las leyes de los signos** justo antes de los ejercicios en `tema-06-binomio-factor-comun.html` y en
  `tema-06-factorizar-x2-bx-c.html` (en las dos hay que decidir signos de números y de productos). Es un recuadro "Antes de empezar" en dos columnas: **Multiplicar** (+·+ = +, −·− = +,
  +·− = −, −·+ = −, con ejemplos) y **Sumar** (mismo signo: se suman y se deja el signo; signos diferentes: se restan y gana el número más grande), con un enlace a
  "Leyes de los signos" de Matemáticas 1 (`matematicas-1/leyes-de-los-signos.html`) para repasarlo con más detalle. Los estilos (`.signos-box`) están en `assets/style.css`;
  las dos páginas piden la hoja de estilos con la versión `?v=20261030d`.
- Ajuste al recordatorio de signos (a pedido de Carmen): la columna "Multiplicar" ahora es **"Multiplicar y dividir"**; cada fila muestra las dos operaciones, por ejemplo "(−) · (−) o (−) ÷ (−) = +", y los
  ejemplos incluyen divisiones ((−12) ÷ (−3) = 4 y 12 ÷ (−3) = −4 en binomio factor común; (−20) ÷ (−4) = 5 y 20 ÷ (−4) = −5 en factorizar x² + bx + c). Cada ejemplo va en su propia línea.
- A pedido de Carmen, en `tema-06-binomio-factor-comun.html` se **quitó la figura del rectángulo** ("Así se ve en un rectángulo"). Se ajustó la rúbrica de esa actividad: ya no tiene el criterio
  de Representación geométrica y no menciona la figura (se regeneró la guía en Word). La figura sigue en la página de factorizar x² + bx + c y en la de completar el TCP.
- Antes de la sección "Con exponentes y con fracciones" hay un recuadro **Repaso** con un botón a Matemáticas 2 ("Repasar operaciones con fracciones"), que lleva a
  `matematicas-2/tema-01-numeros-racionales.html`. **Pendiente:** el subtema "Operaciones" de ese tema todavía dice "Próximamente"; cuando Carmen comparta el contenido de operaciones con
  fracciones hay que escribirlo (y, si queda en una página propia, cambiar el enlace).
- A pedido de Carmen, en `matematicas-2/tema-01-numeros-racionales.html` se quitaron las etiquetas "Objetivo 1" y "Objetivo 1 y 2" de los subtemas Racionales y fracciones, Orden, Operaciones y
  Problemas (quedan sólo con "Próximamente: contenido de este subtema."). Las que dicen "Objetivo 2" en esa página no se tocaron. Otras páginas (por ejemplo los temas 1, 2 y 3 de Matemáticas 1) todavía
  tienen "Objetivo 1" / "Objetivo 1 y 2": no se cambiaron porque Carmen mostró sólo esta página.

## 2026-10-30 (nueva clase: operaciones con fracciones, Matemáticas 2)
- A pedido de Carmen se preparó la clase de **operaciones con fracciones** y se puso en su sección: Matemáticas 2 → Tema 1 "Números racionales" → subtema **Operaciones**
  (`matematicas-2/tema-01-numeros-racionales.html`, que ahora tiene el bloque "Operaciones" con "Ver clase →"). La clase es la página nueva
  `matematicas-2/tema-01-operaciones-con-fracciones.html`.
- Contenido: antes de empezar (fracciones equivalentes, simplificar, un entero como fracción); **Sumar y restar** en un cuadro de colores (mismo denominador; distinto denominador con
  Paso 1 mcm, Paso 2 convertir, Paso 3 operar y simplificar; ejemplos 1/2 + 1/3 = 5/6 y 3/4 − 1/6 = 7/12), las **barras de fracciones** que muestran 1/2 + 1/3 en sextos y cómo
  se encuentra el mcm; **Multiplicar** (arriba · arriba, abajo · abajo, simplificar; 2/3 · 3/4 = 1/2); **Dividir** (invertir la segunda, multiplicar, simplificar; 2/3 ÷ 4/5 = 5/6);
  errores comunes; y el recordatorio de las leyes de los signos (multiplicar y dividir / sumar y restar) para las fracciones negativas.
- **100 ejercicios** con revisión automática (10 al azar), de menor a mayor dificultad: sumas y restas con el mismo denominador, con un denominador múltiplo del otro y con
  denominadores distintos; multiplicaciones; divisiones; y 6 con signos negativos. Piden el resultado como fracción simplificada (si está bien pero sin simplificar, lo dice). Si falla, explica el
  error típico (sumar denominadores, no buscar el denominador común, no invertir al dividir, el signo) y muestra el procedimiento. Se probaron 400 tarjetas y 570 resultados contra un cálculo
  independiente.
- El botón de repaso de fracciones de `matematicas-3/tema-06-binomio-factor-comun.html` ahora lleva directo a esta clase. Rúbrica nueva (actividad "fraccionesops") y guía en Word regenerada.
- Estilos nuevos en `assets/style.css`: barras de fracciones (`.fbarras`, `.fbar`) y `.nota` dentro de los recuadros de ejemplo. Las fracciones de las explicaciones se escriben con `{n/d}` dentro de un
  elemento `.fx` (un script las convierte en fracciones apiladas).
- Pendiente (opcional): un video de la clase (como los de otras páginas) y la serie en Word.
- A pedido de Carmen, en `matematicas-2/tema-01-numeros-racionales.html` se quitó también la etiqueta "Objetivo 2" de los subtemas (Definición de racionales, Clasificación, Fracciones decimales y
  Jerarquía de operaciones): ya no hay etiquetas de objetivo en esa página. Las demás páginas de Matemáticas 1 y 2 conservan las suyas.
- A pedido de Carmen, en "Antes de empezar" de `matematicas-2/tema-01-operaciones-con-fracciones.html` hay un recuadro **Repaso** con un botón "Repasar mcm y MCD (Matemáticas 1) →"
  (MCD para simplificar, mcm para sumar y restar) que lleva a `matematicas-1/tema-06-divisibilidad.html`. **Pendiente:** en esa página el subtema "mcm y MCD" todavía dice "Próximamente";
  cuando Carmen comparta el contenido (o pida que se escriba) hay que preparar la clase de mcm y MCD (y, si queda en página propia, cambiar el enlace).
- A pedido de Carmen, en `matematicas-1/tema-06-divisibilidad.html` (Divisibilidad: Primos y compuestos, Múltiplos y divisores, Criterios de divisibilidad, mcm y MCD, Problemas con mcm y MCD y
  Algoritmo de Euclides) se quitó la etiqueta "Objetivo 2". Las demás páginas de Matemáticas 1 y 2 conservan las suyas.

## 2026-10-30 (se quita "Materiales y tareas" de las páginas de tema)
- A pedido de Carmen se quitó la sección **"Materiales y tareas"** (las tarjetas "Materiales: Próximamente…" y "Tarea: Próximamente…") de **20 páginas de tema**: 10 de Matemáticas 1
  (temas 1 a 10), 5 de Matemáticas 2 (temas 1, 2, 3, 5 y 6) y 5 de Matemáticas 3 (temas 2, 7, 8, 9 y 10).
- **No se tocaron** `matematicas-3/tema-03-valor-absoluto.html` y `matematicas-3/tema-04-funciones.html`, porque en "Materiales" tienen un PDF real de la clase
  ("Clase 5. Valor absoluto" y "Clase 6. Funciones"). Falta que Carmen decida qué hacer con esos dos (quitar sólo la tarjeta "Tarea: Próximamente" y dejar el PDF, o dejarlas como están).
- A pedido de Carmen, en `matematicas-2/tema-01-operaciones-con-fracciones.html` se quitó la explicación del mcm con listas de múltiplos y se puso en su lugar un cuadro "★ El mcm con números
  primos ★": Paso 1 descomponer cada denominador en primos, Paso 2 tomar cada primo con su mayor exponente, Paso 3 multiplicar. Ejemplo mcm(4, 6): 4 = 2², 6 = 2 · 3, mcm = 2² · 3 = 12, y cómo convertir
  3/4 = 9/12 y 1/6 = 2/12. Termina con el botón "Repasar mcm y MCD (Matemáticas 1)" (Divisibilidad). **Pendiente:** el subtema "mcm y MCD" de Matemáticas 1 todavía no está escrito.
  El texto de los pasos de las reglas se reduce un poco en pantallas muy angostas.

## 2026-10-30 (clase de mcm y MCD en Matemáticas 1, y casilla del MCD en los ejercicios de fracciones)
- A pedido de Carmen se **desarrolló el subtema "mcm y MCD"** de Matemáticas 1 (Tema 6, Divisibilidad): página nueva `matematicas-1/tema-06-mcm-y-mcd.html`, enlazada desde el bloque "mcm y MCD" de
  `matematicas-1/tema-06-divisibilidad.html` ("Ver clase →"). Todo se explica con la **descomposición en números primos**:
  antes de empezar (qué es un primo y la escalera de divisiones, 60 = 2² · 3 · 5); **MCD** (Paso 1 primos, Paso 2 los comunes con el menor exponente, Paso 3 multiplicar; MCD(12, 18) = 6);
  **mcm** (Paso 1 primos, Paso 2 todos con el mayor exponente, Paso 3 multiplicar; mcm(12, 18) = 36); una **tabla de exponentes** (el MCD es el menor de cada columna, azul, y el mcm el mayor, naranja);
  casos especiales (sin primos comunes: MCD = 1; uno múltiplo del otro) y la comprobación MCD · mcm = producto de los dos números; y para qué sirven (simplificar y sumar fracciones).
- **100 ejercicios** con revisión automática (10 al azar): 90 de dos números y 10 de tres, de menos a más difíciles. Cada uno pide la descomposición en primos de cada número (acepta 2^2 · 3, 2²*3, 2·2·3),
  el MCD y el mcm. Si falla: avisa si un factor no es primo, si el producto no da el número, si se intercambiaron MCD y mcm, si se multiplicaron los números en lugar de usar el mayor exponente, y muestra la solución
  con la tabla de primos. Se probaron 400 tarjetas. Rúbrica nueva (actividad "mcmmcd") y guía en Word regenerada. Los botones de repaso de las clases de fracciones (Matemáticas 2) ahora llevan a esta clase.
- En los ejercicios de `matematicas-2/tema-01-operaciones-con-fracciones.html`, cuando el resultado **se puede simplificar** (casi la mitad de los ejercicios) se pide además **cuánto vale el MCD** del numerador y el
  denominador del resultado sin simplificar (operando con el mcm y sin simplificar antes; también se acepta el MCD que sale al operar con el producto de los denominadores). Si falla, muestra la descomposición en primos
  y los factores comunes. Se probaron 400 tarjetas.
- Estilos nuevos en `assets/style.css`: `.escalera` y `.exp-table` (tabla de exponentes, compacta en teléfono).
- A pedido de Carmen, en `matematicas-2/tema-01-operaciones-con-fracciones.html` se quitó el cuadro "El mcm con números primos" con sus pasos y ejemplos; en su lugar queda **sólo un cuadro de Repaso**
  con el botón "Repasar mcm y MCD (Matemáticas 1)" (`matematicas-1/tema-06-mcm-y-mcd.html`), donde sí está explicado.

## 2026-10-30 (se desarrollan los subtemas de Divisibilidad, Matemáticas 1 Tema 6)
- A pedido de Carmen se escribieron los **cinco subtemas que faltaban** de `matematicas-1/tema-06-divisibilidad.html`, con el mismo formato de las demás clases (recuadros de colores con Paso 1, 2 y 3,
  ejemplos, **100 ejercicios** con revisión automática de los que salen 10 al azar, rúbrica por competencias plegada y enlace "Ver clase →" en el bloque de cada subtema). Los seis subtemas quedan enlazados:
  - **Primos y compuestos** (`tema-06-primos-y-compuestos.html`): primo (2 divisores), compuesto (más de 2), el 1 y el 2; la **criba de Eratóstenes** del 1 al 100 (primos en verde); cómo saber si un
    número es primo (probar primos hasta la raíz). Ejercicios: clasificar (primo, compuesto, ninguno) y escribir todos los divisores (números del 1 al 169, con compuestos que parecen primos como 91 o 119).
  - **Múltiplos y divisores** (`tema-06-multiplos-y-divisores.html`): "a es múltiplo de b = b es divisor de a"; múltiplos (n · 1, n · 2…); divisores por parejas (36 = 1 · 36 = 2 · 18…). Ejercicios: primeros 5 múltiplos (30),
    "¿es múltiplo?" con el residuo (30) y todos los divisores (40).
  - **Criterios de divisibilidad** (`tema-06-criterios-de-divisibilidad.html`): tabla con las reglas del 2, 3, 4, 5, 6, 8, 9, 10 y 11 y ejemplos. Ejercicios: marcar los números entre los que es divisible (de 3 a 5 cifras); si falla, muestra la razón de cada criterio
    con las cifras del número.
  - **mcm y MCD** (`tema-06-mcm-y-mcd.html`, ya hecho antes): ahora el cálculo se ve con la **tabla de descomposición simultánea** (los números en fila, la barra y los primos a la derecha; mcm = 2 · 3 · 3 · 5 = 90 con 10, 15 y 18), a pedido
    de Carmen. Para el **MCD** sólo se divide entre primos que dividen a todos a la vez (24, 36, 60 → 2 · 2 · 3 = 12). Las soluciones de los ejercicios muestran las dos tablas. En teléfono, el resultado queda debajo de la tabla.
  - **Problemas con mcm y MCD** (`tema-06-problemas-con-mcm-y-mcd.html`): las pistas para decidir (MCD: repartir o cortar lo más grande; mcm: coincidir o lo más pequeño), cuatro pasos (leer, decidir, calcular, responder) y dos ejemplos.
    100 problemas (50 con mcm y 50 con MCD, 20 enunciados con 5 parejas de números cada uno): eligen mcm o MCD y escriben la respuesta.
  - **Algoritmo de Euclides** (`tema-06-algoritmo-de-euclides.html`): divisiones sucesivas hasta residuo 0 (MCD(252, 105) = 21), tabla de dividendo, divisor, cociente y residuo, y el mcm con MCD · mcm = producto.
    100 parejas con 2 a 6 divisiones: se completa cada división (cociente y residuo), el MCD y el mcm.
- Código nuevo compartido: `assets/practica-tarjetas.js` (motor de tarjetas de ejercicios: opciones, casillas, botones, 10 al azar y la tabla de descomposición simultánea `dsimHTML`) y estilos en `assets/style.css`
  (criba, tabla de criterios, tabla de exponentes, escalera de divisiones, `.dsim`). Se probaron 600 tarjetas de cada subtema (excepto mcm y MCD, 300). Cinco rúbricas nuevas ("primoscomp", "multiplosdiv", "criteriosdiv",
  "problemasmcmmcd", "euclides") y la guía en Word regenerada.
- A pedido de Carmen, la sección "descomponer en números primos" (la escalera de divisiones con 60 = 2² · 3 · 5) se **movió** de `matematicas-1/tema-06-mcm-y-mcd.html` a
  `matematicas-1/tema-06-primos-y-compuestos.html` (ahora es la sección "Descomponer en números primos", antes de los ejercicios, con el enlace a mcm y MCD). La clase de mcm y MCD ya no la tiene; su
  recuadro de Repaso manda a "Primos y descomposición en primos" (`tema-06-primos-y-compuestos.html#descomponer`) y a Múltiplos y divisores.
- A pedido de Carmen, "mcm" se escribe siempre en minúsculas (y "MCD" en mayúsculas). Algunos recuadros de las clases ponen todo el texto en mayúsculas con los estilos y ahí se veía "MCM":
  se corrigió en `tema-06-mcm-y-mcd.html` ("★ mcm ★", el paso 3 y el ejemplo mcm(10, 15, 18)) y en `tema-06-problemas-con-mcm-y-mcd.html` ("¿mcm o MCD?" y "Ejemplo con mcm") con la clase `.mcm`
  (`assets/style.css`, `text-transform: none`). **Para escribir mcm dentro de un recuadro en mayúsculas:** `<span class="mcm">mcm</span>`. Ya no queda "MCM" en ningún archivo del sitio.
- A pedido de Carmen, la **tabla del MCD** (`tema-06-mcm-y-mcd.html` y las soluciones de los ejercicios) ya no se detiene cuando no hay primo común: **se completa hasta llegar a 1** y los primos que
  dividen a todos los números a la vez (los que forman el MCD) se marcan **en azul** (los demás quedan en gris). Primero van los azules y después los grises: 24, 36, 60 → 2, 2, 3 (azules) y 2, 3, 5 (grises);
  MCD = 2 · 2 · 3 = 12. Debajo de la tabla hay una leyenda ("azul: primos que dividen a todos a la vez"). Se cambiaron los textos de los pasos 2 y 3 del MCD. Función `dsimHTML` en `assets/practica-tarjetas.js`;
  estilos `.dsim td.pr.com` y `.dsim td.pr.no` en `assets/style.css`. Se probaron 600 tarjetas (el producto de los primos azules coincide con el MCD y la tabla termina en 1).
- A pedido de Carmen, en `matematicas-1/tema-06-primos-y-compuestos.html` los pasos de "¿Es primo?" se reescribieron con **frases completas** (antes decían "si ninguno hasta la raíz divide, es primo" en mayúsculas y letra espaciada):
  Paso 1 "Divide el número entre los primos, en orden: 2, 3, 5, 7…"; Paso 2 "Si alguna división sale exacta, el número es compuesto y ya terminaste."; Paso 3 (√n) "No pruebes con primos mayores que la raíz cuadrada del número.
  Si ninguno lo divide, el número es primo." Se agregó el modificador `.regla-steps.claro` (`assets/style.css`) para que el texto de los pasos salga en minúsculas normales; se puede usar en otros recuadros de pasos.
- A pedido de Carmen, en los ejercicios de `matematicas-1/tema-06-primos-y-compuestos.html` la pregunta 2 ya no pide "todos sus divisores": ahora pide la **descomposición en números primos**
  (acepta 2^2 · 3, 2²·3 o 2·2·3; si el número es primo se escribe el mismo número; el 1 no se descompone y se escribe 1). Si falla, avisa cuando un factor no es primo (por ejemplo, 4 = 2²) o cuando el producto no da el número;
  la solución sigue mostrando la descomposición y la lista de divisores. Botones ², ³, ⁴, ⁵ y · debajo de la casilla. Se actualizaron las instrucciones, la rúbrica ("primoscomp") y la guía en Word. Se probaron 600 tarjetas.
- Ajustes a pedido de Carmen en `matematicas-1/tema-06-mcm-y-mcd.html`: (1) se **quitó** la sección "Otra forma de verlo: con exponentes" (la tabla de exponentes y los párrafos de casos especiales y comprobación);
  (2) ahora se ve **primero el mcm y después el MCD**: las secciones, el repaso "¿Para qué sirven?", las instrucciones, las preguntas de los ejercicios (2. mcm, 3. MCD) y las soluciones (primero la tabla del mcm y luego la del MCD).
  También se actualizó el bloque de Divisibilidad ("mcm y MCD con la tabla…") y la rúbrica "mcmmcd" (ya no habla de la tabla de exponentes). Se probaron 400 tarjetas.
- Las palabras grandes de los pasos ("multiplicar", "simplificar"…) se salían de su tarjeta en algunas pantallas: ahora son un poco más pequeñas (`.regla-step .big`, máx. 1.6 rem) y se ajustan al ancho de la tarjeta; se revisaron 185 pasos en 5 anchos de pantalla (320 a 1200 px) sin desbordes.
  Las páginas piden la hoja de estilos con la versión `?v=20261030q`.
- A pedido de Carmen, el **algoritmo de Euclides** (`tema-06-algoritmo-de-euclides.html`) es sólo para hallar el **MCD**: se quitó el párrafo "Y el mcm", la pregunta del mcm de los ejercicios (ahora: completar cada división y escribir el MCD) y lo que
  mencionaba el mcm en su rúbrica.
- A pedido de Carmen, en los ejercicios de `tema-06-mcm-y-mcd.html` ya **no se pide descomponer** cada número (la descomposición se practica en Primos y compuestos): sólo se escriben el mcm y el MCD con la tabla de descomposición en el cuaderno,
  y la solución muestra las dos tablas. Si hay un solo primo, la tabla dice "MCD = 3" (no "3 = 3"); si no hay primo común, "MCD = 1 (no hay primo común)".
- **Incidente corregido:** al editar la rúbrica de Euclides quedó una coma de más en `rubricas-por-actividad.json`, el generador falló y la guía de Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` se regeneró casi vacía (1 KB). Se corrigió el JSON y se
  volvió a generar la guía completa (86 KB). Antes de regenerar la guía conviene comprobar que el JSON es válido (`ConvertFrom-Json`) y que el generador diga cuántas rúbricas actualizó.
- Los scripts de ejercicios (`practica-tarjetas.js`) se piden con versión (`?v=20261030r`) para que los navegadores no usen una copia vieja.
- A pedido de Carmen, en `matematicas-1/tema-06-algoritmo-de-euclides.html` se **quitó la sección "Todo en una tabla"** (la tabla de dividendo, divisor, cociente y residuo, con la comprobación con primos y la nota de "primos entre sí").
  La página queda con: repaso, "La idea" (con el recuadro de pasos y el ejemplo MCD(252, 105) = 21) y los ejercicios. Se ajustaron la rúbrica y el bloque de Divisibilidad (ya no mencionan la tabla). Antes de regenerar la guía se comprobó
  que el JSON era válido y que el generador actualizó las 18 rúbricas.
- A pedido de Carmen, `matematicas-1/tema-06-algoritmo-de-euclides.html` tiene una **segunda serie de 100 ejercicios "sin pistas"** (10 al azar): sólo se da la **primera división** y en las demás filas las casillas están en blanco:
  el alumno escribe el **dividendo, el divisor, el cociente y el residuo** (el divisor pasa a ser dividendo y el residuo pasa a ser divisor) y al final el MCD. Son otras 100 parejas (ninguna repite las de la serie 1, números hasta 720). Si falla, dice qué
  números van en esa fila y muestra todas las divisiones. La serie 1 queda igual (con los números de cada fila ya puestos). Se probaron 800 tarjetas. Se actualizaron la rúbrica ("euclides"), el bloque de Divisibilidad y la guía en Word
  (antes de regenerarla se comprobó que el JSON fuera válido y que se actualizaran las 18 rúbricas).

## 2026-10-31 (voz en los videos: primera prueba con binomio al cuadrado)
- A pedido de Carmen, se probó **ponerle voz a los videos**. Primer video: `matematicas-3/materiales/tema-06-binomio-al-cuadrado.mp4` (ahora con voz; dura 5:27, antes 3:02 y sin voz).
  La voz es **Microsoft Sabina** (español de México, ya viene en Windows, no necesita internet). La música de Bach baja de volumen mientras se habla y se repite (con cruce suave) para cubrir la duración nueva.
- Cómo funciona (para repetirlo en otros videos): (1) el guion va en `materiales-fuente/voz/<video>.json` (una frase por momento de cada escena, escrita como se dice en voz alta: "x al cuadrado más diez x");
  (2) `materiales-fuente/generar-voz.ps1 -Video <video>` crea las frases en .wav (esos .wav no se suben a GitHub); (3) `materiales-fuente/voz-video.mjs` las mezcla con la música y **estira cada escena** lo necesario para que la frase termine antes de la siguiente
  (las escenas marcadas `"fijo": true`, como la de la cuenta regresiva, no se estiran); (4) el generador del video (`generar-video-binomio-al-cuadrado.html`) llama a `cargarVoz` y `mezclar`. Para el resto de los videos falta copiar esas dos llamadas y escribir su guion.
- En la escena "Ahora tú" y en "Para recordar" se ajustaron los tiempos de las tarjetas para que alcance la voz. El video pesa 11 MB.

## 2026-10-31 (voz en los otros cinco videos con generador)
- A pedido de Carmen, **todos los videos que tienen generador en el repositorio ya llevan voz** (Microsoft Sabina, español de México), en el orden: Cramer, método gráfico, ecuaciones con raíces imaginarias,
  de la ecuación general a la ordinaria y trinomio cuadrado perfecto. Junto con binomio al cuadrado (la primera prueba) son 6 videos con voz. Duraciones nuevas: Cramer 5:48, método gráfico 6:30, raíces imaginarias 5:39,
  general a ordinaria 5:12, trinomio cuadrado perfecto ≈ 5:08 (todos pesan entre 11 y 14 MB). Los videos de Matemáticas 1, los de inecuaciones, valor absoluto y los de ax²+b (tema 5) **no tienen generador** en el repositorio y siguen sin voz.
- Cada video tiene su guion en `materiales-fuente/voz/<video>.json` (cramer, metodo-grafico, ecuaciones-imaginarias, general-a-ordinaria, trinomio-cuadrado-perfecto). La letra y se dice "ye" para que no suene como la "y" de "y" (conjunción).
  `voz-video.mjs` ahora entiende `"pausa": N` en una escena: hasta el segundo N (la cuenta regresiva de "Ahora tú") no se estira y lo que viene después sí. En "Para recordar" (y "Ahora tú" de binomio) se movieron los tiempos de las tarjetas para que alcance la voz.
- Las páginas de cada tema piden el video con `?v=20261031` (para que el navegador no use la copia vieja) y el pie dice "Video con voz".

## 2026-10-31 (voz en los 14 videos que no tenían generador)
- A pedido de Carmen, **los 14 videos restantes ya llevan voz** (Microsoft Sabina): Matemáticas 1 (jerarquía de operaciones, alturas y ortocentro, bisectrices e incentro, medianas y baricentro, mediatrices y circuncentro),
  Matemáticas 3 (inecuaciones ejemplos 1 y 2, valor absoluto ejemplos 1 y 2, f(x) = ax² + b, f(x) = ax² "puntos", f(x) = ax² "variando a", ¿raíces reales o imaginarias? y binomios conjugados). **Ya todos los videos del sitio tienen voz** (20 de 20).
- Como estos videos no tienen generador, la imagen **no se rehízo**: se lee el .mp4 ya hecho, se le agrega la voz y, donde la voz necesita más tiempo del que hay entre una cosa y la siguiente, **se congela el cuadro** hasta que termine de hablar.
  Herramienta nueva: `materiales-fuente/agregar-voz-a-video.html` (`analizar` encuentra cuándo cambia la imagen y hace hojas de contacto para escribir el guion; `agregarVoz` hace el video nuevo). Los guiones están en `materiales-fuente/voz/<video>.json`
  (`"s"` = segundo del video ORIGINAL donde empieza la frase; `"h"` opcional = segundo donde se congela). `materiales-fuente/crear-guion.sh` arma el .json desde líneas "segundo|texto". Los cuadros por segundo se leen del propio video (los de inecuaciones y valor absoluto son de 25).
- Los videos **originales sin voz** se guardaron en `materiales-fuente/originales-sin-voz/` (esa carpeta **no se sube a GitHub**; si se vuelve a generar un video hay que partir de ese original o de la versión anterior de git, nunca del que ya tiene voz).
  La música se tomó de `materiales-fuente/musica-bach.mp4` (copia del audio original de "jerarquía de operaciones"), que ahora usan todos los generadores en lugar del video de jerarquía (que ahora tiene voz).
- Las páginas piden cada video con `?v=20261031` y su pie dice "Video con voz".
- A pedido de Carmen, en `matematicas-3/tema-06-factorizar-x2-bx-c.html` la explicación de cómo se factoriza x² + bx + c dice ahora que el **producto de los dos números nos dé el tercer término (c)** y que su **suma sea el coeficiente del segundo término (b)**
  (antes: "su producto sea c… su suma sea b"). Se igualó también el texto de las instrucciones de los ejercicios.
- A pedido de Carmen, en el recuadro "Recuerda: las leyes de los signos" de `matematicas-3/tema-06-factorizar-x2-bx-c.html` y `matematicas-3/tema-06-binomio-factor-comun.html` la columna **"Multiplicar y dividir" pasó a "Multiplicar"**:
  se quitaron la división (÷) de las cuatro filas y los **ejemplos con números**; en su lugar dice **"Signos iguales dan más (+); signos contrarios dan menos (−)."** La columna "Sumar" no se tocó. El mismo recuadro en
  `matematicas-2/tema-01-operaciones-con-fracciones.html` se dejó igual (ahí sí se dividen fracciones).
- A pedido de Carmen, en los ejercicios de `matematicas-3/tema-06-factorizar-x2-bx-c.html` el botón **"No se factoriza"** dice ahora **"No se puede factorizar con números enteros"** (el botón ocupa más espacio y se acomoda en dos renglones),
  el mensaje de acierto dice "¡Correcto! No se puede factorizar con números enteros." y las instrucciones usan el mismo texto. El botón "Sí se factoriza" no cambió.
- A pedido de Carmen, en `matematicas-3/tema-06-factorizar-x2-bx-c.html` se agregó, **después de los ejercicios de factorizar**, la sección **"¿Y si no hay números enteros que sirvan? La fórmula general"**:
  (1) por qué hace falta la fórmula (buscar pares es probar y adivinar, sólo da soluciones enteras y no dice si de verdad no hay solución; x² + 4x + 1 no tiene soluciones enteras pero sí −2 ± √3);
  (2) la fórmula x = (−b ± √(b² − 4ac)) / 2a (con a = 1 en esta página) y de dónde sale (completar el cuadrado, con enlace a esa página);
  (3) el discriminante Δ y qué dice (cuadrado perfecto: sí se factoriza con enteros; Δ = 0: TCP; Δ > 0 no cuadrado: raíces reales con √; Δ < 0: soluciones imaginarias con i);
  (4) los pasos y **cinco ejemplos** (x² + 4x + 1, x² + 3x + 1, x² − 2x − 7, x² + 4x + 5 y x² + 7x + 12 para comparar), con la factorización (x − x₁)(x − x₂) y los errores comunes;
  (5) **ejercicios con revisión automática**: banco de **100** ecuaciones x² + bx + c = 0 sin soluciones enteras, de menor a mayor dificultad (10 al azar). Se escribe Δ y las dos soluciones en cualquier orden; acepta formas equivalentes
  (−2 + √3, (−4 + 2√3)/2, 2√3/2, −2 + i…) con botones para √, i, paréntesis y signos, y da pistas (signo de −b, dividir entre 2 todo el numerador, Δ mal calculado) y la solución completa con fracciones apiladas.
  Las instrucciones de los ejercicios de arriba ahora enlazan a esta sección. La rúbrica de la página ("Factorizar x² + bx + c y fórmula general") se actualizó con la matriz de niveles (entrada "factorizarxbc" de `rubricas-por-actividad.json`) y la
  guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` se regeneró (se actualizaron las 18 rúbricas; el JSON se validó antes). También se mencionó la fórmula general en la descripción del subtema en `tema-06-productos-notables-y-factorizacion.html`.
- A pedido de Carmen, `matematicas-3/tema-06-factorizar-x2-bx-c.html` tiene ahora, después de los ejercicios de la fórmula general con a = 1, la sección **"La fórmula general cuando a no es 1: ax² + bx + c"**:
  por qué sigue funcionando (el tanteo con a ≠ 1 es largo), de dónde sale (se divide entre a y se usa la fórmula de antes), qué cuidar (denominador **2a**, a negativa, Δ = b² − 4ac, simplificar la fracción, Δ cuadrado perfecto → soluciones fracciones y sí se factoriza, Δ = 0 → una solución repetida),
  **cinco ejemplos** (2x² + 5x + 2, 3x² − 2x − 2, 2x² + 2x + 1, −x² + 4x − 1 y 4x² − 12x + 9), errores comunes y **100 ejercicios con revisión automática** (25 con Δ cuadrado perfecto, 5 con Δ = 0, 40 con raíz y 30 imaginarios; a = 2, 3, 4, 5, 6, −1, −2, −3, −4; se toman 10 al azar).
  Se escribe Δ y las dos soluciones (si Δ = 0, la misma en las dos casillas); acepta formas equivalentes (−1/2, (−5 + 3)/4, (1 + √7)/3, (−1 + i)/2…) y da pistas (signo de −b o de a, denominador 2a). Las dos series comparten el evaluador de expresiones con √ e i (`window.FGLIB`).
  Se ajustó la rúbrica de la página (entrada "factorizarxbc": a ≠ 1, denominador 2a, simplificar la fracción, Δ = 0) y se regeneró la guía en Word (18 rúbricas; JSON validado antes).
- A pedido de Carmen, en los ejercicios de factorizar de `matematicas-3/tema-06-factorizar-x2-bx-c.html`, cuando el trinomio **sí se puede factorizar** y la respuesta no es correcta (la factorización está mal, o se oprimió «No se puede factorizar con números enteros»),
  la página ahora muestra el texto **«Los signos ayudan a buscar:»** (si c es positivo, p y q tienen el mismo signo, el de b; si c es negativo, tienen signos diferentes y el de mayor valor absoluto lleva el signo de b) y **la respuesta correcta** explicada.
  Se quitaron las pistas sueltas de «revisa los signos / el producto es… / la suma es…». Si la respuesta está mal escrita (no son dos binomios o la letra no es la del ejercicio), se conserva el aviso de cómo escribirla.
- A pedido de Carmen, en el Tema 6 (`tema-06-productos-notables-y-factorizacion.html`) se **cambió el orden** de los temas del subtema "Binomio factor común y trinomio x² + bx + c":
  ahora es **1. Binomio factor común → 2. Factorizar x² + bx + c → 3. Completar el TCP** (antes 2 era Completar el TCP y 3 era Factorizar). Para que la secuencia tenga sentido se ajustaron los enlaces "Siguiente":
  el de Binomio factor común lleva a Factorizar x² + bx + c; Factorizar x² + bx + c tiene un nuevo "Siguiente" hacia Completar el TCP (y su "Conocimiento previo" ya sólo pide el Binomio factor común);
  Completar el TCP termina con un enlace a "La fórmula general" (la idea de la que sale). También se reordenó la descripción del subtema.
- A pedido de Carmen, la **fórmula general** de `matematicas-3/tema-06-factorizar-x2-bx-c.html` se escribe ahora como en un libro: x = (−b ± √(b² − 4ac)) sobre 2a, en grande, con la **barra de la raíz** cubriendo todo el radicando (clase `.rad`/`.radicand`)
  y la **raya de la fracción** cubriendo todo el numerador. Para eso se cambió `assets/style.css`: en `.frac`, el denominador se estira al ancho del numerador (esto también mejora cualquier otra fracción con numerador más ancho que el denominador).
  La página pide la hoja de estilos con `?v=20261031a`.
- A pedido de Carmen, en la sección "La fórmula general cuando a no es 1" se **quitó la explicación "¿De dónde sale?"** (la deducción dividiendo entre a). Quedan la fórmula, "Cosas nuevas que cuidar", los ejemplos, los errores comunes y los ejercicios.
- A pedido de Carmen, en `matematicas-3/tema-06-factorizar-x2-bx-c.html` ya no se dice que "x² no tiene coeficiente": ahora dice que **el coeficiente de x² es 1, pero casi nunca se escribe** (en la definición del trinomio, en el paso 1 de los pasos para factorizar y en la fórmula general con a = 1).
- A pedido de Carmen, el título de la sección en `matematicas-3/tema-06-factorizar-x2-bx-c.html` ahora dice **"¿Y si no hay números enteros que sirvan? Entonces usamos la fórmula general"**.
- A pedido de Carmen: (1) en `matematicas-3/tema-06-factorizar-x2-bx-c.html` se **quitaron la explicación "¿De dónde sale?" de la fórmula y las dos secciones de ejemplos paso a paso** de la fórmula general ("los ejemplos no se entienden");
  en su lugar hay un **video con voz** (`materiales/tema-06-formula-general.mp4`, 5:20) que explica cómo se obtienen a, b y c, cómo se sustituyen en la fórmula, cómo se hacen las operaciones (discriminante, raíz, fracción) y cómo se llega a x₁ y x₂, con un ejemplo de **soluciones reales**
  (x² + 4x + 1 = 0) y uno de **soluciones imaginarias** (x² + 4x + 5 = 0). (2) **Todo lo de a distinta de 1 se pasó a una página nueva**, `matematicas-3/tema-06-trinomio-ax2-bx-c.html` ("Trinomios de la forma ax² + bx + c: la fórmula general"):
  qué cambia (denominador 2a, a negativa, simplificar la fracción), "Cosas nuevas que cuidar", errores comunes, **otro video con voz** (`materiales/tema-06-formula-general-ax2.mp4`, 6:03; ejemplos 2x² − 4x − 1 = 0 reales y 3x² + 2x + 1 = 0 imaginarios), los **100 ejercicios** con revisión automática y su propia rúbrica
  (entrada "trinomioaxbc" de `rubricas-por-actividad.json`, hecha con la matriz). En la página de x² + bx + c quedó un enlace ("¿Y si a no es 1? → Trinomio ax² + bx + c: la fórmula general"), y el Tema 6 enlaza la página nueva en el subtema "Binomio (ax − b)(cx − d) y trinomio ax² + bx + c".
  La rúbrica de x² + bx + c volvió a hablar sólo de a = 1 y se regeneró la guía en Word (19 rúbricas). El evaluador de respuestas con √ e i pasó a `assets/practica-formula-general.js` (lo usan las dos páginas).
  Los videos se hicieron con `materiales-fuente/generar-video-formula-general.html` (?v=a1 o ?v=a2) y los guiones `voz/formula-general-a1.json` y `voz/formula-general-a2.json`.
- A pedido de Carmen, en `matematicas-1/tema-02-numeros-naturales.html` las cajas **Suma, Resta, Multiplicación y División** se juntaron en **una sola caja: "Operaciones básicas"** (Objetivo 2). También se cambiaron esas cuatro etiquetas por "Operaciones básicas" en la lista de subtemas del Tema 2 en `matematicas-1/index.html`.
  (El Tema 3 sigue con Suma, Resta, Multiplicación y División por separado, junto a Notación científica.)
- A pedido de Carmen (cambios a los dos videos y a los ejercicios de la fórmula general): (1) **Videos** (`tema-06-formula-general.mp4`, ahora 5:30, y `tema-06-formula-general-ax2.mp4`, 5:48): el paso del discriminante ya no salta, ahora se ve **cada operación por separado** (por ejemplo (−4)² = 16 y 4(2)(−1) = −8, y luego Δ = 16 − (−8) = 16 + 8 = 24);
  **ya no se simplifica la raíz** (se deja √12, √24, √8 y se avisa en el video que "no hace falta simplificar"); las soluciones quedan como x₁ = (−4 + √12) ÷ 2 y x₂ = (−4 − √12) ÷ 2. Con soluciones imaginarias sólo se saca la i (√(−4) = 2i, √(−8) = √8 · i). Se cambió el guion de voz y las escenas en `generar-video-formula-general.html`.
  (2) **Ejercicios** de `tema-06-factorizar-x2-bx-c.html` y de `tema-06-trinomio-ax2-bx-c.html`: **ya no piden el valor del discriminante**; sólo las dos soluciones (cada tarjeta dice "Tienes n de 2 bien"). Se aceptan las soluciones sin simplificar ((−4 + √12)/2) o simplificadas, y la solución que se muestra tampoco simplifica la raíz.
  Los textos de las páginas (pasos, errores comunes, instrucciones) dejaron de pedir simplificar la raíz; el cálculo de Δ se hace en el cuaderno. (3) **Rúbricas** (entradas "factorizarxbc" y "trinomioaxbc" de `rubricas-por-actividad.json`): se quitó "simplifica la raíz" de lo que se observa y de los niveles, y se aclaró que la raíz puede quedar sin simplificar
  (sólo se pide simplificar la fracción cuando se puede, como (−4 ± 2i) ÷ 2 = −2 ± i); se regeneró la guía en Word (19 rúbricas).
- Videos de la fórmula general, nuevo orden de pasos (a pedido de Carmen): el **Paso 2** ahora es **sustituir en la fórmula general completa** (x = (−(b) ± √((b)² − 4(a)(c))) ÷ 2(a), con los números entre paréntesis y con su signo) y el **Paso 3** muestra **todas las operaciones**: (4)² = 16, 4(1)(1) = 4, 2(1) = 2, y luego cómo queda la fórmula con los resultados hasta llegar a (−4 ± √12) ÷ 2. Ya no se calcula el discriminante aparte primero; sólo se dice al final que lo de adentro de la raíz es el discriminante Δ.
  Con soluciones imaginarias siguen los pasos de sacar la i, dividir y escribir las dos soluciones. Se cambiaron las escenas en `generar-video-formula-general.html`, el guion de voz (`voz/formula-general-a1.json` y `formula-general-a2.json`) y se regeneraron `tema-06-formula-general.mp4` (5:33) y `tema-06-formula-general-ax2.mp4` (5:38).
- Página x² + bx + c: se quitó la sección "El discriminante: ¿qué clase de soluciones hay?" (a pedido de Carmen). En los pasos con la fórmula general, el paso 2 ahora define el discriminante en una frase (Δ = b² − 4c).

## 2026-11-03 (Matemáticas 1, Tema 2: clase de Numeración egipcia)
- A pedido de Carmen, nueva clase **`matematicas-1/tema-02-numeracion-egipcia.html`** dentro del subtema "Sistemas antiguos de numeración" del Tema 2. El bloque de ese subtema en `tema-02-numeros-naturales.html` ahora la enlaza ("Ver clase") y avisa que babilonios, mayas y romanos siguen "Próximamente".
- Contenido: quiénes usaban el sistema (Nilo, papiro de Rhind, maza de Narmer); **los siete símbolos** (trazo 1, arco 10, cuerda 100, flor de loto 1 000, dedo 10 000, renacuajo 100 000, dios Heh 1 000 000), dibujados con SVG (no dependen de ninguna fuente de jeroglíficos);
  cómo se escribe un número (4 pasos y 3 ejemplos: 2 345, 1 207 sin decenas y 130 042); un **probador** donde se escribe un número del 1 al 9 999 999 y la página lo dibuja; "Sin valor posicional y sin cero"; **sumar** (juntar símbolos y cambiar 10 iguales por uno del siguiente, ejemplo 345 + 178 en cuatro pasos);
  **multiplicar duplicando** (ejemplo 12 × 13 con la tabla y por qué funciona); tabla de comparación con el sistema indoarábigo; y **100 ejercicios con revisión automática** (30 de leer, 30 de escribir con casillas de cuántos símbolos de cada clase, 25 de sumar y 15 de multiplicar; se toman 10 al azar), con pistas y la solución dibujada.
- Rúbrica con la matriz de niveles (entrada "numegipcia" de `materiales-fuente/rubricas-por-actividad.json`: Comunicación, Representación aritmética, Modelación y Argumentación). Se corrió `generar-rubricas.ps1` y se regeneró la guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` (ahora con 24 rúbricas); las otras páginas no cambiaron.

## 2026-11-07 (Matemáticas 3, Tema 5: Serie 3 de bosquejo de parábolas)
- A pedido de Carmen, nueva **Serie 3 en Word**, "Bosquejo de f(x) = a(x − h)² y de f(x) = ax² + bx + c (TCP)", con **10 ejercicios** en dos columnas: Parte 1 (1–5) funciones factorizadas, a(x − h)², y Parte 2 (6–10) trinomios cuadrados perfectos.
  Cada ejercicio trae su **plano cartesiano vacío** para el bosquejo, las líneas para a y h (y la factorización en los trinomios), el vértice, las casillas **Máximo / Mínimo** y un «Porque». Los ejercicios cubren a positiva y negativa, a ≠ ±1 (2, −3, ½, 4), h positivo, negativo y fraccionario (½):
  (x − 2)², −(x + 3)², 2(x − 1)², −3(x + 2)², ½(x − 4)², x² − 6x + 9, −x² − 2x − 1, 2x² + 8x + 8, −3x² + 6x − 3 y 4x² − 4x + 1.
  Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 3_Bosquejo f(x)=a(x-h)2 y TCP.docx` (para los alumnos, con la rúbrica) y `…_CLAVE.docx` (para la profesora: respuestas y el bosquejo correcto de cada ejercicio).
- La rúbrica usa la **matriz de niveles** (Comunicación, Representación geométrica, Representación algebraica y Argumentación; datos en la entrada "serie3bosquejo" de `materiales-fuente/rubricas-por-actividad.json`, bloque de la serie y actividad). Se regeneró la guía en Word (`IEMS\Guia_para_evaluar_con_la_matriz.docx`, ahora con 25 rúbricas).
- Se generó con el nuevo script `materiales-fuente/generar-serie-bosquejo-parabola.ps1` (dibuja los planos con System.Drawing y arma el .docx con ecuaciones de Word, fracciones apiladas). No se pudo abrir en Word desde aquí (Word no se deja automatizar), así que conviene abrir el archivo una vez y revisar que cada ejercicio quede completo en la hoja.
- A pedido de Carmen, **Serie 3 (versión 2)**: se **quitó el plano cartesiano** de la hoja de los alumnos (el bosquejo se hace en una hoja aparte, cuadriculada, numerado con el número del ejercicio; es el inciso e) de las instrucciones) y cada ejercicio ahora pide
  **hacia dónde abre** (arriba / abajo), **si es gorda o flaca** comparada con y = x² (con la opción «igual de abierta» para |a| = 1, que son los ejercicios 1, 2, 6 y 7), el vértice, máximo o mínimo y el «Porque». La clave sigue con el bosquejo correcto de cada ejercicio y ahora también dice hacia dónde abre y si es gorda o flaca.
  La rúbrica (entrada "serie3bosquejo") se ajustó a esto y se regeneró la guía en Word. Archivos nuevos: `Serie 3_Bosquejo f(x)=a(x-h)2 y TCP_v2.docx` y `…_v2_CLAVE.docx` (los primeros estaban abiertos en Word y no se pudieron reemplazar; se pueden borrar).
- A pedido de Carmen, **Serie 4** (otra serie de 10 ejercicios del mismo tipo que la Serie 3, con el mismo formato: hacia dónde abre, gorda o flaca, vértice, máximo o mínimo, «Porque» y bosquejo en hoja aparte; misma rúbrica con la matriz). Ejercicios:
  (x + 1)², −(x − 5)², 3(x − 3)², −2(x − 2)², −⅓(x + 3)², x² + 8x + 16, −x² + 4x − 4, 3x² − 6x + 3, −2x² − 12x − 18 y ¼x² − x + 1 (incluye una parábola gorda con a negativa y otra con a positiva).
  Archivos en `IEMS\Matemàticas III\`: `Serie 4_Bosquejo f(x)=a(x-h)2 y TCP.docx` y `…_CLAVE.docx`. Los datos están en el bloque "serie4bosquejo" de `rubricas-por-actividad.json` (sólo título y ejercicios; el resto se toma de "serie3bosquejo"); se genera con `generar-serie-bosquejo-parabola.ps1 -Serie serie4bosquejo`.
- A pedido de Carmen, **Serie 6** (otra serie de 10 ejercicios del mismo tipo que las Series 3 y 4, con el mismo formato y la misma rúbrica con la matriz; se numera 6 porque la Serie 5 ya es la de factorización). Ejercicios:
  (x − 4)², −(x + 1)², 4(x + 2)², −½(x − 6)², ⅓(x − 3)², x² + 2x + 1, −x² + 10x − 25, 2x² − 4x + 2, −4x² − 8x − 4 y ½x² + 2x + 2 (no se repite ninguno de las Series 3 y 4; hay parábolas flacas, gordas e «igual de abiertas», con a positiva y negativa y con h positiva y negativa).
  Archivos en `IEMS\Matemàticas III\`: `Serie 6_Bosquejo f(x)=a(x-h)2 y TCP.docx` y `…_CLAVE.docx`. Datos en el bloque "serie6bosquejo" de `rubricas-por-actividad.json`; se genera con `generar-serie-bosquejo-parabola.ps1 -Serie serie6bosquejo`.

## 2026-11-16 (Matemáticas 3, Tema 7: Introducción a las cónicas)
- A pedido de Carmen, nueva página **`matematicas-3/tema-07-conicas-introduccion.html`**: introducción a las cónicas con la **ecuación general de segundo grado** (Ax² + Bxy + Cy² + Dx + Ey + F = 0) y cómo saber de qué cónica se trata **a partir de los coeficientes**.
  Contenido: qué son las cónicas (cortes de un cono doble, con dibujo de circunferencia, elipse, parábola e hipérbola); qué es cada coeficiente (A, B, C, D, E, F); en este curso B = 0 (ejes paralelos a x y y), así que se mira sólo **A y C**:
  A = C → circunferencia; A y C del mismo signo y distintos → elipse; signos contrarios → hipérbola; uno de los dos vale 0 → parábola. Incluye "¿por qué funciona así?" (completar cuadrados), un truco para recordarlo, el criterio **B² − 4AC** para cuando aparece el término xy (como "para saber más"),
  6 ejemplos paso a paso (incluye coeficientes negativos y uno con xy), nota sobre cónicas degeneradas (punto, vacío, dos rectas), un **probador** (se escriben A, B y C y la página dice qué cónica es) y **10 ejercicios al azar** de un banco generado (≈ 100, con revisión automática y explicación).
- Se enlaza desde el temario de Matemáticas 3 (fila nueva "Introducción a las cónicas", antes de Circunferencia) y desde la página del Tema 7 (recuadro "Antes de empezar").
- Pendiente: esta página aún no tiene rúbrica con la matriz de niveles (se puede agregar si Carmen la quiere como actividad evaluable).
- A pedido de Carmen, en `tema-07-conicas-introduccion.html` los cuatro dibujos planos de las curvas se cambiaron por **dibujos de cómo un plano corta al cono doble**: plano horizontal → circunferencia; plano inclinado → elipse; plano paralelo a un lado del cono → parábola; plano más vertical que los lados (corta los dos conos) → hipérbola.
  En cada uno el plano es un rectángulo verde-lima y la cónica es la curva naranja marcada en el cono. Se dibujan con SVG generado por un pequeño script de la propia página (se calculan los puntos reales de la intersección plano–cono), así que no hay imágenes aparte.
- A pedido de Carmen ("no se ven muy claros, ¿pueden ser en tercera dimensión?"), los dibujos del corte plano–cono de `tema-07-conicas-introduccion.html` ahora son **en 3D real** (librería three.js desde cdnjs): cono doble semitransparente con sus rectas generatrices, el plano verde-lima y la cónica en naranja, y **se pueden girar arrastrando** con el ratón o el dedo (también giran solos despacio, salvo que el equipo pida menos movimiento).
  Si el navegador no permite 3D (WebGL) o no carga la librería, se quedan los dibujos planos de antes como respaldo.
- A pedido de Carmen, en `tema-07-conicas-introduccion.html` se **quitaron los dibujos planos** (SVG) del corte plano–cono: ahora sólo están los **dibujos en 3D**. Si el navegador no puede mostrar 3D, en su lugar aparece el aviso «Tu navegador no pudo mostrar este dibujo en 3D.».
- A pedido de Carmen, en `tema-07-conicas-introduccion.html` se quitó el recuadro «Truco para recordarlo».
- A pedido de Carmen, en `tema-07-conicas-introduccion.html` se quitó la sección **«Y si aparece el término xy… (para saber más)»** (el discriminante B² − 4AC) y todo lo que dependía de ella: el **Ejemplo 6** (con término xy), los ejercicios con xy del banco, el renglón de B ≠ 0 en el resumen, y el probador ahora pide sólo **A y C**. La página queda sólo con el caso B = 0 (el del curso).
- A pedido de Carmen, en `tema-07-conicas-introduccion.html` se quitó la sección **«Pruébalo tú: escribe A y C»** (el probador). Los ejercicios son **todos con B = 0** (ninguno trae término xy; se comprobó en 400 ejercicios generados) y el banco tiene 104 ejercicios (26 de cada cónica).
- A pedido de Carmen, **rúbrica con la matriz de niveles** para `tema-07-conicas-introduccion.html` (al final de la página, «Rúbrica · Introducción a las cónicas»): Comunicación, Representación geométrica (corte del plano al cono y forma de cada cónica), Representación algebraica (identificar A y C y clasificar) y Argumentación; con Niveles 1 a 5, el recuadro «Qué observar» por criterio y la nota del Nivel 0.
  Datos en la entrada "conicasintro" de `materiales-fuente/rubricas-por-actividad.json` (incluye evidencia y errores típicos); se generó con `generar-rubricas.ps1` y se regeneró la guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` (ahora con 26 rúbricas). Las otras rúbricas del sitio no cambiaron.

## 2026-11-16 (Matemáticas 3, Tema 7: Serie 7 en Word, introducción a las cónicas)
- A pedido de Carmen, nueva **Serie 7 en Word** con **20 ejercicios** para evaluar la introducción a las cónicas (siempre con B = 0), más su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 7_Introduccion a las conicas.docx` (para los alumnos, con la rúbrica) y `…_CLAVE.docx` (para la profesora).
  Formato estándar de las Series: título, propósito, instrucciones a) a e), ecuaciones de Word y «Porque» en cada ejercicio. Cada ejercicio pide A y C con su signo, la cónica (casillas) y el «Porque».
  Partes: **1 · (1 a 8)** ecuaciones en forma general; **2 · (9 a 14)** coeficientes negativos, términos que faltan y ecuaciones desordenadas; **3 · (15 a 17)** primero hay que acomodar la ecuación (pasar términos al otro lado); **4 · (18 a 20)** en 5x² + Cy² − 10x + 4y − 3 = 0, ¿qué valor debe tener C para circunferencia, parábola, elipse e hipérbola?
  Reparto de cónicas en los 17 primeros: 3 circunferencias, 5 elipses, 4 parábolas y 5 hipérbolas (no se repite ningún ejemplo de la página).
- Rúbrica con la **matriz de niveles** (Comunicación, Representación algebraica, Modelación y resolución de problemas, Argumentación): bloque y actividad "serie7conicas" de `materiales-fuente/rubricas-por-actividad.json`. Se genera con el nuevo `materiales-fuente/generar-serie-conicas.ps1`
  (el script comprueba que la clave coincida con A y C de cada ejercicio) y se regeneró la guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` (ahora con 27 rúbricas). No se pudo abrir en Word desde aquí, así que conviene abrir el archivo una vez y revisar que cada parte quede completa en la hoja.

## 2026-11-16 (Matemáticas 3, Tema 7: introducción a la circunferencia)
- A pedido de Carmen, en `matematicas-3/tema-07-circunferencia.html` se escribió la **introducción a la circunferencia** (antes de los bloques de subtemas, que siguen "Próximamente"):
  qué es una circunferencia (puntos a la misma distancia del centro; diferencia con el círculo); sus elementos (centro, radio, diámetro, cuerda); que es una cónica (corte horizontal del cono; A = C en la ecuación general); **cómo sale la ecuación** a partir de la definición (figura con el triángulo rectángulo, distancia con Pitágoras, (x − h)² + (y − k)² = r²);
  una tabla de las tres formas (centro (0,0), centro (h,k) y ecuación general, que son los tres subtemas); y 4 ejemplos (ecuación con centro en el origen, con centro (3, −2) y radio 4 con aviso de los signos, de la ecuación al centro y radio, y pasar a la ecuación general x² + y² − 6x + 4y − 3 = 0).
- Arreglo de formato: en las listas numeradas (`ol.steps`) el texto con negritas se separaba en columnas; ahora cada paso va dentro de un `<span>`. Se corrigió también en los ejemplos de `tema-07-conicas-introduccion.html`.
- Pendiente: la introducción a la circunferencia aún no tiene rúbrica con la matriz ni ejercicios con revisión (se pueden agregar si Carmen los quiere).
- A pedido de Carmen, en `tema-07-circunferencia.html` se quitó la sección «Cómo se obtiene la ecuación» (los 4 pasos con Pitágoras). Quedan la figura, el recuadro con (x − h)² + (y − k)² = r² y el resto de la introducción.
- A pedido de Carmen, en `tema-07-circunferencia.html` también se quitaron los **4 ejemplos** (y el aviso de los signos). La introducción queda con: qué es, sus elementos, que es una cónica, la figura, la ecuación y la tabla de las tres formas.

## 2026-11-16 (Matemáticas 3, Tema 7: Circunferencia con centro en (0,0))
- A pedido de Carmen, nueva página **`matematicas-3/tema-07-circunferencia-centro-origen.html`** con el contenido del subtema «Centro (0,0)», enlazada desde el bloque de ese subtema en `tema-07-circunferencia.html` («Ver contenido completo →»).
  Contenido: qué se estudia; **la ecuación x² + y² = r²** (figura con el triángulo rectángulo y la distancia al origen) y el aviso de que a la derecha va r², no r; tabla del radio a la ecuación y al revés (con r = √número cuando no es cuadrado perfecto);
  **¿un punto está sobre, dentro o fuera?** (x² + y² igual, menor o mayor que r², con tabla para x² + y² = 25); **la gráfica** de x² + y² = 25 con cuadrícula y los puntos (±5, 0), (0, ±5) y (3, 4), y cómo graficar (con compás, punta en el origen); 4 ejemplos (del radio a la ecuación, de la ecuación al radio, la circunferencia que pasa por (3, 4) y 3x² + 3y² = 48); y un resumen.
- Pendiente: esta página aún no tiene ejercicios con revisión automática ni rúbrica con la matriz (se pueden agregar si Carmen los quiere). Los subtemas «Centro (h,k)» y «Ecuación general» siguen «Próximamente».
- A pedido de Carmen, en `tema-07-circunferencia-centro-origen.html` se quitó la sección «Del radio a la ecuación, y al revés» (la tabla de radios y el texto que la explicaba).
- A pedido de Carmen, en `tema-07-circunferencia-centro-origen.html` se agregaron los **100 ejercicios con revisión automática** (se toman 10 al azar; botón «Otros 10 ejercicios»; pistas y solución con el procedimiento) y la **rúbrica con la matriz de niveles**.
  El banco: 20 de **radio → ecuación** (x² + y² = ?), 20 de **ecuación → radio**, 10 de **ecuación → diámetro**, 10 de **kx² + ky² = m → radio** (dividir entre k), 15 de **circunferencia que pasa por un punto** (r² = a² + b², con coordenadas negativas) y 25 de **punto sobre, dentro o fuera** (8 sobre, 9 dentro, 8 fuera).
  Se comprobó con 400 ejercicios generados que la respuesta correcta siempre se acepta.
- Rúbrica (entrada "circorigen" de `rubricas-por-actividad.json`; Comunicación, Representación geométrica, Representación algebraica y Argumentación, con evidencia y errores típicos); se regeneró la guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` (ahora con 28 rúbricas). Las otras rúbricas no cambiaron.

## 2026-11-16 (Matemáticas 3, Tema 7: Serie 8 en Word, circunferencia con centro en (0,0))
- A pedido de Carmen, nueva **Serie 8 en Word**, «Circunferencia con centro en (0,0)», con **10 ejercicios** en 4 partes y su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 8_Circunferencia centro en el origen.docx` (para los alumnos, con la rúbrica) y `…_CLAVE.docx` (para la profesora).
  **Parte 1 (1–3):** de los datos a la ecuación (radio 6, radio 9 y diámetro 10). **Parte 2 (4–6):** de la ecuación (x² + y² = 16, x² + y² = 64 y 2x² + 2y² = 98) al radio, el diámetro y los cuatro puntos donde corta a los ejes, con la **gráfica hecha con compás en hoja aparte**.
  **Parte 3 (7–8):** la circunferencia que pasa por (6, 8) y por (−5, 12). **Parte 4 (9–10):** tres puntos en cada una (x² + y² = 25 y x² + y² = 100): sustituir, comparar con r², marcar sobre / dentro / fuera y explicar en «Porque».
  Cada ejercicio trae su «Procedimiento» (o «Porque»). Ecuaciones en Word, formato estándar de las Series.
- Rúbrica con la **matriz de niveles** (Comunicación, Representación geométrica, Representación algebraica y Argumentación): bloque y actividad "serie8circorigen" de `materiales-fuente/rubricas-por-actividad.json`. Se genera con el nuevo `materiales-fuente/generar-serie-circunferencia.ps1`
  y se regeneró la guía en Word `IEMS\Guia_para_evaluar_con_la_matriz.docx` (ahora con 29 rúbricas). No se pudo abrir en Word desde aquí, así que conviene abrir el archivo una vez y revisar que cada parte quede completa en la hoja.
- A pedido de Carmen, **Serie 9** (otra serie de 10 ejercicios del mismo tipo que la Serie 8, con el mismo formato y la misma rúbrica con la matriz; no se repite ningún ejercicio). Ejercicios:
  radio 7, radio 11 y diámetro 24; x² + y² = 36, x² + y² = 100 y 3x² + 3y² = 75 (radio, diámetro, puntos de los ejes y gráfica con compás); la circunferencia que pasa por (9, 12) y por (−8, −15); y tres puntos en x² + y² = 49 y en x² + y² = 81 (sobre / dentro / fuera).
  Archivos en `IEMS\Matemàticas III\`: `Serie 9_Circunferencia centro en el origen.docx` y `…_CLAVE.docx`. Datos en el bloque "serie9circorigen" de `rubricas-por-actividad.json` (sólo título y ejercicios; el resto se toma de "serie8circorigen"); se genera con `generar-serie-circunferencia.ps1 -Serie serie9circorigen`.

## 2026-11-16 (Matemáticas 3, Tema 7: Circunferencia con centro en (h,k))
- A pedido de Carmen, nueva página **`matematicas-3/tema-07-circunferencia-centro-hk.html`** con el contenido del subtema «Centro (h,k)», enlazada desde el bloque de ese subtema en `tema-07-circunferencia.html`. Aquí los alumnos **encuentran la ecuación general**.
  Contenido: qué se estudia; la **ecuación ordinaria** (x − h)² + (y − k)² = r² con su figura y el aviso de los signos; 2 ejemplos (de los datos a la ecuación y de la ecuación al centro y radio); **de la ordinaria a la general** (la forma x² + y² + Dx + Ey + F = 0, repaso del binomio al cuadrado y 4 pasos: escribir la ordinaria, desarrollar, pasar r² a la izquierda y juntar los números);
  5 ejemplos de la ecuación general (centro (3, −2) y r = 4 → x² + y² − 6x + 4y − 3 = 0; centro (−2, 5) y r = 3; centro (4, 0) y r = 5 con k = 0; centro (2, −1) que pasa por (5, 3); y extremos de un diámetro (−1, 2) y (5, −6), con el punto medio en fracciones apiladas); «Para comprobar tu resultado» (D = −2h, E = −2k, F = h² + k² − r²); y un resumen.
- Pendiente: esta página aún no tiene ejercicios con revisión automática ni rúbrica con la matriz (se pueden agregar si Carmen los quiere). El subtema «Ecuación general» (de la general al centro y al radio, completando cuadrados) sigue «Próximamente».
- A pedido de Carmen, en `tema-07-circunferencia-centro-hk.html` se agregaron los **100 ejercicios con revisión automática** (10 al azar; botón «Otros 10 ejercicios»; pistas por casilla y solución con el desarrollo) y la **rúbrica con la matriz de niveles**.
  El banco: 35 de **centro y radio → ecuación general** (D, E, F), 20 de **centro y un punto → r² y ecuación general**, 10 de **extremos de un diámetro → centro, r² y ecuación general** (6 casillas), 15 de **ecuación ordinaria → centro y radio** y 20 de **ecuación ordinaria → ecuación general**. Hay casos con h o k negativos y con h = 0 o k = 0. Las respuestas son enteros (se acepta el guion o el signo −; hay un botón −).
  Se comprobó con 500 ejercicios generados que la respuesta correcta siempre se acepta. Rúbrica en la entrada "circhk" de `rubricas-por-actividad.json` (Comunicación, Representación algebraica, Modelación y Argumentación); guía en Word regenerada (ahora con 30 rúbricas).

## 2026-11-16 (Matemáticas 3, Tema 7: Circunferencia, ecuación general)
- A pedido de Carmen, nueva página **`matematicas-3/tema-07-circunferencia-ecuacion-general.html`** con el contenido del subtema «Ecuación general» (el camino contrario al subtema anterior: de la ecuación general al centro y al radio), enlazada desde el bloque de ese subtema en `tema-07-circunferencia.html`.
  Contenido: cómo reconocer una circunferencia (A = C y sin término xy; si A = C ≠ 1, dividir entre A); **completar cuadrados** (la mitad del coeficiente, su cuadrado, y sumarlo a los dos lados) con un aviso para no equivocarse; los **5 pasos** para encontrar el centro y el radio;
  6 ejemplos (x² + y² − 6x + 4y − 3 = 0 → centro (3, −2) y radio 4; centro con coordenada negativa; cuando falta el término en y; 3x² + 3y² − 12x + 6y − 12 = 0 dividiendo entre 3; un caso que es sólo un punto y otro sin puntos); tabla de r² positivo, cero o negativo; un atajo con fórmulas (h = −D/2, k = −E/2, r² = h² + k² − F, con fracciones apiladas) para revisar; y un resumen.
- Pendiente: esta página aún no tiene ejercicios con revisión automática ni rúbrica con la matriz. Con ella, el tema Circunferencia ya tiene sus tres subtemas con contenido; queda sin serie en Word «Centro (h,k)» y «Ecuación general».
- A pedido de Carmen, en `tema-07-circunferencia-centro-origen.html` se quitó la sección «Con la circunferencia x² + y² = 25» (la tabla de puntos sobre, dentro y fuera). Se conserva la regla de «¿Un punto está en la circunferencia?» y los ejercicios.

## 2026-11-16 (enlace al siguiente tema o subtema)
- A pedido de Carmen, al final de cada página (después de la rúbrica, si la tiene) hay un botón que manda **al tema o subtema siguiente**. Estilo nuevo `.page-next` en `assets/style.css`; el HTML es un `<div class="page-next">` con una etiqueta («Siguiente tema» o «Siguiente subtema») y el enlace, justo antes del pie de página.
  Páginas con el enlace: **Introducción a las cónicas** → Circunferencia; **Circunferencia** (página del tema) → Parábola; **Centro (0,0)** → Centro (h,k); **Centro (h,k)** → Ecuación general; **Ecuación general** → Parábola (siguiente tema).
- Convención para las páginas que vengan: al terminar una página (rúbrica incluida) agregar este bloque con el siguiente tema o subtema. Las páginas anteriores de otras materias (Matemáticas 1, 2 y el resto de Matemáticas 3) todavía no lo tienen.

## 2026-11-16 (Apuntes de clase en PDF: introducción a las cónicas y circunferencia)
- A pedido de Carmen, **apuntes de clase en PDF** (2 páginas cada uno, tamaño carta, con espacio para nombre y grupo y «Mis notas»), uno por clase:
  `apunte-conicas-introduccion.pdf` (qué son, las 4 cónicas con dibujos en 3D, ecuación general, tabla de A y C, ejemplos, cónicas degeneradas); `apunte-circunferencia-centro-origen.pdf` (definición y elementos, x² + y² = r², sobre/dentro/fuera, gráfica, 4 ejemplos);
  `apunte-circunferencia-centro-hk.pdf` (ecuación ordinaria, de la ordinaria a la general, 5 ejemplos, D = −2h, E = −2k, F = h² + k² − r²) y `apunte-circunferencia-ecuacion-general.pdf` (completar cuadrados, 5 pasos, 4 ejemplos, r² positivo/cero/negativo, atajo).
  Se hicieron cuatro porque «esta clase» podía ser Centro (h,k) o Ecuación general (los dos subtemas que se acababan de escribir).
- Los PDF están en `matematicas-3/materiales/` y en `Escritorio\IEMS\Matemàticas III\`. Cada página de clase tiene arriba un botón «Descargar el apunte de esta clase (PDF)» (estilo `.apunte-link` en `assets/style.css`).
- Cómo se generan: los .html fuente están en `materiales-fuente/apuntes/` (con `apunte.css`) y `generar-apuntes.ps1` los imprime a PDF con Microsoft Edge sin ventana (las figuras 3D de las cónicas se dibujan con three.js al imprimir, así que hace falta internet). No se pudo abrir el PDF terminado desde aquí: se revisó el diseño en el navegador a tamaño carta y que cada PDF tenga 2 páginas.

## 2026-11-16 (botón «siguiente» en todas las páginas de Matemáticas 1, 2 y 3)
- A pedido de Carmen, el botón de **siguiente tema o subtema** (`.page-next`) se agregó también a las páginas anteriores: **57 páginas** más, para un total de 62 (Matemáticas 1: 23, Matemáticas 2: 9 y Matemáticas 3: 30, contando las de cónicas y circunferencia). El botón queda al final de la página, **después de la rúbrica** si la tiene, justo antes del pie.
  Reglas: la **página de un tema** manda al siguiente tema; cada **subtema** manda al siguiente subtema del mismo tema y el **último subtema** manda al siguiente tema; la **última página de cada curso** dice «Fin del temario» y regresa al temario. El orden de los subtemas es el que tienen en la página de su tema.
  Cambios de recorrido a tener presentes: en Matemáticas 3, el Tema 6 manda a «Introducción a las cónicas» (que va antes de Circunferencia). No se tocaron las páginas de prueba `prueba-ax-cuadrada*.html`.
- Se comprobó en el navegador que las 62 páginas tienen el botón, que los 62 enlaces abren su destino y que en las 26 páginas con rúbrica el botón queda después de ella.

## 2026-11-16 (ejercicios de Centro (h,k): sólo con radio entero)
- A pedido de Carmen, en `tema-07-circunferencia-centro-hk.html` se quitaron los ejercicios cuyo r² no es un cuadrado perfecto (por ejemplo, extremos del diámetro (0, −6) y (6, 0), con r² = 18). Ahora, en los ejercicios de **centro y un punto** y de **extremos de un diámetro**, el radio siempre es entero: la distancia sale de ternas como 3-4-5, 5-12-13 y 6-8-10 (o de puntos sobre un eje). Los de ecuación ordinaria y de centro y radio ya tenían radio entero.
- También se arregló el formato: cada etiqueta («r² =», «D =», …) queda pegada a su casilla, aunque la pantalla sea angosta. Se comprobó con 600 ejercicios generados: ninguno con radio no entero y todas las respuestas correctas se aceptan.
- A pedido de Carmen, en `tema-07-circunferencia-centro-hk.html`, justo después de los «Pasos para encontrar la ecuación general», hay un recuadro «¿Olvidaste cómo se desarrolla un binomio al cuadrado?» con un enlace a la sección «Binomio al cuadrado: cómo se desarrolla» del Tema 6 (`tema-06-binomio-al-cuadrado-y-tcp.html#binomio-al-cuadrado`), para repasar y regresar.

## 2026-11-16 (Centro (h,k): escribir la ecuación general y ver la circunferencia)
- A pedido de Carmen, en los ejercicios de `tema-07-circunferencia-centro-hk.html` ya **no se piden D, E y F por separado**: el alumno **escribe la ecuación general completa** en una casilla (por ejemplo `x² + y² − 6x + 4y − 3 = 0`), con botones x², y², +, −, =, 0 debajo (o con ^2 para el exponente). La página la lee en cualquier orden y con o sin espacios, exige que esté **igualada a cero** y, si falla, dice cuál coeficiente está mal (x², y², el de x, el de y o el número solo).
  Los de centro y un punto piden además r², y los de extremos de un diámetro piden h, k y r²; los de ecuación ordinaria → centro y radio no cambian.
- Al comprobar, la solución **dibuja la circunferencia** (cuadrícula con ejes, centro, radio y su valor, a escala), en los 100 ejercicios.
- Se comprobó con 600 ejercicios generados, escribiendo la ecuación de tres formas distintas (con ², con ^2 sin espacios y desordenada): las 600 se aceptan y las 600 muestran el dibujo.
- Se juntaron en un solo recuadro verde «Para desarrollar los paréntesis» el recordatorio del binomio al cuadrado y el enlace para repasarlo (ya no hay un segundo recuadro). La rúbrica (entrada "circhk") se ajustó: ya no habla de «dar D, E y F» sino de «escribir la ecuación general»; guía en Word regenerada.

## 2026-11-16 (Circunferencia, ecuación general: ejercicios y rúbrica)
- A pedido de Carmen, en `tema-07-circunferencia-ecuacion-general.html` se agregaron los **100 ejercicios con revisión automática** (10 al azar; botón «Otros 10 ejercicios»; pistas y solución con todos los pasos de completar cuadrados) y la **rúbrica con la matriz de niveles** (queda antes del botón de siguiente tema).
  El banco: 40 de **x² + y² + Dx + Ey + F = 0** (con ecuación ordinaria, centro y radio), 20 de **A = C ≠ 1** (hay que dividir entre A primero), 20 de **¿qué representa?** (una circunferencia, un solo punto o ningún punto, según r² positivo, 0 o negativo) y 20 de **¿es una circunferencia?** (8 que sí y 12 que no, comparando A y C).
  En los dos primeros grupos el alumno **escribe la ecuación ordinaria** (por ejemplo `(x − 3)² + (y + 2)² = 16`, con botones o con ^2; la página la lee en cualquier orden) y además h, k y r; todos con radio entero. La solución **dibuja la circunferencia** cuando existe.
  Se comprobó con 600 ejercicios generados (la ecuación ordinaria escrita de dos formas distintas): las 600 respuestas correctas se aceptan. Rúbrica en la entrada "circgeneral" de `rubricas-por-actividad.json` (Comunicación, Representación algebraica, Modelación y Argumentación); guía en Word regenerada (ahora con 31 rúbricas).
- Con esto las tres clases de Circunferencia tienen contenido, ejercicios, rúbrica, apunte en PDF y botón de siguiente. Falta, como serie en Word, «Centro (h,k)» y «Ecuación general».

## 2026-11-16 (Matemáticas 3, Tema 7: Series 10 y 11 en Word, circunferencia con centro en (h,k))
- A pedido de Carmen, **dos series en Word** del tema Circunferencia con centro en (h,k), de 10 ejercicios cada una (misma estructura, sin repetir ejercicios), con su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 10_Circunferencia centro en (h,k).docx` y `Serie 11_Circunferencia centro en (h,k).docx` (para los alumnos, con la rúbrica) y sus `…_CLAVE.docx` (para la profesora).
  **Parte 1 (1–3):** del centro y el radio a la ecuación ordinaria y a la **ecuación general**. **Parte 2 (4–5):** el centro y un punto de la circunferencia (r² con la distancia). **Parte 3 (6–7):** los extremos de un diámetro (centro como punto medio y r²).
  **Parte 4 (8–10):** casos en que una coordenada del centro es 0 (8 y 9) y de la ecuación ordinaria al centro, el radio y la ecuación general (10). En los ejercicios 3, 5 y 7 la circunferencia se traza **con compás en hoja aparte**. Todos los radios son enteros.
  Serie 10: radios 5, 3, 6; (1, −2)→(4, 2); (−3, 4)→(3, 12); diámetros (−2, 1)–(6, 7) y (−5, −2)–(1, 6); centros (0, −3) y (5, 0); (x + 2)² + (y − 3)² = 36.
  Serie 11: centros (−2, −3), (4, −1), (−6, 2); (−1, 3)→(4, 15); (2, 2)→(−4, −6); diámetros (−3, −1)–(5, 5) y (−1, −3)–(7, 3); centros (0, 5) y (−4, 0); (x − 6)² + (y + 1)² = 25.
- Rúbrica con la **matriz de niveles** (Comunicación, Representación algebraica, Modelación y Argumentación): actividad "serie10circhk" de `rubricas-por-actividad.json` (las dos series usan la misma). Datos de cada serie en los bloques "serie10circhk" y "serie11circhk" (la Serie 11 sólo trae título y ejercicios); se generan con `generar-serie-circunferencia.ps1 -Serie serie10circhk -Rubrica serie10circhk -Plantilla serie10circhk` (y `-Serie serie11circhk`).
  Se recalcularon por separado las 20 ecuaciones generales y los puntos medios de la clave: coinciden. Guía en Word regenerada (ahora con 32 rúbricas). No se pudo abrir en Word desde aquí, así que conviene abrir los archivos una vez y revisar que cada parte quede completa en la hoja.

## 2026-11-16 (Apunte de Introducción a las cónicas en Word)
- A pedido de Carmen, **apunte para los estudiantes en Word** de la clase «Introducción a las cónicas» (2 páginas, tamaño carta, con espacio para nombre y grupo y «Mis notas»; es el mismo contenido del apunte en PDF, pero editable).
  Contenido: qué son las cónicas con las **cuatro figuras en 3D** (circunferencia, elipse, parábola e hipérbola, como imágenes), cerradas y abiertas; la ecuación general Ax² + Bxy + Cy² + Dx + Ey + F = 0 con ecuaciones de Word; «En este curso: B = 0»; la tabla de clasificación por A y C y «¿Por qué funciona?»; 5 ejemplos; «Ojo» (el coeficiente de un cuadrado que falta es 0) y las cónicas degeneradas.
- Archivo: `Escritorio\IEMS\Matemàticas III\Apunte_Introduccion a las conicas.docx` y copia para el sitio en `matematicas-3/materiales/apunte-conicas-introduccion.docx`; en la página de la clase hay un segundo botón «Descargar el apunte en Word» junto al del PDF.
- Cómo se genera: el texto está en `materiales-fuente/apuntes/apunte-conicas-word.json` (se edita ahí) y `generar-apunte-word.ps1` arma el .docx; las figuras son PNG en `materiales-fuente/apuntes/figuras/` (salen de `figura-corte.html`, impresas con Edge sin ventana). No se pudo abrir en Word desde aquí: se comprobó que el archivo esté bien formado (8 tablas, 10 ecuaciones, 4 imágenes), así que conviene abrirlo una vez y revisar el diseño.

## 2026-11-16 (Apunte de Circunferencia con centro en (0,0) en Word)
- A pedido de Carmen, **apunte para los estudiantes en Word** de la clase «Circunferencia con centro en (0,0)» (2 páginas, tamaño carta, con espacio para nombre y grupo y «Mis notas»; mismo contenido del apunte en PDF, pero editable).
  Contenido: definición y elementos (centro, radio, diámetro, cuerda; circunferencia y círculo); que es una cónica (A = C); **la ecuación x² + y² = r²** con su figura y el aviso de que a la derecha va r², no r; ¿un punto está sobre, dentro o fuera? (tabla); **la gráfica de x² + y² = 25** con los cuatro puntos de los ejes y cómo graficarla con compás; 4 ejemplos y un resumen.
- Archivo: `Escritorio\IEMS\Matemàticas III\Apunte_Circunferencia centro en el origen.docx` y copia para el sitio en `matematicas-3/materiales/apunte-circunferencia-centro-origen.docx`; en la página de la clase hay un segundo botón «Descargar el apunte en Word» junto al del PDF.
- Cómo se genera: texto en `materiales-fuente/apuntes/apunte-circunferencia-origen-word.json`, figuras PNG en `materiales-fuente/apuntes/figuras/` (salen de `figura-circunferencia.html`) y `generar-apunte-word.ps1` (ahora admite un bloque «figura a la izquierda y texto a la derecha»). No se pudo abrir en Word desde aquí: se comprobó que el archivo esté bien formado (8 tablas, 11 ecuaciones, 2 imágenes); conviene abrirlo una vez y revisar el diseño.
- Arreglo en la gráfica de x² + y² = 25 (página, apunte en PDF y figura del Word): la letra «x» del eje se encimaba con la etiqueta (5, 0); ahora queda arriba del eje. Se regeneraron los 4 PDF.

## 2026-11-16 (Apunte de Circunferencia con centro en (h,k) en Word)
- A pedido de Carmen, **apunte para los estudiantes en Word** de la clase «Circunferencia con centro en (h,k)» (mismo contenido del apunte en PDF, pero editable; con espacio para nombre y grupo y «Mis notas»).
  Contenido: **la ecuación ordinaria** (x − h)² + (y − k)² = r² con su figura y el aviso de los signos, con una tabla de ejemplos; **de la ordinaria a la ecuación general** (la forma x² + y² + Dx + Ey + F = 0, repaso del binomio al cuadrado y 4 pasos); 5 ejemplos (centro (3, −2) y r = 4; centro (−2, 5); una coordenada 0; centro y un punto; extremos de un diámetro, con el punto medio en fracciones apiladas); «Para comprobar tu resultado» (D = −2h, E = −2k, F = h² + k² − r²) y un resumen.
- Archivo: `Escritorio\IEMS\Matemàticas III\Apunte_Circunferencia centro en (h,k).docx` y copia para el sitio en `matematicas-3/materiales/apunte-circunferencia-centro-hk.docx`; en la página de la clase hay un segundo botón «Descargar el apunte en Word» junto al del PDF.
- Cómo se genera: texto en `materiales-fuente/apuntes/apunte-circunferencia-hk-word.json`, figura en `figuras/circ-hk-ecuacion.png` (sale de `figura-circunferencia.html?f=hk`) y `generar-apunte-word.ps1`, que ahora también admite fracciones apiladas (`{num|den}`), subtítulos (`h3`) y pasos numerados (`pasos`). No se pudo abrir en Word desde aquí: se comprobó que el archivo esté bien formado (11 tablas, 17 ecuaciones, 2 fracciones y 1 imagen); conviene abrirlo una vez y revisar el diseño (puede ocupar un poco más de 2 páginas).

## 2026-11-16 (Apunte de Circunferencia, ecuación general, en Word)
- A pedido de Carmen, **apunte para los estudiantes en Word** de la clase «Circunferencia: de la ecuación general al centro y al radio» (mismo contenido del apunte en PDF, pero editable; con espacio para nombre y grupo y «Mis notas»).
  Contenido: cómo reconocer una circunferencia (A = C, sin término xy; dividir entre A); **completar cuadrados** (la idea, la mitad del coeficiente y su cuadrado, y un aviso para no equivocarse); los **5 pasos** para encontrar el centro y el radio; 4 ejemplos (x² + y² − 6x + 4y − 3 = 0, centro con coordenada negativa, falta un término, 3x² + 3y² − 12x + 6y − 12 = 0); tabla de r² positivo, cero o negativo; un atajo con fórmulas (h = −D/2, k = −E/2, r² = h² + k² − F, con fracciones apiladas) para revisar; y un resumen.
- Archivo: `Escritorio\IEMS\Matemàticas III\Apunte_Circunferencia ecuacion general.docx` y copia para el sitio en `matematicas-3/materiales/apunte-circunferencia-ecuacion-general.docx`; en la página de la clase hay un segundo botón «Descargar el apunte en Word» junto al del PDF.
- Se genera con `materiales-fuente/apuntes/apunte-circunferencia-general-word.json` y `generar-apunte-word.ps1` (sin figuras). No se pudo abrir en Word desde aquí: se comprobó que el archivo esté bien formado (9 tablas, 12 ecuaciones, 4 fracciones); conviene abrirlo una vez y revisar el diseño.
- Con éste, las cuatro clases de cónicas y circunferencia tienen su apunte en PDF y en Word.

## 2026-11-16 (Matemáticas 2, Tema 4: Distancia entre dos puntos y Punto medio)
- A pedido de Carmen, dos páginas nuevas en el **Tema 4 de Matemáticas 2 (Geometría analítica: la recta)**, que eran los subtemas «Distancia entre dos puntos» y «Punto medio» (antes «Próximamente»). Los bloques de esos subtemas en `tema-04-la-recta.html` ahora tienen el enlace «Ver subtema →».
  **`matematicas-2/tema-04-distancia-entre-dos-puntos.html`:** qué se estudia; los **casos sencillos** (recta horizontal o vertical, con valor absoluto); **el caso general** con una figura (A(1, 2) y B(5, 5), el triángulo rectángulo de catetos 4 y 3 e hipotenusa 5) y la fórmula d = √((x₂ − x₁)² + (y₂ − y₁)²) con el teorema de Pitágoras; el aviso de los signos negativos; 4 pasos; 4 ejemplos (la terna 3-4-5, coordenadas negativas con la terna 5-12-13, una raíz no exacta √34 ≈ 5.83, y ¿qué tipo de triángulo es? con A(−1, 1), B(2, 5), C(6, 2): isósceles y rectángulo); y un resumen.
  **`matematicas-2/tema-04-punto-medio.html`:** qué se estudia; la idea del **promedio** con una figura (A(1, 2), B(7, 6) y M(4, 4)); la fórmula M = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2) con fracciones apiladas; el punto medio **con regla y compás** (mediatriz, sin medir); 4 pasos; 5 ejemplos (enteros, negativos, resultado fraccionario, **encontrar el otro extremo** y punto medio junto con la distancia); y un resumen. Las dos páginas avisan que se usarán en Matemáticas 3 con la circunferencia.
- Recorrido del Tema 4 (botones de siguiente): ordinaria → general → **distancia** → **punto medio** → Trigonometría (el botón de «Ecuación general de la recta», que iba a Trigonometría, ahora va a «Distancia entre dos puntos»; los subtemas todavía «Próximamente» —Plano cartesiano, Recta dados m y A, Recta dados A y B, Rectas perpendiculares y paralelas— no tienen página).
- Pendiente: estas dos páginas aún no tienen ejercicios con revisión automática ni rúbrica con la matriz, ni apuntes en PDF/Word (se pueden agregar si Carmen los quiere).
- A pedido de Carmen, en las dos páginas del Tema 4 de Matemáticas 2 (`tema-04-distancia-entre-dos-puntos.html` y `tema-04-punto-medio.html`) los **pasos y todos los ejemplos muestran los números sustituidos en la fórmula**, con una explicación breve debajo de cada paso (antes sólo decían «calcula las diferencias, eleva al cuadrado…»).
  Distancia: Identifica los puntos → **Sustituye en la fórmula** (d = √((x₂ − x₁)² + (y₂ − y₁)²) con los números, con paréntesis si son negativos) → Resuelve las restas → Eleva al cuadrado y suma → Saca la raíz; el aviso de los signos también muestra la sustitución completa, y el ejemplo del triángulo muestra la cadena de cada lado.
  Punto medio: Identifica los extremos → **Sustituye en la fórmula** (con las fracciones apiladas) → Suma → Divide entre 2; el ejemplo de encontrar el otro extremo plantea M = ((1 + x) ÷ 2, (−2 + y) ÷ 2) y despeja, y el último ejemplo usa las dos fórmulas.
  Estilo nuevo en esas dos páginas: cada expresión sustituida va en su propia línea, y la explicación en letra más pequeña abajo.

## 2026-11-16 (Matemáticas 2, Tema 4: ejercicios y rúbrica de Distancia entre dos puntos y Punto medio)
- A pedido de Carmen, en `matematicas-2/tema-04-distancia-entre-dos-puntos.html` y `matematicas-2/tema-04-punto-medio.html` se agregaron los **100 ejercicios con revisión automática** (10 al azar; botón «Otros 10 ejercicios»; pista cuando se falla y solución con los números sustituidos en la fórmula) y la **rúbrica con la matriz de niveles** (queda antes del botón de siguiente).
  **Distancia:** 40 con resultado entero (ternas 3-4-5, 5-12-13, 6-8-10, 8-15-17, con coordenadas negativas), 25 con raíz no exacta (se escribe el número que queda dentro de la raíz), 20 de puntos en una recta horizontal o vertical y 15 del perímetro de un triángulo rectángulo (suma de las tres distancias).
  **Punto medio:** 40 con resultado entero, 20 con resultado fraccionario (se acepta entero, decimal con punto o fracción tipo −3/2), 25 de encontrar el otro extremo y 15 de punto medio y longitud (3 casillas). Se comprobó con 1 200 ejercicios generados (600 por página, escribiendo la respuesta de distintas formas): todas las respuestas correctas se aceptan.
  Rúbricas en las entradas "distancia2" (Comunicación, Representación geométrica, Representación algebraica y Argumentación) y "puntomedio2" (Comunicación, Representación algebraica, Modelación y Argumentación) de `rubricas-por-actividad.json`; guía en Word regenerada (ahora con 34 rúbricas).
- A pedido de Carmen, en la página del punto medio ya no se llama **M** sino **Pₘ** (con la m como subíndice): fórmula, figura, pasos, ejemplos, ejercicios (enunciados, casillas y soluciones) y la rúbrica (en ésta, en texto plano, «Pm»).

## 2026-11-16 (Matemáticas 1, Tema 7: video del punto medio con regla y compás)
- A pedido de Carmen, **video con voz (3 min 21 s) para encontrar el punto medio de un segmento con regla y compás, sin medir**, y una página nueva en el Tema 7 (Geometría plana) de Matemáticas 1: `matematicas-1/tema-07-punto-medio-y-bisectores.html`. El bloque «Punto medio y bisectores» de `tema-07-geometria-plana.html` ahora tiene el enlace «Ver subtema →».
  El video muestra: qué es el punto medio; el material (compás y regla, la regla sólo traza rectas); paso 1 (arcos desde A, arriba y abajo, con la abertura un poco mayor que la mitad); paso 2 (la misma abertura desde B; los cruces son C y D); paso 3 (unir C y D); paso 4 (la recta CD corta al segmento en el punto medio, Pₘ); la comprobación con el compás centrado en Pₘ; por qué funciona (el rombo ACBD y la mediatriz); y un resumen para recordar.
  La página tiene: objetivo, definiciones (punto medio y mediatriz), material, el video, los 4 pasos para el cuaderno, «¿Por qué funciona?» y enlaces a Bisectriz e incentro (Tema 9) y al punto medio con coordenadas de Matemáticas 2. Botón de siguiente: Ángulos.
- Archivos: `matematicas-1/materiales/punto-medio-regla-y-compas.mp4` y `…-portada.jpg`. Se genera con `materiales-fuente/generar-video-punto-medio.html` y el guion de voz `materiales-fuente/voz/punto-medio-regla-y-compas.json` (voz Sabina; el punto medio se dice «pe eme»), igual que los otros videos. Se comprobó la duración, la resolución y que el audio suene en todo el video; no se pudo ver el video completo cuadro por cuadro desde aquí, conviene verlo una vez.

## 2026-11-16 (Matemáticas 2, Tema 4: clasificar triángulos según sus lados)
- A pedido de Carmen, en `matematicas-2/tema-04-distancia-entre-dos-puntos.html` hay una **sección nueva «Clasificar un triángulo según la longitud de sus lados»** (equilátero, isósceles, escaleno: se calculan las tres distancias con la fórmula y se comparan) y **25 ejercicios nuevos de clasificación** dentro del banco, que ahora tiene **100**: 30 con resultado entero, 20 con raíz no exacta, 15 en recta horizontal o vertical, 10 de perímetro de un triángulo rectángulo y 25 de clasificar el triángulo (5 equiláteros —con un vértice del tipo (a + m, b + m√3)—, 10 isósceles y 10 escalenos; nunca tres puntos en línea).
  El estudiante elige Equilátero / Isósceles / Escaleno; si falla, ve la pista y la solución con las tres distancias sustituidas en la fórmula. Se comprobó con 800 ejercicios generados: todas las respuestas correctas se aceptan y la clasificación es consistente.
- La rúbrica «distancia2» (con la matriz) ahora incluye la clasificación de triángulos por sus lados; guía en Word regenerada.

## 2026-11-16 (Matemáticas 2, Tema 4: coordenadas con fracciones en Distancia y Punto medio)
- A pedido de Carmen, en `matematicas-2/tema-04-distancia-entre-dos-puntos.html` y `matematicas-2/tema-04-punto-medio.html`:
  **Liga a «Operaciones con fracciones»** (`tema-01-operaciones-con-fracciones.html`, que ya existía en el Tema 1 con pasos, ejemplos y 100 ejercicios): un recuadro «Repasa las operaciones con fracciones» con enlaces directos a «sumar y restar», «multiplicar» y «dividir», y otro enlace en las instrucciones de los ejercicios.
  **Material nuevo en cada página, sección «Cuando las coordenadas son fracciones»:** una tabla de «las operaciones con fracciones que vas a necesitar» (denominador común, dividir entre 2 = multiplicar por ½, elevar una fracción al cuadrado, raíz de una fracción), los pasos y ejemplos resueltos con los números sustituidos.
  Distancia: distancia exacta con resultado fraccionario (A(½, ¼) y B(2, 9⁄4): d = 5⁄2), raíz que no es exacta (d = √13⁄2 ≈ 1.80, y el número dentro de la raíz, 13⁄4) y clasificar un triángulo con vértices fraccionarios (isósceles).
  Punto medio: Ejemplo 6 (coordenadas con fracciones), Ejemplo 7 (distinto denominador, con mcm) y Ejemplo 8 (el otro extremo con fracciones). Para no poner una fracción dentro de otra, la división se escribe «÷ 2».
- **Ejercicios (el banco sigue siendo de 100; salen 10 al azar):**
  Distancia: ahora 18 enteros, 12 de raíz no exacta, 8 de recta horizontal/vertical, 5 de perímetro, 20 de clasificar (4 equiláteros con √3, 8 isósceles, 8 escalenos) y **37 con coordenadas fraccionarias** (15 de distancia exacta con resultado en fracción, 10 de la fracción dentro de la raíz, 5 de recta horizontal/vertical y 7 de clasificar triángulos con vértices fraccionarios).
  Punto medio: 25 enteros, 12 de resultado fraccionario, 13 del otro extremo, 10 de punto medio y longitud y **40 con coordenadas fraccionarias** (25 de punto medio y 15 del otro extremo).
  Las fracciones se escriben con «/» (por ejemplo 5/8); en las de fracciones se acepta también el decimal con 3 cifras. Si el estudiante falla, ve la pista y la solución con cada paso (denominador común, suma o resta, ÷ 2 o cuadrado y raíz).
- Se comprobó con generación automática: 2 000 ejercicios por página sin errores de texto, 1 200 de punto medio y 444 de distancia con fracciones (las respuestas correctas se aceptan y las incorrectas se rechazan; la clasificación de triángulos coincide con el cálculo independiente).
- Estilo: en `assets/style.css` la barra de la raíz cuadrada ahora queda por encima cuando el radicando lleva fracciones apiladas.
- Las rúbricas «distancia2» y «puntomedio2» (con la matriz) mencionan ahora las coordenadas fraccionarias (evidencia, qué observar y errores típicos); guía en Word regenerada.

## 2026-11-16 (Matemáticas 2, Tema 1: sumas y restas combinadas con tres o cuatro fracciones)
- A pedido de Carmen, en `matematicas-2/tema-01-operaciones-con-fracciones.html`:
  **Material nuevo «Sumas y restas combinadas»** (después de «Sumar y restar»): el recuadro de pasos (mcm de todos los denominadores, convertir todas las fracciones, operar los numeradores en orden) con tres ejemplos —3 fracciones con suma y resta, dos restas con simplificación, y 4 fracciones— y el aviso de que cada signo afecta sólo a la fracción que le sigue (con un ejemplo con la primera fracción negativa).
  **Banco nuevo de 100 ejercicios** «Ejercicios: sumas y restas combinadas» (10 al azar; botón «Otros 10 ejercicios»; aparte del banco anterior, con enlace desde sus instrucciones): 55 con tres fracciones y 45 con cuatro, siempre combinando sumas y restas, de mcm chico (hasta 12) a más grande (hasta 72); algunos empiezan con una fracción negativa. El resultado se escribe simplificado; si falla, ve la pista (por ejemplo, que el signo − resta el numerador o que no se suman los denominadores) y la solución con el mcm, las fracciones convertidas, la operación de los numeradores y la simplificación.
- Se comprobó con 600 ejercicios generados: las respuestas correctas se aceptan, las incorrectas se rechazan y no hay resultados en cero ni textos con errores.
- Rúbrica «fraccionesops» actualizada (evidencia y error típico de las sumas y restas combinadas); guía en Word regenerada.

## 2026-11-16 (Matemáticas 2, Tema 1: multiplicaciones y divisiones combinadas, y Jerarquía de operaciones con fracciones)
- A pedido de Carmen, en `matematicas-2/tema-01-operaciones-con-fracciones.html`: **material nuevo «Multiplicaciones y divisiones combinadas»** (cada ÷ se cambia por · con la inversa de la fracción que sigue; se multiplican todos los numeradores y denominadores; se simplifica y se revisa el signo; con tres ejemplos de 3 y 4 fracciones y consejos) y un **banco nuevo de 100 ejercicios** (10 al azar, botón «Otros 10 ejercicios»): 70 con tres fracciones o con cuatro sencillas, 20 con cuatro fracciones y 10 con fracciones negativas; siempre combinando · y ÷. El resultado se escribe simplificado; si falla ve una pista (no invertir, signo) y la solución paso a paso. Se comprobó con 600 ejercicios generados. Las instrucciones del primer banco enlazan a los dos bancos nuevos.
- A pedido de Carmen, **página nueva `matematicas-2/tema-01-jerarquia-de-operaciones-con-fracciones.html`** (Matemáticas 2, Tema 1): objetivo; recuadro «Sólo para recordar» con la liga a la Jerarquía de operaciones de Matemáticas 1 (la que ya existía, con enteros) y a Operaciones con fracciones; el orden (paréntesis, potencias y raíces, × y ÷, + y −) aplicado a fracciones, con una tabla y los errores típicos; 5 ejemplos paso a paso con las fracciones apiladas (× antes de +, con paréntesis, con potencia y división, paréntesis + ÷ + suma, y un grupo dentro de otro con ( ) y [ ]); y **100 ejercicios con revisión automática** (30 con dos operaciones, 40 con potencias o paréntesis y 30 con grupos dentro de grupos; 10 al azar). Si el estudiante falla, la página muestra cómo va quedando toda la expresión en cada paso, con la operación hecha y el mcm; si operó de izquierda a derecha, se lo dice. Con rúbrica de la matriz («jerarquiafrac»).
  En el Tema 1 (`tema-01-numeros-racionales.html`) el subtema «Jerarquía de operaciones» ahora lleva a la página nueva y, aparte, queda la liga «Sólo para recordar: Jerarquía de operaciones en Matemáticas 1 (con enteros)».
- Se comprobó con 800 ejercicios generados: el resultado de cada uno coincide con un cálculo independiente, cada línea de la solución vale lo mismo que el ejercicio, las respuestas correctas se aceptan y las incorrectas se rechazan.
- Guía en Word de rúbricas regenerada (ahora con la rúbrica de la jerarquía con fracciones).

## 2026-11-22 (Serie 12 en Word: Circunferencia, de la ecuación general al centro y al radio)
- A pedido de Carmen, **Serie 12 en Word** de 10 ejercicios (misma estructura que las Series 8 a 11), con su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 12_Circunferencia ecuacion general.docx` (para los alumnos, con la rúbrica) y `Serie 12_Circunferencia ecuacion general_CLAVE.docx` (para la profesora). También se copió a esa carpeta el apunte `Apunte_Circunferencia ecuacion general.docx`, que faltaba ahí.
- Ejercicios: Parte 1, completar cuadrados con A = C = 1 (x² + y² − 8x + 2y + 8 = 0; x² + y² + 6x − 10y + 18 = 0; x² + y² − 4x + 6y − 12 = 0); Parte 2, falta un término (x² + y² − 10x − 11 = 0; x² + y² + 8y + 7 = 0); Parte 3, A = C distinto de 1 (2x² + 2y² + 8x − 12y − 24 = 0; 3x² + 3y² − 6x + 18y − 18 = 0); Parte 4, ¿siempre es una circunferencia? (un solo punto, ningún punto y A ≠ C, con casillas «Representa» y renglones de «Porque»). Las gráficas con compás son los ejercicios 3, 5 y 7. Todos los radios son enteros; ninguno repite los ejemplos del apunte.
- Rúbrica con la **matriz de niveles** (Comunicación, Representación algebraica, Modelación y Argumentación): actividad `serie12circgeneral` de `rubricas-por-actividad.json`. Los datos de la serie están en el bloque `serie12circgeneral` del mismo archivo; se genera con `generar-serie-circunferencia.ps1 -Serie serie12circgeneral -Rubrica serie12circgeneral -Plantilla serie12circgeneral`. El generador ahora admite hasta la instrucción f).
- Guía en Word para evaluar regenerada (con la rúbrica de la Serie 12). No se pudo abrir en Word desde aquí: se comprobó que el XML esté bien formado (5 tablas y 10 ecuaciones en la serie; 20 en la clave) y que cada respuesta de la clave se calculó con h = −D/2, k = −E/2, r² = h² + k² − F; conviene abrirla una vez y revisar el diseño.

## 2026-11-22 (Serie 13 en Word: Circunferencia con centro en (h,k))
- A pedido de Carmen, **Serie 13 en Word** de circunferencia con centro en (h,k): 10 ejercicios en 4 partes (misma estructura que las Series 10 y 11, sin repetir ejercicios de ellas) con su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 13_Circunferencia centro en (h,k).docx` (para los alumnos, con la rúbrica) y `Serie 13_Circunferencia centro en (h,k)_CLAVE.docx` (para la profesora).
- Ejercicios: centros (1, 4), (−5, −2), (3, −4) con radios 6, 5, 4; centro (−2, 1) que pasa por (3, 13) y centro (−3, −1) que pasa por (1, −4); diámetros (−7, −6)–(5, 10) y (2, −7)–(2, −1); centros (0, 2) y (−3, 0); y (x + 5)² + (y + 4)² = 49. Las gráficas con compás son los ejercicios 3, 5 y 7.
- Rúbrica con la matriz: la misma actividad «serie10circhk» (ahora titulada «Series 10, 11 y 13»). Datos en el bloque «serie13circhk» de `rubricas-por-actividad.json`; se genera con `generar-serie-circunferencia.ps1 -Serie serie13circhk -Rubrica serie10circhk -Plantilla serie10circhk`. Guía en Word para evaluar regenerada. Se comprobó que el XML esté bien formado (5 tablas y 5 ecuaciones en la serie; 23 ecuaciones en la clave); conviene abrirla una vez en Word y revisar el diseño.

## 2026-11-22 (Serie 14 en Word: Circunferencia con centro en (0,0))
- A pedido de Carmen, **Serie 14 en Word** de circunferencia con centro en (0,0): 10 ejercicios en 4 partes (misma estructura que las Series 8 y 9, sin repetir sus ejercicios) con su clave. Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 14_Circunferencia centro en el origen.docx` (para los alumnos, con la rúbrica) y `Serie 14_Circunferencia centro en el origen_CLAVE.docx` (para la profesora).
- Ejercicios: radios 8 y 13 y diámetro 20 (ecuación x² + y² = r²); ecuaciones x² + y² = 9, x² + y² = 81 y 4x² + 4y² = 64 (radio, diámetro, cortes con los ejes y gráfica con compás); circunferencias que pasan por (−3, −4) y por (12, −16); y puntos sobre, dentro o fuera de x² + y² = 64 y de x² + y² = 169.
- Rúbrica con la matriz: la misma actividad «serie8circorigen» (ahora titulada «Series 8, 9 y 14»). Datos en el bloque «serie14circorigen» de `rubricas-por-actividad.json`; se genera con `generar-serie-circunferencia.ps1 -Serie serie14circorigen -Rubrica serie8circorigen -Plantilla serie8circorigen`. Guía en Word para evaluar regenerada. Se comprobó que el XML esté bien formado; conviene abrir los archivos una vez en Word y revisar el diseño.

## 2026-11-22 (Matemáticas 3, Tema 8: notas de Parábola)
- A pedido de Carmen, la página `matematicas-3/tema-08-parabola.html` (antes con tres subtemas «Próximamente») ya tiene las **notas completas de Parábola**, todo en una sola página con tres secciones a las que lleva el bloque «Subtemas»:
  **Introducción:** qué es una parábola (puntos a la misma distancia del foco y de la directriz; corte del cono paralelo a un lado), figura de y² = 8x con foco, directriz, eje, lado recto y un punto P con PF = PD, y sus elementos (foco, directriz, eje, vértice, p y lado recto).
  **Vértice (0,0):** deducción de y² = 4px paso a paso, tabla de las cuatro direcciones, lado recto (4|p|, extremos (p, ±2p)), 5 ejemplos (de la ecuación a sus elementos, abre hacia abajo, a partir del foco, de la directriz y de un punto), pasos para graficar y la conexión con f(x) = ax² del Tema 5 (p = 1/4a, con fracciones apiladas).
  **Vértice (h,k):** (y − k)² = 4p(x − h) y (x − h)² = 4p(y − k), tabla con foco, directriz, eje y extremos del lado recto, gráfica de (y − 2)² = 8(x + 1) y 4 ejemplos (dos de la ecuación a sus elementos, y dos para encontrar la ecuación con el vértice y el foco o con el foco y la directriz).
  **Ecuación general:** cuándo es parábola (A = 0 o C = 0), los 6 pasos para pasar de la general a la ordinaria completando cuadrados, y 5 ejemplos (eje horizontal, eje vertical, coeficiente distinto de 1, p no entero con fracciones apiladas, y de la ordinaria a la general). Cierra con un resumen.
- En el temario (`matematicas-3/index.html`) los subtemas de Parábola ahora dicen «Vértice (0,0)» y «Vértice (h,k)» (la parábola tiene vértice, no centro); en las páginas de Elipse e Hipérbola queda «Centro».
- Se comprobó a mano cada ejemplo (ecuaciones, vértices, focos, directrices y lados rectos), que el HTML esté balanceado y que las dos figuras se dibujen bien.
- Pendiente (si Carmen los quiere): apunte en PDF/Word de la clase, ejercicios con revisión automática y rúbrica con la matriz, y una Serie en Word, como en Circunferencia.

## 2026-11-25 (Serie 3 en Word: Circunferencia con centro en (0,0))
- A pedido de Carmen, la **Serie 3** en Word de circunferencia con centro en (0,0): son exactamente los 10 ejercicios de la Serie 14 (misma hoja, mismas 4 partes y misma rúbrica con la matriz), sólo con el título «Serie 3». Archivos en `Escritorio\IEMS\Matemàticas III\`: `Serie 3_Circunferencia centro en el origen.docx` (para los alumnos) y `…_CLAVE.docx` (para la profesora).
- Se genera con `generar-serie-circunferencia.ps1 -Serie serie14circorigen -Titulo "Serie 3. Circunferencia con centro en (0,0)" -ClaveTitulo "..."` (el script ahora acepta `-Titulo` y `-ClaveTitulo` para cambiar el número de una serie sin repetir sus ejercicios). Se comprobó que el XML esté bien formado; conviene abrirla una vez en Word.

## 2026-11-28 (Series 15, 16 y 17 en Word: evaluaciones de circunferencia, una por subtema)
- Carmen pidió primero una sola serie que evaluara los tres subtemas de circunferencia; después prefirió **evaluaciones independientes**, así que se cambió por tres series, cada una con la misma estructura (10 ejercicios en 4 partes), las instrucciones y la rúbrica con la matriz de las series de práctica de su subtema. Archivos en `Escritorio\IEMS\Matemàticas III\`, cada uno con su `_CLAVE.docx`:
  **Serie 15. Evaluación: circunferencia con centro en (0,0)** (`Serie 15_Evaluacion circunferencia centro en el origen.docx`): radios 12 y 14 y diámetro 18; x² + y² = 25, x² + y² = 49 y 3x² + 3y² = 48 (gráficas con compás); pasa por (8, −6) y por (−9, 12); puntos sobre, dentro o fuera de x² + y² = 36 y de x² + y² = 289 (B(12, −12) queda dentro por muy poco: 288 < 289).
  **Serie 16. Evaluación: circunferencia con centro en (h,k)** (`Serie 16_Evaluacion circunferencia centro en (h,k).docx`): centros (4, 3), (−1, −6), (−3, 2) con radios 2, 7, 4; centro (3, −2) que pasa por (−2, 10) y centro (1, 1) que pasa por (4, 5); diámetros (−4, −3)–(8, 13) y (−6, 1)–(0, 1); centros (0, −4) y (6, 0) (esta última pasa por el origen: F = 0); y (x − 3)² + (y + 7)² = 64. Gráficas con compás: 3, 5 y 7.
  **Serie 17. Evaluación: circunferencia, de la ecuación general al centro y al radio** (`Serie 17_Evaluacion circunferencia ecuacion general.docx`): x² + y² − 2x − 4y − 20 = 0, x² + y² + 10x + 6y + 18 = 0, x² + y² + 2x − 8y + 8 = 0; x² + y² + 6x − 27 = 0 y x² + y² − 10y + 9 = 0; 2x² + 2y² − 12x + 4y − 30 = 0 y 3x² + 3y² + 12x + 6y − 12 = 0; un solo punto (x² + y² − 8x − 6y + 25 = 0), ningún punto (x² + y² + 2x + 10y + 30 = 0) y A ≠ C (x² + 4y² + 6x − 8y − 3 = 0). Gráficas con compás: 3, 5 y 7.
- Ningún ejercicio repite los de las Series 8 a 14. Rúbricas con la matriz: las mismas actividades de práctica, ahora tituladas «Series 8, 9, 14 y 15», «Series 10, 11, 13 y 16» y «Series 12 y 17». Datos en los bloques `serie15evalorigen`, `serie16evalhk` y `serie17evalgeneral` de `rubricas-por-actividad.json`; se generan con `generar-serie-circunferencia.ps1 -Serie <bloque> -Rubrica <actividad> -Plantilla <actividad>` (actividades `serie8circorigen`, `serie10circhk` y `serie12circgeneral`). El generador conserva la opción `@sdf2` (un segundo juego de casillas) que se agregó para la versión combinada.
- Se quitó la versión combinada (bloque y rúbrica `serie15circevaluacion`); su clave se mandó a la Papelera, pero `Serie 15_Evaluacion circunferencia.docx` estaba abierto en Word y no se pudo quitar: Carmen puede cerrarlo y borrarlo.
- Guía en Word para evaluar regenerada. Se comprobó a mano cada respuesta de las claves y que el XML de los seis archivos esté bien formado; conviene abrirlos una vez en Word y revisar el diseño.
## 2026-11-28 (Sin descargas en el sitio)
- A pedido de Carmen, **ya no se puede descargar ningún documento desde el sitio**. Se quitaron los botones «Descargar el apunte de esta clase (PDF)» y «Descargar el apunte en Word» de las cuatro páginas del Tema 7 (Introducción a las cónicas y los tres subtemas de Circunferencia), y los enlaces «Descargar … (PDF)» / «Descargar ejercicios (Word)» de las páginas de los Temas 3, 4 y 5 de Matemáticas 3. Donde la sección sólo tenía la descarga se quitó completa; en los Temas 3 y 4 la sección «Materiales y tareas» ahora se llama «Tareas».
- También se sacaron del sitio los 14 documentos (PDF y Word) de `matematicas-3/materiales/`, para que no se puedan bajar ni con el enlace directo. Antes se copiaron a `Escritorio\IEMS\Respaldo documentos del sitio\`. Los videos y sus portadas siguen en el sitio.
- `generar-apuntes.ps1` ahora guarda los PDF en `Escritorio\IEMS\`, fuera del sitio, y la regla quedó en CLAUDE.md («Sin descargas»). Se quitó el estilo `.apunte-link` que ya no se usa.

## 2026-11-28 (Procedimientos por renglones y gráfica en los ejercicios de centro (h,k))
- A pedido de Carmen, **los procedimientos se escriben por renglones**, un cálculo en cada renglón, en lugar de encadenarlos en una sola línea (por ejemplo, r² = 3² + 4² / r² = 9 + 16 / r² = 25). Nuevo estilo `.calc` en `assets/style.css` (renglones con una línea verde-lima a la izquierda). Ya está aplicado en los ejemplos y en las soluciones de los ejercicios de **Circunferencia con centro en (0,0)** y **con centro en (h,k)** (incluido el ejemplo 1: «Sustituye…» y «Simplifica…» ahora van en renglones separados). La regla quedó en CLAUDE.md. Falta aplicarla en las demás páginas (ecuación general, introducción a las cónicas, parábola y temas anteriores).
- En los ejercicios de **Circunferencia con centro en (h,k)** cada tarjeta tiene ahora un botón **«Ver la gráfica»** que muestra la circunferencia del ejercicio (centro, radio y cuadrícula). Se revisó en la vista previa: los renglones y la gráfica se ven bien y no hay errores.

## 2026-11-28 (Matemáticas 3, Tema 9: notas de Elipse)
- A pedido de Carmen («una introducción de elipse y por separado el contenido de elipse con centro en el origen, fuera de él y de la ecuación general»), el Tema 9 ya tiene sus **notas completas**. La página `matematicas-3/tema-09-elipse.html` (antes con tres subtemas «Próximamente») ahora es la portada del tema: qué es una elipse, una figura con centro, focos y vértices, y cuatro bloques que llevan a cuatro páginas por separado:
  **Introducción** (`tema-09-elipse-introduccion.html`): definición (suma constante 2a de las distancias a los dos focos, con figura de un punto P y sus distancias d₁ y d₂), comparación con la circunferencia, corte del cono con un plano inclinado (enlace al dibujo 3D de la Introducción a las cónicas), cómo trazarla con un hilo (método del jardinero) y con regla y compás punto por punto, sin medir; sus elementos (focos, centro, vértices, eje mayor 2a, eje menor 2b, distancia focal 2c, lado recto) con figura, la relación a² = b² + c² explicada con el triángulo C, F, B, lado recto 2b²/a, excentricidad c/a con una figura de tres elipses, 3 ejemplos y resumen.
  **Centro (0,0)** (`tema-09-elipse-centro-origen.html`): x²/a² + y²/b² = 1 (horizontal) y x²/b² + y²/a² = 1 (vertical), de dónde sale la ecuación (paso a paso), cómo saber si es horizontal o vertical (a² es el denominador más grande), tabla de elementos, gráfica de x²/25 + y²/9 = 1, 7 ejemplos (3 de la ecuación a sus elementos, incluida 9x² + 4y² = 36, y 4 de los elementos a la ecuación: con vértices y focos, focos y eje menor, vértices y excentricidad, vértices y un punto) y pasos para graficar.
  **Centro (h,k)** (`tema-09-elipse-centro-hk.html`): ecuaciones ordinarias, signos del centro, tabla de elementos (vértices, extremos del eje menor, focos y eje focal), gráfica de (x − 3)²/25 + (y + 2)²/9 = 1 y 6 ejemplos (3 de la ecuación a sus elementos y 3 para encontrar la ecuación).
  **Ecuación general** (`tema-09-elipse-ecuacion-general.html`): Ax² + Cy² + Dx + Ey + F = 0 es elipse cuando A y C tienen el mismo signo y son distintos (tabla con ejemplos de elipse, circunferencia e hipérbola), de dónde sale, los 7 pasos para pasar a la ordinaria completando cuadrados (con el aviso de sumar lo agregado multiplicado por A o C), gráfica, y 7 ejemplos: eje horizontal, eje vertical, sin término en y, con factor común, uno que da un solo punto (y qué pasa si da negativo), de la ordinaria a la general y de los elementos a la general.
- Siguiendo la regla nueva de Carmen, **cada cálculo de los ejemplos va en su propio renglón** (`<span class="calc">`), por ejemplo c² = 25 − 9 / c² = 16 / c = 4, también al completar cuadrados y al encontrar vértices y focos.
- Todas las fracciones están apiladas (clase `.frac`) y las raíces con barra (clase `.rad`). En el temario (`matematicas-3/index.html`) Elipse ahora muestra también el subtema «Introducción».
- Se comprobó a mano cada ejemplo (a, b, c, vértices, focos, lados rectos, excentricidades y cada paso de completar cuadrados, desarrollando de regreso), que el HTML esté balanceado y que las páginas se vean bien en computadora y en celular (sin nada que se salga de la pantalla).
- Pendiente (si Carmen los quiere): ejercicios con revisión automática, rúbrica con la matriz y Series en Word, como en Circunferencia.

## 2026-11-28 (Soluciones con pasos en negritas, sin fórmulas que confunden y radio con raíz cuadrada)
- A pedido de Carmen, en las soluciones de los ejercicios de **Circunferencia** (centro (0,0), centro (h,k) y ecuación general) **el nombre de cada paso va en negritas** y en su propio renglón («Ecuación ordinaria:», «Desarrolla los binomios:», «Junta los números:», «Ecuación general:», «Completa cuadrados y suma a los dos lados:», etc.), con los cálculos debajo, un renglón cada uno.
- En los ejercicios de **centro (h,k)** se quitaron las pistas con fórmulas («E = −2k = …», «F = h² + k² − r² = …»), porque confundían: ahora sólo dice qué término no es correcto, y la respuesta correcta muestra todo el procedimiento.
- También en **centro (h,k)**, el radio ahora se pide como **r** (no r²) y se calcula con **raíz cuadrada**: r = √[(x₂ − h)² + (y₂ − k)²], un renglón por paso, hasta r = 5; después la ordinaria se escribe con = 5² y = 25. Se cambiaron igual los ejemplos 6 y 7 y el resumen de la página.
- Se revisó en la vista previa (soluciones de los tres tipos de tarjeta y la gráfica) sin errores.

## 2026-11-28 (Circunferencia: el centro se pide como coordenadas y enlace a Matemáticas 2)
- A pedido de Carmen, en los ejercicios de **Circunferencia con centro en (h,k)** ya no se piden «h =» y «k =»: se piden las **coordenadas del centro** con casillas **Centro: ( __ , __ )**, en todos los ejercicios donde hay que encontrarlo (de la ecuación ordinaria al centro y radio, extremos de un diámetro y, ahora también, de la ordinaria a la general). En los ejercicios en los que el enunciado ya da el centro no se pide. Las pistas al equivocarse son cortas («La coordenada x del centro no es correcta: tiene el signo contrario…»).
- Lo mismo en los ejercicios de **Circunferencia: ecuación general** (Centro: ( __ , __ ) y r =), con pistas cortas y la solución con «Centro» y «Radio» en negritas, un renglón por paso.
- En la sección de ejercicios de centro (h,k) se agregó el recuadro **«¿Necesitas repasar?»** con enlaces a **Distancia entre dos puntos** y **Punto medio** de Matemáticas 2 (Tema 4).
- Se revisó en la vista previa (cada tipo de tarjeta, pistas y soluciones) sin errores.

## 2026-11-28 (Elipse: figura interactiva de d₁ + d₂ constante)
- A pedido de Carmen, en **Introducción a la elipse** (sección «¿Qué es una elipse?») la figura de la definición ahora es **interactiva**: una elipse con los focos **F₁** y **F₂**, un punto **P** sobre ella y los segmentos **d₁** (de P a F₁) y **d₂** (de P a F₂). P se puede arrastrar, mover con una barra o dejar que se mueva solo («▶ Que se mueva solo»); debajo se ven d₁, d₂ y **d₁ + d₂ = 10**, que nunca cambia. Se usa la elipse x²/25 + y²/9 = 1 (a = 5, b = 3, c = 4), así que d₁ + d₂ = 2a = 10.
- Debajo de la figura se agregó el recuadro «Lo más importante»: d₁ + d₂ siempre es constante, sin importar qué punto P de la elipse tomes, y es igual a 2a.
- Se revisó en la vista previa: con P en 8 posiciones distintas d₁ y d₂ cambian y la suma siempre da 10; las etiquetas se acomodan para no encimarse. Estilos nuevos `.elipse-demo` y `.ed-*` en `assets/style.css`.

## 2026-11-28 (Elipse: la figura interactiva también en la página principal del tema)
- En `matematicas-3/tema-09-elipse.html` (sección «¿Qué es una elipse?») se cambió la figura fija (C, F, F′, V, V′) por la figura interactiva de F₁, F₂, P, d₁ y d₂, con el recuadro «Lo más importante»: d₁ + d₂ siempre es constante (= 2a = 10). Pedido de Carmen.

## 2026-11-28 (Parábola: figura interactiva de PF = PD)
- En `matematicas-3/tema-08-parabola.html` (sección «¿Qué es una parábola?») la figura fija de y² = 8x se cambió por una figura interactiva: el punto P se arrastra sobre la parábola (o con la barra, o con «▶ Que se mueva solo») y se ven PF (de P al foco) y PD (de P a la directriz, perpendicular a ella). Abajo se lee PF = PD siempre. Se agregó el recuadro «Lo más importante». Pedido de Carmen, igual que la figura de la elipse.

## 2026-11-28 (Elipse con centro en el origen: las dos ecuaciones juntas y figuras de referencia)
- En `matematicas-3/tema-09-elipse-centro-origen.html`, el recuadro de la ecuación ahora muestra las dos formas: x²/a² + y²/b² = 1 (eje mayor horizontal) y x²/b² + y²/a² = 1 (eje mayor vertical, a² debajo de y²).
- Se agregaron dibujos de referencia: «¿dónde está a²?» (elipse acostada y elipse parada, con a y b marcados) y «¿qué pasa si a crece?» (b = 3 fijo y a = 3, 4, 5 y 7: de circunferencia a elipse muy alargada).
- Se quitó el recuadro «¿De dónde sale?» (la deducción de la ecuación) y la ecuación vertical repetida que venía después. Pedido de Carmen.
- Estilo nuevo `.case-grid.dos-por-dos` (tarjetas en dos columnas) en `assets/style.css`.

## 2026-11-28 (Elipse: se quitó la tarjeta «Introducción» de los subtemas)
- En `matematicas-3/tema-09-elipse.html` se quitó la tarjeta «Introducción» de la lista de subtemas (quedan Centro (0,0), Centro (h,k) y Ecuación general). La página `tema-09-elipse-introduccion.html` sigue existiendo y se llega a ella desde el enlace «Introducción a la elipse» de la página Centro (0,0). Pedido de Carmen.

## 2026-11-28 (Serie 18: elipse con centro en el origen, en Word)
- Se generó `Escritorio\IEMS\Matemàticas III\Serie 18_Elipse centro en el origen.docx` y su `_CLAVE.docx` (10 ejercicios en 4 partes: de la ecuación a sus elementos y la gráfica; cuando no está igualada a 1; de los elementos a la ecuación; con los vértices y un punto), con su rúbrica de la matriz de niveles (Comunicación, Representación geométrica, Representación algebraica y Argumentación). La clave va un cálculo por renglón.
- Datos en `materiales-fuente/rubricas-por-actividad.json` (bloque y actividad `serie18elipseorigen`); se regeneró la guía `Guia_para_evaluar_con_la_matriz.docx`.
- `generar-serie-circunferencia.ps1` ahora entiende fracciones apiladas en las ecuaciones de Word: `{x^2|25}` = x² sobre 25.
- No se sube al sitio (regla «Sin descargas»).

## 2026-11-28 (Elipse con centro en el origen: banco de 100 ejercicios, 10 al azar)
- En `matematicas-3/tema-09-elipse-centro-origen.html`, antes del Resumen, nueva sección «Ejercicios: elipse con centro en (0,0)»: 10 ejercicios al azar de un banco de 100, con revisión automática y botón «Otros 10 ejercicios».
- Tipos: eje mayor horizontal o vertical y a, b (20); encontrar c (20); el foco (15); vértice y extremo del eje menor (10); igualar a 1 (10); de los elementos a la ecuación —vértices y focos, focos y eje menor, vértices y excentricidad— (15); lado recto y excentricidad como fracción, se acepta sin simplificar (10).
- Las soluciones van un cálculo por renglón, con los pasos en negritas y fracciones apiladas. Se probaron los 100 ejercicios (respuesta correcta y respuesta mala) en la vista previa.
- Estilo nuevo `.frac.frac-in` en `assets/style.css`: fracción con casillas para escribir numerador y denominador.

## 2026-11-28 (Elipse con centro en el origen: rúbrica de los ejercicios y botón «Ver la gráfica»)
- Nueva rúbrica con la matriz de niveles para los ejercicios de la página (sección «Rúbrica · Elipse con centro en (0,0)», después del Resumen): Comunicación, Representación geométrica, Representación algebraica y Argumentación. Actividad `elipseorigen` en `materiales-fuente/rubricas-por-actividad.json`; se regeneró la guía en Word.
- Cada uno de los 100 ejercicios tiene el botón «Ver la gráfica»: la elipse en cuadrícula con sus vértices (V, V′), focos (F, F′) y extremos del eje menor (B, B′). Pedido de Carmen.

## 2026-11-28 (Circunferencia con centro en (0,0): ejemplos con su gráfica)
- En `matematicas-3/tema-07-circunferencia-centro-origen.html`, el Ejemplo 1 ahora sólo sustituye r en la ecuación (x² + y² = r² / x² + y² = 7² / x² + y² = 49, un renglón cada uno).
- Los cuatro ejemplos muestran la gráfica de su circunferencia (centro, radio marcado y los cuatro puntos donde corta a los ejes; en el Ejemplo 3 también el punto (3, 4)). Se dibujan con un pequeño script a partir de `<div class="circ-ej" data-r="…">`. Pedido de Carmen.

## 2026-11-28 (Apunte en Word: circunferencia dada la ecuación general)
- Se generó `Escritorio\IEMS\Matemàticas III\Apunte_Circunferencia dada la ecuacion general.docx` (reemplaza al apunte viejo `Apunte_Circunferencia ecuacion general.docx` del 22 de noviembre): ecuación general, cómo saber si es circunferencia, completar el cuadrado, pasos con nombre en negritas, 4 ejemplos con su gráfica en cuadrícula, tabla de número de la derecha positivo / cero / negativo, «Para practicar» con 4 ejercicios y respuestas, resumen y «Mis notas».
- Sigue las reglas nuevas: un cálculo por renglón, el centro como coordenadas, el radio con raíz cuadrada; se quitó la sección de fórmulas h, k y r² con D, E y F.
- Fuente: `materiales-fuente/apuntes/apunte-circunferencia-general-word.json`; gráficas `figuras/circ-general-ej1..4.png` hechas con `figura-circ-grafica.html`. No se sube al sitio (regla «Sin descargas»).

## 2026-11-28 (Parábola: cada subtema en su propia página)
- `matematicas-3/tema-08-parabola.html` ahora sólo tiene «¿Qué es una parábola?» (con la figura de PF = PD y sus elementos) y los cuadros de los subtemas. El contenido que estaba abajo se movió, sin cambios, a tres páginas nuevas:
  - `tema-08-parabola-vertice-origen.html` (vértice en (0,0), las cuatro direcciones, ejemplos 1 a 5, para graficarla);
  - `tema-08-parabola-vertice-hk.html` (ecuación ordinaria, figura y ejemplos 6 a 9);
  - `tema-08-parabola-ecuacion-general.html` (pasos y ejemplos 10 a 14).
- Cada página tiene su parte del Resumen y el botón al siguiente subtema (la última lleva a Elipse). Los cuadros dicen «Ver contenido completo →». Pedido de Carmen.

## 2026-11-29 (Circunferencia: dibujo de sus elementos)
- En `matematicas-3/tema-07-circunferencia.html`, dentro del cuadro «Sus elementos», se agregó un dibujo de la circunferencia con el centro C, un radio r (naranja), un diámetro (verde) y una cuerda (azul). Los nombres de la lista tienen el mismo color que en el dibujo. En computadora el dibujo queda a la derecha de la lista; en celular, debajo. Pedido de Carmen.
- Estilo nuevo `.elem-figura` en `assets/style.css` para poner una lista y su dibujo dentro del mismo cuadro.
- El cuadro con las ecuaciones (x − h)² + (y − k)² = r² y x² + y² = r² ahora tiene el título «Ecuaciones de la circunferencia con centro en (h, k) y con centro en (0, 0)». Pedido de Carmen.
- El dibujo de los elementos se hizo más pequeño (170 px de ancho, con letras más grandes dentro del dibujo) y queda a la derecha del texto desde 560 px de ancho; en celulares angostos va debajo. La página carga `style.css?v=20261129` para que el navegador no use la versión vieja guardada. Pedido de Carmen.
- En `matematicas-3/tema-07-circunferencia-centro-hk.html` se quitó la sección «Para comprobar tu resultado» (fórmulas D = −2h, E = −2k, F = h² + k² − r² con el ejemplo 3). Pedido de Carmen.
- `tema-07-circunferencia-centro-hk.html`, ejercicios: el banco de 100 ahora tiene 20 ejercicios con los extremos de un diámetro (antes 10; los de centro y radio bajaron de 35 a 25) y **cada ronda de 10 trae siempre 3 de diámetro**. Para eso `assets/practica-tarjetas.js` acepta una opción `pick` con la que la página decide cómo elegir los ejercicios (las demás páginas no cambian). Las instrucciones lo dicen.
- Fórmula del punto medio P<sub>m</sub> = ((x₁ + x₂)/2, (y₁ + y₂)/2) al inicio del cálculo del centro en el Ejemplo 7 y en la solución de los ejercicios de diámetro; en la solución cada renglón empieza con «Pₘ =».
- Al inicio de «Ejemplos: encuentra la ecuación general» se agregó el recuadro «Antes de empezar: repasa» con enlaces a Distancia entre dos puntos y Punto medio de Matemáticas 2. Pedidos de Carmen.
- `matematicas-3/tema-07-circunferencia-ecuacion-general.html`:
  - En «Completar cuadrados» se quitó el cuadro del binomio (x + a)² = x² + 2ax + a² con sus dos ejemplos; en su lugar, el recuadro «Antes de seguir: repasa» manda al tema 6 de este curso, Binomio al cuadrado y TCP.
  - Ejemplo 6 (ningún punto): termina con «Concluimos que no hay lugar geométrico.» Los Ejemplos 5 y 6 ahora tienen un cálculo por renglón.
  - Se quitó la sección «Un atajo con fórmulas» (h = −D/2, k = −E/2, r² = h² + k² − F). Pedidos de Carmen.
- `tema-07-circunferencia-centro-hk.html`, ejercicios: se quitó el botón «Ver la gráfica» (enseñaba la circunferencia antes de resolver). Ahora la gráfica aparece **al oprimir Comprobar**, arriba de la solución paso a paso (antes salía hasta el final). Pedido de Carmen.
- Regla para todo el sitio: **las gráficas de los ejercicios se muestran al oprimir Comprobar** (arriba de la solución), nunca antes. Pedido de Carmen.
  - `tema-09-elipse-centro-origen.html`: se quitó el botón «Ver la gráfica»; la gráfica de la elipse (vértices, focos y extremos del eje menor) ahora sale al comprobar.
  - `tema-07-circunferencia-ecuacion-general.html`: la gráfica ya salía al comprobar, pero al final; ahora va arriba de la solución (sólo cuando la ecuación sí es una circunferencia).
- `matematicas-3/tema-08-parabola-vertice-origen.html`, «Las cuatro direcciones»: debajo de la tabla se agregaron 4 dibujos (y² = 4px con p > 0 y p < 0; x² = 4py con p > 0 y p < 0), cada uno con el vértice V, el foco F, la directriz punteada en naranja y un ejemplo (y² = 8x, y² = −8x, x² = 8y, x² = −8y). En computadora van de dos en dos; en celular, uno debajo de otro. Pedido de Carmen.
- `tema-08-parabola-vertice-origen.html`: los títulos de los 4 dibujos ahora dicen y² = 4px, y² = −4px, x² = 4py y x² = −4py (en vez de «con p > 0 / p < 0»). Pedido de Carmen.
- Misma página: **ejercicios nuevos** «Ejercicios: parábola con vértice en (0,0)» (antes del Resumen). 10 al azar de un banco de 100, con revisión automática:
  - A (20): de la ecuación, hacia dónde abre y cuánto vale p;
  - B (20): de la ecuación, el foco y la directriz;
  - C (15): de la ecuación, la longitud del lado recto y sus extremos;
  - D (15): del foco, la ecuación; E (15): de la directriz, la ecuación; F (15): de hacia dónde abre y un punto, la ecuación.
  - Al comprobar se muestra la gráfica (vértice, foco, directriz punteada, extremos del lado recto y, si hay, el punto dado) y la solución con un cálculo por renglón. Probado en 15 rondas resolviendo bien (10 de 10) y con respuestas equivocadas (salen las pistas). Todavía no tiene rúbrica. Pedido de Carmen.
- `tema-08-parabola-vertice-origen.html`: **rúbrica nueva** «Rúbrica · Parábola con vértice en (0,0)» (después del Resumen), hecha con la matriz de niveles de Carmen: Comunicación, Representación geométrica, Representación algebraica, Modelación y resolución de problemas y Argumentación, cada una con «Qué observar» y lo que se ve en cada nivel en esta actividad (hacia dónde abre, p y 4p, foco y directriz, lado recto, ecuación desde el foco, la directriz o un punto, y la gráfica). Datos en `materiales-fuente/rubricas-por-actividad.json` (id `parabolaorigen`, con errores típicos), generada con `generar-rubricas.ps1`. Se actualizó también `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx` (fuera del sitio). Pedido de Carmen.

## 2026-11-29 (Serie 19 en Word: evaluación de la ecuación general de la circunferencia)
- A pedido de Carmen, **Serie 19. Evaluación: circunferencia, de la ecuación general al centro y al radio**, con su clave, en `Escritorio\IEMS\Matemàticas III\` (`Serie 19_Evaluacion circunferencia ecuacion general.docx` y `..._CLAVE.docx`). No se sube al sitio (regla «Sin descargas»).
- Misma estructura que la Serie 17 (4 partes, 10 ejercicios, rúbrica con la matriz de niveles, actividad `serie12circgeneral`), con ejercicios nuevos que no repiten los de las Series 12 y 17: x² + y² − 8x + 6y = 0 (F = 0), x² + y² + 8x − 2y − 19 = 0, x² + y² − 6x − 4y + 4 = 0; x² + y² − 4y − 12 = 0 y x² + y² + 12x + 11 = 0; 2x² + 2y² + 4x − 12y − 12 = 0 y 4x² + 4y² − 8x + 16y + 4 = 0; un solo punto (x² + y² + 4x − 10y + 29 = 0), ningún punto (x² + y² − 6x + 2y + 16 = 0, «concluimos que no hay lugar geométrico») y A ≠ C (3x² + 2y² − 12x + 4y − 1 = 0). Gráficas con compás: 3, 5 y 7.
- Las instrucciones ya no mencionan las fórmulas h = −D/2, k = −E/2, r² = h² + k² − F (se quitaron del sitio) y piden un cálculo por renglón. Datos en el bloque `serie19evalgeneral` de `materiales-fuente/rubricas-por-actividad.json`; se genera con `generar-serie-circunferencia.ps1 -Serie serie19evalgeneral -Rubrica serie12circgeneral -Plantilla serie12circgeneral`. Se comprobó que el XML esté bien formado (5 tablas y 10 ecuaciones en la serie; 20 en la clave); no se pudo abrir en Word desde aquí.

## 2026-11-29 (Examen global de Matemáticas 3 en Word)
- A pedido de Carmen, **Examen global · Matemáticas 3** con los temas desarrollados del curso (1 a 9; la hipérbola no, porque sigue en «Próximamente»), con su clave, en `Escritorio\IEMS\Matemàticas III\` (`Examen global_Matematicas 3.docx` y `..._CLAVE.docx`). No se sube al sitio (regla «Sin descargas»).
- 20 ejercicios en 6 partes: sistemas (método gráfico y Cramer); desigualdad desde una situación, inecuación con signo negativo, ecuación y desigualdad con valor absoluto; función o relación y función constante; f(x) = −2x², vértice y raíces de x² − 9, f(x) = 2(x + 1)²; productos notables, diferencia de cuadrados, TCP y x² + bx + c; qué cónica es, circunferencia (de centro y radio a la general, y de la general al centro y radio), parábola y² = −12x, parábola con vértice (2, −1) y foco (2, 3), y elipse x²/25 + y²/9 = 1. Gráficas en hoja aparte: 1, 6, 8, 9, 11, 18 y 20. La clave va con un cálculo por renglón.
- Rúbrica con la **matriz de niveles** (Comunicación, Representación geométrica, Representación algebraica, Modelación y Argumentación), concreta para este examen: actividad `examenglobal3` de `rubricas-por-actividad.json`. Los datos del examen están en el bloque `examenglobal3`; se genera con `generar-serie-circunferencia.ps1 -Serie examenglobal3 -Rubrica examenglobal3 -Plantilla serie12circgeneral`. Se comprobó que el XML esté bien formado (7 tablas y 22 ecuaciones en el examen; 37 en la clave); no se pudo abrir en Word desde aquí.

## 2026-11-29 (Parábola con vértice en (h,k): ejercicios)
- `matematicas-3/tema-08-parabola-vertice-hk.html`: **ejercicios nuevos** «Ejercicios: parábola con vértice en (h,k)» (antes del Resumen), 10 al azar de un banco de 100 con revisión automática. Pedido de Carmen.
  - A (20): de la ecuación ordinaria, el vértice, hacia dónde abre y p; B (20): el foco y la directriz; C (15): el eje de simetría, la longitud del lado recto y sus extremos;
  - D (15): del vértice y el foco, la ecuación; E (15): del foco y la directriz, la ecuación (el vértice a la mitad); F (15): del vértice y la directriz, la ecuación.
  - La ecuación se escribe como (y − 2)² = 8(x + 1) (se acepta con los lados al revés, con ^2 o ²); las pistas dicen si falla la letra al cuadrado, el vértice o el 4p.
  - Al comprobar se muestra la gráfica (vértice, foco, directriz, eje de simetría y extremos del lado recto) y la solución con un cálculo por renglón. Probado en 20 rondas resolviendo bien (10 de 10) y con respuestas equivocadas. Todavía no tiene rúbrica.

## 2026-11-29 (Rúbricas que faltaban en Matemáticas 3)
- A pedido de Carmen se agregaron rúbricas con la **matriz de niveles** (concretas para las actividades de cada página) en las 7 páginas que tenían actividades y no tenían rúbrica:
  `tema-02-intervalos-y-desigualdades` (actividad `intervalos`), `tema-03-valor-absoluto` (`valorabsoluto`), `tema-04-definicion` (`funcdefinicion`), `tema-04-constante` (`funcconstante`), `tema-05-x-cuadrada` (`xcuadrada`), `tema-05-ax-cuadrada` (`axcuadrada`) y `tema-08-parabola-vertice-hk` (`parabolahk`). Cada una va al final de la página, antes del botón al siguiente tema.
- Datos en `materiales-fuente/rubricas-por-actividad.json`; se generaron con `generar-rubricas.ps1` (las rúbricas que ya existían no cambiaron).
- Siguen sin rúbrica las páginas que todavía no tienen actividades ni ejercicios: inecuaciones lineales (sólo ejemplos en video), parábola: ecuación general, y elipse: introducción, centro (h,k) y ecuación general.

## 2026-11-29 (Tema 10: Hipérbola publicada)
- A pedido de Carmen se armó todo el **Tema 10 · Hipérbola** (antes decía «Próximamente»), con la misma estructura que la elipse:
  - `matematicas-3/tema-10-hiperbola.html` (página del tema): qué es una hipérbola (|d₁ − d₂| = 2a), una figura que se mueve (P recorre las dos ramas de x²/16 − y²/9 = 1 y la diferencia siempre da 8), sus elementos con dibujo (centro, vértices, focos, eje transverso 2a, eje conjugado 2b, asíntotas y rectángulo auxiliar), c² = a² + b², lado recto 2b²/a, excentricidad e = c/a > 1, una tabla «Elipse y hipérbola» y los cuadros de los tres subtemas.
  - `tema-10-hiperbola-centro-origen.html`: las dos ecuaciones (a² va con el término positivo), dibujos de las dos formas, tabla de elementos y asíntotas, gráfica con cuadrícula, Ejemplos 1 a 5, cómo graficarla, **ejercicios** (10 al azar de un banco de 100: hacia dónde abre, a y b; c; vértice y foco; asíntotas; igualar a 1; ecuación desde los elementos; lado recto y excentricidad; la gráfica sale al comprobar), Resumen y **rúbrica** con la matriz (actividad `hiperbolaorigen`).
  - `tema-10-hiperbola-centro-hk.html`: ecuación ordinaria, tabla con asíntotas y − k = ±(b/a)(x − h), gráfica, Ejemplos 6 a 9 (el 9 usa el punto medio), cómo graficarla y Resumen.
  - `tema-10-hiperbola-ecuacion-general.html`: A y C de signos contrarios, pasos para completar cuadrados, Ejemplos 10 y 11 (de la general a la ordinaria), casos especiales (lado derecho negativo o cero), Ejemplo 12 (de la ordinaria a la general) y Resumen.
- Los dibujos fijos se generaron con un script de PowerShell (curvas con cosh y senh); fracciones apiladas y un cálculo por renglón en todos los ejemplos. Probado: la figura que se mueve, 20 rondas de ejercicios resueltos bien (10 de 10 con gráfica), enlaces y vista de celular.
- Se regeneró la guía en Word `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx` con todas las rúbricas nuevas.

## 2026-11-29 (Hipérbola: ejercicios en todos los subtemas)
- A pedido de Carmen, los subtemas de la hipérbola que faltaban ya tienen **ejercicios** (10 al azar de un banco de 100, revisión automática, gráfica al comprobar y solución con un cálculo por renglón) y **rúbrica** con la matriz:
  - `tema-10-hiperbola-centro-hk.html`: centro, hacia dónde abre, a y b; vértice y foco; pendiente de las asíntotas; extremos del eje conjugado; ecuación a partir del centro, un vértice y un foco, o de los vértices y los focos (el centro con el punto medio). Rúbrica `hiperbolahk`.
  - `tema-10-hiperbola-ecuacion-general.html`: qué cónica es por los signos de A y C; de la general a la ordinaria completando cuadrados (centro y hacia dónde abre; centro, a y b; centro y c); de la ordinaria a la general (se acepta multiplicada o dividida entre un mismo número). Rúbrica `hiperbolageneral`.
- Las piezas comunes (gráfica, revisión, escritura de las ecuaciones) están en `assets/hiperbola-comun.js`.
- Probado: 20 rondas en (h,k) y 25 en ecuación general resolviendo bien (10 de 10, con gráfica en todos los que son hipérbola). En la prueba apareció y se corrigió un error en las hipérbolas que abren arriba y abajo (la general salía con A y C intercambiados).
- Guía en Word regenerada con las dos rúbricas nuevas.

## 2026-12-08 (Temario de Matemáticas 4)
- Carmen compartió la hoja de registro «registro_2021B_mateIV» y pidió usarla para el temario del curso.
- `matematicas-4/index.html` ahora muestra los 9 temas en el orden de la hoja: definición de funciones; dominio y rango; f(x) = k; f(x) = ax + b; f(x) = a(x + h)² + b; f(x) = a sobre (x − h)², más b; f(x) = p(x) sobre q(x); raíz de ax + b; raíz de ax² + bx + c.
- Los temas todavía no tienen página: salen como «Próximamente», sin enlace. De la hoja no se publicaron las fechas (2022) ni los campos del estudiante.
- En la página de inicio, la descripción de Matemáticas 4 cambió para coincidir con el temario (antes mencionaba límites y derivadas). La tarjeta sigue con «Próximamente».
- Después, a pedido de Carmen, se agregaron al temario de Matemáticas 4 el tema 10 **Límites** (directos, indeterminados, al infinito y en infinito) y el tema 11 **Continuidad**. La descripción del curso en la página de inicio ahora los menciona.

## 2026-12-08 (Matemáticas 4: Tema 1, Definición de funciones)
- Se armó el tema con los materiales de Carmen (`D:\prepa\Mate_IV`: presentación de la clase 1, ejercicios y series de «Definición de funciones»). No se publicaron las evaluaciones.
  - `matematicas-4/tema-01-definicion-de-funciones.html`: relación, función, función o relación, pares ordenados (2 ejemplos), prueba de la recta vertical con una recta que se mueve, representación analítica, clasificación, Actividades 1 a 4 (de las Series 1 y 2), **ejercicios** (10 al azar de un banco de 100 con revisión automática) y rúbrica con la matriz (`m4definicion`).
  - `matematicas-4/tema-01-conjuntos-e-intervalos.html`: conjuntos, conjuntos numéricos, subconjunto, intervalos con su recta numérica, Actividades 1 y 2 y rúbrica (`m4conjuntos`).
  - Los dibujos (diagramas, gráficas y rectas) están en `assets/funciones-comun.js`.
- Correcciones respecto a la presentación: se escribe B ⊂ A (decía A ⊂ B); en la relación del ejemplo va (d, d) (el par (d, b) estaba repetido); los complejos como a + bi.
- Matemáticas 4 ya no tiene la etiqueta «Próximamente» en la página de inicio. Guía en Word regenerada con las dos rúbricas nuevas.
- Probado: 25 rondas de ejercicios resueltas bien (250 de 250), respuestas equivocadas, vista de celular.

## 2026-12-08 (Matemáticas 4: tema 1 como liga y tema 2, Dominio y rango)
- A pedido de Carmen, el **tema 01** del temario de Matemáticas 4 ahora es una liga a la clase de Matemáticas 3 (`matematicas-3/tema-04-definicion.html`). Se quitaron las dos páginas armadas ese día (definición de funciones; conjuntos e intervalos), `assets/funciones-comun.js` y sus dos rúbricas (quedan en el historial de GitHub).
- **Tema 02** nuevo: `matematicas-4/tema-02-dominio-y-rango.html`, a partir de las Series 1 y 2 de dominio y rango: definiciones, las «sombras» sobre los ejes con una figura con botones, cómo se lee cada señal, Ejemplos 1 a 4, Actividades 1 y 2 (gráficas redibujadas, porque las originales traían marca de agua de otra página), **ejercicios** (10 al azar de un banco de 100; al comprobar salen las sombras y la solución) y rúbrica con la matriz (`m4dominio`). Dibujos y revisión de intervalos en `assets/dominio-rango.js`.
- Guía en Word regenerada. Probado: 25 rondas (250 de 250), respuestas equivocadas y vista de celular. Las gráficas de las actividades e) y d) se redibujaron con algunos valores ajustados a la cuadrícula.

## 2026-12-08 (Matemáticas 4: tema 3 como liga)
- El **tema 03, Función constante**, del temario de Matemáticas 4 ahora es una liga a la clase de Matemáticas 3 (`matematicas-3/tema-04-constante.html`), igual que el tema 01.

## 2026-12-08 (Matemáticas 4: tema 4, Función lineal)
- **Tema 04** nuevo: `matematicas-4/tema-04-funcion-lineal.html`. No había material de Carmen sobre este tema, así que se redactó para que lo revise: situación del taxi, definición, liga de repaso a la recta de Matemáticas 2, figura con deslizadores para a y b, características, 4 ejemplos, Actividades 1 a 3 (sin respuestas en el sitio), **ejercicios** (10 al azar de un banco de 100, de seis tipos) y rúbrica con la matriz (`m4lineal`).
- Guía en Word regenerada. Probado: 40 rondas (400 de 400), respuestas equivocadas y vista de celular.

## 2026-12-08 (Matemáticas 4: tema 1 como repaso)
- A pedido de Carmen, el renglón del **tema 01** del temario de Matemáticas 4 ahora es el **repaso**: abre el tema «Funciones» completo de Matemáticas 3 (`matematicas-3/tema-04-funciones.html`, con definición y función constante) en vez de sólo la clase de definición.

## 2026-12-08 (Matemáticas 4: tema 5, f(x) = a(x + h)² + b)
- **Tema 05** nuevo: `matematicas-4/tema-05-funcion-cuadratica.html`. No había material de Carmen sobre esta forma, así que se redactó para que lo revise: liga de repaso a Funciones cuadráticas de Matemáticas 3, qué hace cada letra, figura con deslizadores para a, h y b, características, cómo graficar, 5 ejemplos, Actividades 1 a 3 (sin respuestas en el sitio), **ejercicios** (10 al azar de un banco de 100, de seis tipos) y rúbrica con la matriz (`m4cuadratica`).
- Guía en Word regenerada. Probado: 50 rondas (500 de 500), respuestas equivocadas y vista de celular.

## 2026-12-08 (Matemáticas 4: tema 6, función racional, primer caso)
- **Tema 06** nuevo: `matematicas-4/tema-06-funcion-racional.html`: la función a entre (x − h)² más b, asíntotas, figura con deslizadores, cómo graficar, 3 ejemplos, el primer caso en general (exponente par e impar), Actividades 1 y 2, **Actividad 3 = Tarea 4 de Carmen** (`D:\prepa\Mate_IV\Funciones racionales`), **ejercicios** (10 al azar de un banco de 100) y rúbrica con la matriz (`m4racional1`). No se publicaron las evaluaciones.
- `assets/dominio-rango.js` ahora dibuja también curvas por puntos (`curvas`) y asíntotas de color (`colorAsin`).
- Guía en Word regenerada. Probado: 40 rondas (400 de 400), todas las gráficas con sus dos ramas y vista de celular.

## 2026-12-08 (Matemáticas 4: tema 7, gráficas de funciones racionales usando límites)
- **Tema 07** nuevo: `matematicas-4/tema-07-funcion-racional.html`, con el método del documento de Carmen (`graficas_fun_raci_con_limites.pdf`): dominio, asíntotas, límite en infinito, signo a cada lado y cortes; 4 ejemplos (el último con hueco), Actividades 1 y 2 (sin respuestas en el sitio), **ejercicios** (10 al azar de un banco de 100, de seis tipos) y rúbrica con la matriz (`m4racional2`).
- En el ejemplo 2 se corrigió la factorización: (2x − 5)(x + 7), con asíntotas x = 2.5 y x = −7. El documento original no se modificó. No se publicaron las evaluaciones ni se usaron sus funciones.
- `assets/dominio-rango.js` admite otra escala en el eje y (`uy`, `pasoY`) para que ninguna rama quede fuera de la gráfica.
- Guía en Word regenerada. Probado: 60 rondas (600 de 600), sin errores y vista de celular.

## 2026-12-11 (Matemáticas 3: sustitución, igualación y suma y resta)
- Se agregaron al Tema 1 (Sistemas de ecuaciones simultáneas) tres subtemas, cada uno en su propia página:
  `matematicas-3/tema-01-sustitucion.html`, `tema-01-igualacion.html` y `tema-01-suma-y-resta.html`.
- Cada página trae explicación, objetivo, antecedentes (con ligas a Matemáticas 1 y 2), procedimiento,
  ejemplo resuelto con un cálculo por renglón y comprobación. En suma y resta se usa también el ejemplo
  del conejo y la palmera de la página del tema.
- Ejercicios: cada método tiene un banco de **100 sistemas** (con solución entera) y a cada alumno le tocan
  **10 al azar**; escribe x y y, oprime **Comprobar** y aparece la gráfica de las dos rectas y, debajo, la
  solución paso a paso con ese método. Botón «Otros 10 ejercicios» para volver a intentar.
  El programa compartido está en `assets/practica-sistemas.js`.
- Se revisaron automáticamente los 300 ejercicios: todos los renglones de cada solución son correctos.
- Rúbricas con la matriz de niveles para los tres métodos (datos en `materiales-fuente/rubricas-por-actividad.json`);
  también se actualizó la guía en Word `Escritorio\IEMS\Guia_para_evaluar_con_la_matriz.docx`.
- La página del Tema 1 enlaza los nuevos subtemas y el orden de «Siguiente subtema» quedó:
  Gráfico → Sustitución → Igualación → Suma y resta → Cramer.
- El temario de Matemáticas 3 (`matematicas-3/index.html`) ahora muestra en la tarjeta del Tema 1 los cinco métodos
  (Gráfico, Sustitución, Igualación, Suma y resta, Cramer), y en la página del tema la lista «Métodos de solución»
  lleva a cada página.

## 2026-12-11 (videos de sustitución, igualación y suma y resta)
- Cada uno de los tres métodos tiene ahora un **video con voz** (≈4 min) en su página, en la sección «Video recomendado»:
  la idea del método, los pasos, dos ejemplos resueltos con un cálculo por renglón, la comprobación con la gráfica
  de las dos rectas, errores comunes, un ejercicio «Ahora tú» con cuenta regresiva y un resumen.
- Videos en `matematicas-3/materiales/tema-01-sustitucion.mp4`, `tema-01-igualacion.mp4` y `tema-01-suma-y-resta.mp4`
  (con su portada `-portada.jpg`).
- Generador: `materiales-fuente/generar-video-sistemas.html?m=sustitucion|igualacion|suma-y-resta` (mismo motor que el
  de Cramer). Guiones de voz en `materiales-fuente/voz/sustitucion.json`, `igualacion.json` y `suma-y-resta.json`
  (voz Sabina, `generar-voz.ps1 -Video <nombre>`). El generador acomoda los tiempos para que cada paso espere sólo lo
  que tarda su frase.

## 2026-12-11 (bancos de 100 ejercicios para el método gráfico y Cramer)
- En `tema-01-grafico.html` y `tema-01-cramer.html` se agregó la **Serie 3 · Práctica con revisión automática**:
  10 sistemas al azar de un banco de **100** en cada página, con botón «Otros 10 ejercicios». Al oprimir
  **Comprobar** aparece la gráfica de las dos rectas y la solución paso a paso: en el gráfico, cada ecuación pasada a
  y = mx + b con su pendiente y su ordenada; en Cramer, Δ, Δx y Δy con un cálculo por renglón y la división entre Δ.
- El banco del gráfico tiene rectas fáciles de graficar (pendiente entera o con denominador 2 o 3, ordenada entera
  entre −8 y 8); el de Cramer, coeficientes de −7 a 7. Se revisaron automáticamente los 200 ejercicios.
- Las Series 1 y 2 de cada página se quedaron como estaban. Se usa el mismo programa `assets/practica-sistemas.js`.

## 2026-12-11 (video de sustitución con sistemas cualesquiera)
- Se rehízo el video del método de sustitución, a pedido de Carmen: ahora los ejemplos (3x + 2y = 7, 5x − 4y = 19;
  2x + 3y = 5, 3x − 5y = −21; y el «Ahora tú» 3x + 2y = 12, 2x − 3y = −5) no tienen coeficientes 1 o −1, así que al
  despejar queda una fracción y se muestra cómo quitarla multiplicando por el denominador. Se regeneró la voz.

## 2026-12-11 (video de igualación con despejes racionales)
- En el video del método de igualación, el ejemplo 2 ahora es 2x + 3y = 4, 5x − 2y = 29: al despejar y quedan
  fracciones (y = (4 − 2x)/3 y y = (−29 + 5x)/2), se igualan, se multiplica en cruz y sale x = 5, y = −2.
  El paso 3 de la lista dice «si hay fracciones, multiplica en cruz». Se regeneró la voz.
- En `tema-01-cramer.html` se quitó la Serie 2 (10 sistemas sin respuesta), a pedido de Carmen. La práctica con
  revisión automática pasó a llamarse «Serie 2».

## 2026-12-11 (valor absoluto: banco de 100 desigualdades)
- En `matematicas-3/tema-03-valor-absoluto.html` se agregó la sección **Ejercicios · Práctica con revisión automática**
  (antes de Tareas): 10 desigualdades |ax + b| &lt; c, ≤, &gt;, ≥ al azar de un banco de **100** (25 de cada signo).
  El alumno escribe los extremos x₁ y x₂ (con casillas de numerador y denominador, sin diagonal) y elige la forma de la
  solución. Al oprimir **Comprobar** aparece la gráfica (recta punteada, la «V», la horizontal y = c y la solución en el
  eje x) y la solución paso a paso con el método gráfico de la página. Programa nuevo: `assets/practica-valor-absoluto.js`.
  Se revisaron automáticamente los 100 ejercicios.

## 2026-12-11 (trinomio ax² + bx + c: multiplicar por a)
- En `matematicas-3/tema-06-trinomio-ax2-bx-c.html` se agregó la sección **Otra forma: multiplicar por el coeficiente
  de x²** (antes de la rúbrica): los 5 pasos (multiplicar y dividir por a, buscar dos números que multiplicados den a·c
  y sumados den b, escribir los binomios con (ax), sacar factor común para cancelar a, igualar cada factor a cero),
  tres ejemplos resueltos (2x² + 5x + 2, 6x² − 7x − 3, 3x² − 2x − 8) con un cálculo por renglón y un recuadro de
  cuándo conviene cada forma. En la explicación de la fórmula general se puso una liga a la sección nueva.
- Las gráficas de la práctica de valor absoluto ahora se dibujan **con escala**, como en los ejemplos de la página:
  1 unidad = |a| cuadros en los dos ejes, con líneas más marcadas en cada unidad y la leyenda «Escala: 1 unidad = …
  cuadros». Así los extremos fraccionarios caen justo en una línea de la cuadrícula.

## 2026-12-11 (Tema 5: a(x − h)² + b, x² + bx + c y ax² + bx + c)
- Tres páginas nuevas en Matemáticas 3, Tema 5, enlazadas desde sus tarjetas (antes decían «Próximamente»):
  `tema-05-a-x-menos-h-cuadrada-mas-b.html`, `tema-05-x2-mas-bx-mas-c.html` y `tema-05-ax2-mas-bx-mas-c.html`.
- Cada una tiene: explicación (qué hacen los coeficientes, vértice, discriminante, raíces y corte con el eje y), un ejemplo
  resuelto con un cálculo por renglón, una **gráfica interactiva** («Prueba tú»), «Para recordar», **10 ejercicios al
  azar de un banco de 100** (hacia dónde abre, máximo o mínimo, vértice, cómo son y cuánto valen las raíces, corte con el
  eje y; al oprimir Comprobar aparece la gráfica y la solución paso a paso) y su **rúbrica con la matriz**.
- Programa nuevo compartido: `assets/practica-cuadraticas.js`. Bancos con respuestas enteras: 50–55 con raíces reales y
  diferentes, 10–15 repetidas y 35 imaginarias. Se revisaron automáticamente los 300 ejercicios.
- Rúbricas nuevas en `materiales-fuente/rubricas-por-actividad.json` (axhcuadb, x2bxc, ax2bxc); se regeneró la guía en Word.
- La página de a(x − h)² ahora lleva como siguiente subtema a a(x − h)² + b.
- Los ejercicios de las tres páginas ahora preguntan también **si la parábola es más gorda, más flaca o igual que x²**
  (7 preguntas en total) y la solución lo explica comparando |a| con 1. Para que haya parábolas «más gordas», los bancos
  de a(x − h)² + b y de ax² + bx + c incluyen ahora funciones con a = ½ o a = −½ (las respuestas siguen siendo enteras).
  En x² + bx + c la respuesta siempre es «igual que x²» (a = 1). Se revisaron otra vez los 300 ejercicios.
- En f(x) = x² + bx + c y f(x) = ax² + bx + c el **vértice ahora se obtiene completando el trinomio cuadrado perfecto (TCP)**
  (en lugar de h = −b/2a y k = f(h)): mitad del coeficiente de x, su cuadrado, sumar y restar, y llegar a a(x − h)² + k.
  En ax² + bx + c primero se saca a como factor común. Se cambiaron la explicación, el ejemplo resuelto, «Para recordar»,
  la solución de los 200 ejercicios, las tarjetas del tema 5 y las rúbricas (con la guía en Word regenerada).
- En f(x) = ax² + bx + c las **raíces se calculan factorizando**: igualar a cero, sacar a como factor común y factorizar el
  trinomio x² + mx + n (dos números que multiplicados den n y sumados den m); si no hay término sin x se saca x como factor
  común. Sólo cuando Δ < 0 se usa la fórmula general. Se cambiaron la explicación, el ejemplo resuelto, «Para recordar»,
  la solución de los ejercicios (también en x² + bx + c) y la rúbrica.
- En f(x) = a(x − h)² + b el vértice ahora se obtiene **desarrollando el binomio al cuadrado y completando el TCP para
  regresar** a la forma a(x − h)² + b (en el ejemplo resuelto y en la solución de los 100 ejercicios). Si h = 0 se lee directo.
- En f(x) = a(x − h)² + b las **raíces reales también se calculan factorizando** la forma desarrollada (sacar a como factor
  común y buscar los dos números, o sacar x si no hay término sin x). Cuando a y b tienen el mismo signo (raíces imaginarias)
  se despeja el paréntesis. Se cambiaron el ejemplo, «Para recordar», la solución de los 100 ejercicios y la rúbrica.
- Matemáticas 3, tema 8 (parábola con vértice en (h, k)): **todos los ejercicios piden además la ecuación general**
  (desarrollar, igualar a cero y juntar los números, p. ej. y² − 4y − 8x − 4 = 0). La revisión acepta los términos en
  cualquier orden (o la ecuación multiplicada por −1) y la solución lo muestra paso a paso. Se probaron los 100 ejercicios.
- Parábola con vértice en (h, k): en los **ejemplos 6 a 9** se desarrolla la ecuación ordinaria hasta la **ecuación general**
  (un cálculo por renglón), con liga a «Binomio al cuadrado y TCP» (tema 6) para repasar.
- Parábola, ecuación general: los pasos 3 y 4 (completar el cuadrado y binomio al cuadrado) y el ejemplo 14 llevan ligas
  de repaso a «Completar el trinomio cuadrado perfecto» y a «Binomio al cuadrado y TCP» (tema 6).
- Matemáticas 3, introducción a las cónicas: nueva sección **La excentricidad** (qué es: razón distancia al foco / distancia
  a la directriz; cómo se calcula: e = c/a con c² = a² − b² en la elipse y c² = a² + b² en la hipérbola; tabla e = 0
  circunferencia, 0 < e < 1 elipse, e = 1 parábola, e > 1 hipérbola), gráfica interactiva con una barra para mover e,
  tres ejemplos resueltos y un renglón en el resumen.
- **Ligas de repaso en todos los cursos** (Matemáticas 1 a 4): en 38 páginas, la primera vez que la explicación usa algo
  de un tema anterior (números enteros, ecuaciones de primer grado, fracciones, distancia, punto medio, intervalos,
  funciones, binomio al cuadrado, completar el TCP, factorizar, dominio y rango…), esa palabra lleva liga a ese tema
  (57 ligas). No se agregan en títulos, fórmulas, ejercicios ni rúbricas, ni donde la página ya tenía liga a ese tema.
- Introducción a las cónicas, gráfica de excentricidad: la **hipérbola se ve con sus dos ramas** (vértices V y V′) y el
  dibujo se aleja solo para que quepa la curva completa (también la elipse muy alargada), con la escala de cada cuadrito.
- Resaltados: en elipse e hipérbola con centro en (h, k), «lo que no cambia al mover la cónica» (ejes, distancia focal,
  lado recto y excentricidad) va en negritas dentro de un recuadro; en la introducción a las cónicas, la frase sobre
  e = 1, e < 1 y e > 1 va en negritas.

## 2026-12-17 (Matemáticas 3 · Tema 4: ejercicios de definición y función lineal)
- **Definición y prueba de la recta vertical**: nueva sección «Ejercicios · ¿Función o relación?» con revisión
  automática (10 al azar de un banco de más de 100): pares ordenados, tablas, diagramas sagitales, gráficas
  (prueba de la recta vertical), situaciones y expresiones algebraicas. En pares, tablas y diagramas, si es
  relación, el alumno escribe además el elemento con más de una imagen. Código en
  `assets/practica-funcion-o-relacion.js`.
- **Nueva página `matematicas-3/tema-04-lineal.html` (La función lineal f(x) = mx + b)**: para empezar, definición
  y casos especiales (constante, identidad, pasa por el origen), tabla de valores, gráfica, controles para mover
  m y b, por qué es función, características, 4 ejemplos resueltos (un cálculo por renglón), Actividades 2 a 4 con
  respuestas, 100 ejercicios con revisión automática y rúbrica con la matriz de niveles (entrada `funclineal3`
  en `materiales-fuente/rubricas-por-actividad.json`; se regeneraron las rúbricas y la guía en Word).
- La función constante ahora lleva a la función lineal («Siguiente subtema») y el bloque «Lineal» del Tema 4 ya
  está activo.

## 2026-12-18 (bancos de 300 ejercicios)
- Todas las prácticas con revisión automática del sitio (47 páginas de Matemáticas 1 a 4) pasaron de
  un banco de 100 a uno de **300 ejercicios**; se siguen mostrando **10 al azar**. Los nuevos ejercicios
  son del mismo tipo y dificultad que los de cada grupo. Será la regla para todo lo nuevo.
- Nuevos archivos de apoyo: `assets/jerarquia-pasos.js` (genera ejercicios de jerarquía de operaciones
  con su procedimiento paso a paso) y `assets/conjugados-variar.js` (binomios conjugados).
- Matemáticas 3 · Sistemas: se quitaron las Series 1 y 2 del método gráfico y la Serie 1 de Cramer;
  quedan sólo los ejercicios de práctica.
- Método de sustitución: se agregaron sistemas en los que ningún coeficiente es 1 ni −1 (se despeja
  con fracción y se multiplica toda la ecuación por el denominador); de cada 10 al azar, al menos 3
  son de este tipo.

## 2026-12-18 (sistemas sin coeficiente 1 en todos los métodos; práctica de inecuaciones)
- Igualación, suma y resta, Cramer y método gráfico: igual que en sustitución, ahora el banco incluye
  sistemas en los que ningún coeficiente es 1 ni −1, y de cada 10 al azar al menos 3 son de ese tipo.
  En igualación, esos despejes quedan como fracción y se multiplica en cruz; en el gráfico se divide
  toda la ecuación entre el coeficiente de y.
- Matemáticas 3 · Inecuaciones: nueva práctica con revisión automática (10 al azar de un banco de 300,
  `assets/practica-inecuaciones.js`): el alumno escribe el extremo y elige el intervalo; al comprobar
  se ve la solución en la recta numérica y el procedimiento paso a paso con comprobación.

## 2026-12-18 (Matemáticas 4: temas 10 a 14)
- Nuevos temas en el temario de Matemáticas 4, cada uno con explicación, ejemplos (un cálculo por
  renglón), gráficas, actividades para el cuaderno, práctica con revisión automática (10 al azar de un
  banco de 300; la gráfica aparece al oprimir Comprobar) y rúbrica con la matriz de niveles:
  - 10 · Operaciones con funciones (suma, resta, producto, cociente y su dominio).
  - 11 · Composición de funciones.
  - 12 · Funciones trigonométricas (radianes, seno, coseno y tangente, amplitud y periodo, con deslizadores).
  - 13 · Función exponencial (crecimiento y decaimiento, ecuaciones con la misma base, con deslizadores).
  - 14 · Función logarítmica (definición, propiedades, ecuaciones y gráfica con traslaciones).
- Límites y Continuidad pasan a ser los temas 15 y 16 (siguen en «Próximamente»).
- Archivos de apoyo nuevos: `assets/grafica-funcion.js` (gráficas de funciones, con ejes en múltiplos
  de π) y `assets/practica-funciones4.js` (herramientas comunes para las prácticas de Matemáticas 4).
- Rúbricas nuevas en `materiales-fuente/rubricas-por-actividad.json` (m4operaciones, m4composicion,
  m4trigonometricas, m4exponencial, m4logaritmica); también se actualizó la guía en Word en `IEMS`.

## 2026-12-18 (Matemáticas 4: Límites y Continuidad)
- Tema 15 · Límites (`tema-15-limites.html`): idea con tabla y gráfica, notación, límites directos,
  indeterminados 0/0 (factorizando), laterales y funciones a trozos, límites infinitos (asíntota vertical)
  y límites al infinito (comparando grados). Actividades, práctica de 300 (10 al azar) y rúbrica.
- Tema 16 · Continuidad (`tema-16-continuidad.html`): las tres condiciones, discontinuidad evitable, de
  salto e infinita (con gráficas), qué funciones son continuas, encontrar k en funciones a trozos.
  Actividades (incluye el problema del estacionamiento), práctica de 300 y rúbrica.
- Matemáticas 4 ya no tiene temas en «Próximamente» salvo 8 y 9 (raíz cuadrada). Los subtemas de Límites
  quedaron: directos, indeterminados, laterales, infinitos y al infinito.
- Nuevo estilo `.trozos` en `assets/style.css` para escribir funciones a trozos con su llave.
- Los materiales de `D:\prepa\Mate_IV` no estaban disponibles (unidad D desconectada); el contenido es
  el estándar del tema.

## 2026-12-18 (Matemáticas 2: ejercicios de la ecuación ordinaria de la recta)
- `matematicas-2/tema-04-ecuacion-ordinaria-y-grafica.html`: actividad para graficar en el cuaderno, práctica con
  revisión automática (10 al azar de un banco de 300: identificar m y b, cruce con el eje y y segundo punto, leer la
  ecuación de una gráfica, calcular y para un valor de x; la gráfica sale al comprobar) y rúbrica (m2ordinaria).

## 2026-12-18 (evaluación de 10 ejercicios en todos los temas)
- Nuevo `assets/evaluacion.js`: debajo de cada práctica con revisión automática aparece una **Evaluación** con
  10 ejercicios al azar del mismo banco. Cada ejercicio se califica una sola vez (sólo «Correcto» o «Incorrecto»,
  sin solución y sin poder corregir); la leyenda dice que se aprueba con 9 de 10; al terminar dice si aprobó; el
  botón «Otra evaluación» da otros 10 en las mismas condiciones. Ya está en las 56 páginas con práctica y será la
  regla para todo lo nuevo (anotado en CLAUDE.md).

## 2026-12-18 (Matemáticas 2: proporciones directas e inversas)
- Nuevos subtemas del Tema 2: `tema-02-proporciones-directas.html` (razón, proporción, productos cruzados,
  constante de proporcionalidad, gráfica, regla de tres directa, conversión de grados a radianes) y
  `tema-02-proporciones-inversas.html` (producto constante, hipérbola, directa o inversa, regla de tres inversa).
  Cada uno con actividad, práctica de 300 (10 al azar), evaluación de 10 y rúbrica. Porcentajes sigue en «Próximamente».
- Matemáticas 4 · Funciones trigonométricas: en «Radianes» se agregó un recuadro «Repasa» con liga a proporciones directas.
- Estilo: las tarjetas de ejercicio ya no se estiran cuando traen una tabla ancha.

## 2026-12-18 (Matemáticas 4: presentaciones de seno, coseno y tangente)
- Funciones trigonométricas: la sección 4 ahora explica y = a sen(b(x − h)) + d con el **desplazamiento horizontal h**
  (a la derecha si h es positivo, a la izquierda si es negativo) y un ejemplo.
- Tres presentaciones interactivas (seno, coseno y tangente) con deslizadores a, b, h y d; muestran la función sin mover
  en línea punteada, y amplitud, periodo, desplazamientos, máximo, mínimo, rango y (en la tangente) asíntotas.

## 2026-12-18 (Matemáticas 2: ecuación general de la recta)
- `tema-04-ecuacion-general-de-la-recta.html`: además del video, ahora tiene explicación (forma Ax + By + C = 0, de la general
  a la ordinaria y al revés, cortes con los ejes, si un punto está en la recta), cuatro ejemplos, actividad para el cuaderno,
  práctica de 300 (10 al azar; tipos: a ordinaria, a general, cortes, pertenece), evaluación de 10 y rúbrica (m2general).

## 2026-12-18 (Mate 4: dominio y rango; Mate 2: teorema de las proporciones)
- Funciones trigonométricas (5 · Dominio y rango), exponencial y logarítmica: nueva sección «Dominio y rango» con
  explicación, pasos, ejemplos con gráfica y una práctica aparte de 300 ejercicios (id `dr`, 10 al azar) con su evaluación.
  Trigonométricas: rango [d − |a|, d + |a|] y valores excluidos de la tangente. Exponencial: dominio, asíntota y = k y lado del rango.
  Logarítmica: lo de adentro > 0 (incluye casos donde el signo se voltea) y rango (−∞, ∞).
- Proporciones directas: la sección 3 ahora es el «Teorema de las proporciones» (producto de extremos = producto de medios);
  los ejemplos ya no usan tablas: muestran la proporción y su solución. Las soluciones de los problemas empiezan con la proporción.

## 2026-12-18 (Proporciones: sólo problemas y cómo acomodar los datos)
- Proporciones directas: el banco de 300 ahora es sólo de problemas (12 situaciones, 25 de cada una, la mitad pregunta al revés).
- Directas e inversas: se explica cómo acomodar los datos (directa: mismo orden en las dos razones; inversa: una razón volteada)
  antes de aplicar el teorema; los ejemplos y las soluciones empiezan con la proporción.

## 2026-12-18 (Matemáticas 2: Porcentajes)
- Nuevo subtema `tema-02-porcentajes.html`: qué es un porcentaje, cómo acomodar los datos (parte / total = porcentaje / 100),
  los tres problemas (parte, porcentaje y total), descuentos, aumentos, IVA y precio original. Con actividad, práctica de 300
  problemas (10 al azar), evaluación de 10 y rúbrica (`m2porcentajes`). Con esto el Tema 2 queda completo.
- Proporciones inversas: las soluciones de los ejercicios ya muestran la proporción con una razón volteada; rúbrica ajustada.
- Estilo: más espacio entre renglones seguidos con fracciones.

## 2026-12-23 (Matemáticas 3 · dominio y rango en función constante y lineal)
- Se quitó la «Actividad 1 · Tabla de valores» de f(x) = 3 en `matematicas-3/tema-04-constante.html`; las demás
  actividades se renumeraron (ahora 1 a 4) y se ajustaron los textos de la gráfica y de la rúbrica (también en
  `materiales-fuente/rubricas-por-actividad.json`).
- En la función constante y en la función lineal se agregó la sección «Dominio y rango cuando la gráfica es un
  pedazo», con ejemplos (gráficas con el dominio sombreado en verde y el rango en naranja) y una práctica de
  dominio y rango con revisión automática: banco de 300, 10 al azar (expresión, recta completa, rayos, segmentos,
  dominio dado con desigualdades y problemas), con su evaluación de 10. Motor en `assets/practica-dominio-rango-m3.js`.
