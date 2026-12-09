# Colorfly Studio — Generador de paletas

Proyecto de práctica de Giuseppe para integrar HTML, CSS y JavaScript en el contexto de Henry M1. Permite generar combinaciones de colores, conservar favoritos mediante bloqueos, copiar códigos y guardar paletas en el navegador.

## Índice

- [Demo en vivo](#demo-en-vivo)
- [Descripción para GitHub](#descripción-para-github)
- [Funciones de la página](#funciones-de-la-página)
- [Tecnologías y conceptos aplicados](#tecnologías-y-conceptos-aplicados)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo abrirlo](#cómo-abrirlo)
- [Guía de uso](#guía-de-uso)
- [Cómo lo construimos paso a paso](#cómo-lo-construimos-paso-a-paso)
- [Decisiones técnicas](#decisiones-técnicas)
- [Posibles mejoras](#posibles-mejoras)
- [Prompts y evidencia del proceso](#prompts-y-evidencia-del-proceso)
- [Revisión de la rúbrica de Henry](#revisión-de-la-rúbrica-de-henry)
- [Comprobaciones](#comprobaciones)
- [Subir el proyecto a GitHub](#subir-el-proyecto-a-github)
- [Publicar la página con GitHub Pages](#publicar-la-página-con-github-pages)
- [Problemas frecuentes](#problemas-frecuentes)
- [Autor](#autor)

## Demo en vivo

**[Abrir la demo en vivo de Colorfly Studio](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/)**

Publicada en GitHub Pages y verificada en Brave el 9 de diciembre de 2026. Se comprobó la carga de estilos e imagen, la generación de colores, el foco con teclado y la copia mediante pegado real en la demo pública. Para ejecutarla localmente, consultá [Cómo abrirlo](#cómo-abrirlo).

La demo y el repositorio tendrán enlaces diferentes: la demo permite usar la página y el repositorio permite consultar el código y esta guía.

## Descripción para GitHub

Texto breve para el campo **Description** del repositorio:

> Generador de paletas con HTML, CSS y JavaScript: 6, 8 o 9 colores, HEX/HSL, bloqueos, copia al portapapeles y guardado local. Proyecto de Giuseppe para Henry M1.

Repositorio de la entrega: [`ProyectoM1_Giuseppe`](https://github.com/giuseppealberico1-svg/ProyectoM1_Giuseppe).

## Funciones de la página

- Generar paletas de **6, 8 o 9 colores**.
- Mostrar el mismo color en formato **HSL o HEX**.
- Bloquear un color para conservarlo al generar otra combinación.
- Mover el último color bloqueado al primer espacio y mantener los demás bloqueados a continuación.
- Copiar un código individual o todos los códigos de la paleta, en el orden visible.
- Copiar el HEX directamente al hacer clic en la muestra de color, incluso si los códigos se muestran en HSL.
- Guardar varias paletas con un nombre opcional.
- Recuperar los colores, el orden, el formato y los bloqueos de una paleta guardada.
- Eliminar paletas guardadas.
- Usar una distribución que se adapta al ancho de la pantalla.

El guardado utiliza `localStorage`: pertenece al navegador y al origen de la página. No hay cuentas, base de datos remota ni sincronización entre dispositivos.

## Tecnologías y conceptos aplicados

| Tecnología | Aplicación en el proyecto |
| --- | --- |
| HTML | Estructura con `header`, `main`, `section`, `article` y `footer`; formulario, botones e imagen con texto alternativo. |
| CSS | Variables, selectores, espaciados, bordes, Flexbox, Grid y consultas de medios para distintos tamaños. |
| JavaScript | Variables, funciones, condicionales, bucles, arreglos y objetos. |
| DOM | Selección de elementos, creación de tarjetas, actualización del contenido y manejo del foco. |
| Eventos | Respuesta a `submit`, `change` y `click` mediante `addEventListener`. |
| Arreglos | Uso de `map`, `filter`, `forEach`, `splice`, `unshift` y `concat`. |
| Almacenamiento | Conversión con `JSON.stringify` y `JSON.parse` para guardar y recuperar paletas. |
| Portapapeles | Copia mediante `navigator.clipboard.writeText`, con alternativas cuando no está disponible. |

Se incorporaron etiquetas de formulario, foco visible, un enlace para saltar al contenido y avisos con `role="status"`. Los botones de bloqueo informan su estado mediante `aria-pressed`.

## Estructura del proyecto

```text
ProyectoM1_Giuseppe/
├── README.md
├── index.html              # Abre la aplicación de Desarrollo
├── .nojekyll
├── .gitignore
├── Desarrollo/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── img/
│       ├── giuseppe-sin-fondo.png
│       └── giuseppe.png
└── Documentación/
    ├── README.md           # Guía completa
    ├── prompts.md
    └── capturas/
```

- **`index.html`** contiene la estructura y conecta los otros archivos mediante rutas relativas.
- **`style.css`** define el aspecto y la distribución.
- **`app.js`** contiene la generación, los bloqueos, la copia y el guardado.
- **`img/giuseppe-sin-fondo.png`** es la imagen utilizada en el pie de página. `giuseppe.png` se conserva como recurso adicional.
- **`README.md`** es esta documentación, que GitHub muestra en la portada del repositorio.
- **`Documentación/prompts.md`** registra pedidos reales, resultados y el estado de la evidencia visual.

## Cómo abrirlo

1. Descargá o copiá la carpeta completa del proyecto.
2. Conservá juntos `index.html`, `style.css`, `app.js` y la carpeta `img`.
3. Abrí `Desarrollo/index.html` en el navegador.
4. Comprobá que aparezcan las tarjetas de colores, los estilos y la foto del pie.

No necesita instalar paquetes ni ejecutar una compilación. El almacenamiento y el portapapeles dependen de las opciones del navegador. Publicarlo mediante HTTPS ofrece un contexto adecuado para la API moderna de copia.

## Guía de uso

### Generar y cambiar el formato

1. Elegí la cantidad de colores.
2. Presioná **Generar paleta** para renovar los colores libres.
3. Seleccioná **HEX** o **HSL** para cambiar la representación de los códigos.

Cambiar el formato conserva los colores y los bloqueos. Cambiar la cantidad genera una combinación del nuevo tamaño, conservando los bloqueados que entren en ella.

### Conservar colores

1. Presioná **Bloquear** en una tarjeta.
2. Ese color pasa al primer espacio y queda marcado como bloqueado.
3. Generá otra paleta: ese color se mantiene.
4. Presioná otra vez **Bloquear** para liberarlo.

Si bloqueás varios colores, el último bloqueado queda primero. Si reducís la cantidad de tarjetas, se descartan las posiciones finales, aunque estén bloqueadas.

### Copiar colores

1. Elegí el formato que necesitás.
2. Usá **Copiar código** para copiar un solo color.
3. Usá **Copiar paleta completa** para copiar todos, separados por saltos de línea.
4. Pegá el resultado en tu editor o aplicación de destino.

También podés presionar la muestra que dice **Copiar HEX**: esa acción copia siempre el HEX de ese color.

Si falla la copia automática, aparece un cuadro con los códigos seleccionados para copiarlos manualmente con **Ctrl+C** o la opción de tu dispositivo.

### Guardar y recuperar paletas

1. Prepará una combinación y sus bloqueos.
2. Escribí un nombre, si querés. Sin nombre se utiliza uno automático.
3. Presioná **Guardar paleta**.
4. Buscala en **Paletas guardadas**.
5. Presioná **Cargar** para recuperar esa combinación o **Eliminar** para quitarla del guardado.

Al abrir de nuevo la página se genera una combinación nueva; las paletas guardadas se recuperan desde su sección. Modificar una paleta cargada no cambia la versión guardada: para conservar los cambios hay que guardarla nuevamente.

## Cómo lo construimos paso a paso

### 1. Separar estructura, presentación y comportamiento

Organizamos el contenido en `index.html`, los estilos en `style.css` y la lógica en `app.js`. El HTML enlaza el CSS con `link` y carga JavaScript con `defer`, para que la estructura esté disponible antes de ejecutar el código.

### 2. Construir la interfaz

Agregamos los selectores de cantidad y formato, el botón de generación, la zona de resultados y el pie con el nombre y la foto de Giuseppe. Los controles tienen etiquetas para identificar su función.

### 3. Definir los estilos

Usamos variables CSS para compartir colores y medidas. Flexbox organiza los controles y Grid distribuye las tarjetas. Las consultas de medios ajustan la cantidad de columnas en pantallas más pequeñas.

### 4. Representar cada color como un objeto

Cada elemento del arreglo `colores` contiene las propiedades `hsl`, `hex` y `bloqueado`. De esta manera, la representación visual y las acciones trabajan sobre los mismos datos.

`crearColor()` genera valores HSL aleatorios. `hslAHex()` calcula el HEX equivalente: cambiar de formato no genera un color diferente.

### 5. Dibujar las tarjetas mediante el DOM

`renderizar()` recorre el arreglo y crea una tarjeta por color usando `document.createElement`. Agrega la muestra, el código, el indicador y los botones. Luego inserta los elementos con `append`.

Los nombres guardados se muestran con `textContent`, para tratarlos como texto.

### 6. Conectar los controles con eventos

El evento `submit` del formulario genera una paleta y utiliza `preventDefault()` para evitar recargar la página. Los eventos `change` responden a los selectores y los eventos `click` activan los botones.

### 7. Bloquear y ordenar los colores

El botón cambia la propiedad `bloqueado`. Al bloquear, `splice` retira el objeto de su posición y `unshift` lo coloca al principio. Al desbloquear, `filter` y `concat` agrupan primero los que continúan bloqueados.

`generarPaleta()` conserva los objetos bloqueados que entran en el tamaño elegido y crea colores nuevos para las posiciones libres. Tras reconstruir las tarjetas, se devuelve el foco al botón del color que se estaba usando.

### 8. Copiar un color o la combinación completa

Cada botón individual utiliza el código del formato activo. Para toda la paleta, `map` extrae los códigos y `join("\n")` los une respetando el orden.

`copiarTexto()` intenta utilizar la API moderna del portapapeles. Si falla, prueba una selección temporal; si tampoco funciona, ofrece el cuadro de copia manual. El aviso de éxito solo aparece cuando la operación informa que se completó.

### 9. Guardar paletas en el navegador

Al guardar, creamos una copia de los objetos de colores para que los cambios posteriores no modifiquen el guardado. También conservamos el nombre y el formato.

Convertimos la lista a texto con `JSON.stringify` y la almacenamos en `localStorage`, con la clave `colorfly.paletas.v1`. Al iniciar, `JSON.parse` permite recuperarla y se comprueba la estructura de los datos antes de mostrarla.

### 10. Recuperar, eliminar y comunicar errores

**Cargar** copia los datos guardados a la paleta activa y actualiza los selectores. **Eliminar** guarda una lista sin la paleta elegida. Los cambios se reflejan en la lista visible después de que el almacenamiento informa que pudo guardarlos.

Usamos `try...catch` para mostrar avisos si el almacenamiento o el portapapeles fallan. El generador sigue disponible aunque no puedan recuperarse los guardados.

## Decisiones técnicas

| Decisión | Motivo y consecuencia |
| --- | --- |
| HTML, CSS y JavaScript sin frameworks | Permite explicar las bases y abrir el proyecto sin instalar dependencias. |
| Separar los tres archivos | Facilita encontrar la estructura, los estilos y el comportamiento. Las rutas relativas sirven también al publicar bajo el nombre del repositorio. |
| Generar HSL y calcular su HEX equivalente | Mantiene un solo color con dos representaciones. El cambio de formato conserva la combinación. |
| Usar un arreglo de objetos como estado | Guarda juntos los códigos y el bloqueo de cada color; el DOM se reconstruye a partir de esos datos. |
| Mover el color bloqueado al principio | Da prioridad visible al último color elegido. Al desbloquear, los que siguen bloqueados permanecen agrupados primero. |
| Reconstruir las tarjetas con `createElement` | Mantiene una lógica sencilla para 6, 8 o 9 tarjetas. Se restaura el foco después de bloquear para facilitar el uso con teclado. |
| Guardar copias de las paletas | Evita modificar accidentalmente la versión guardada al editar una combinación cargada. |
| Utilizar `localStorage` y JSON | Ofrece persistencia sin servidor. Los datos quedan en ese navegador y origen; no hay sincronización ni respaldo remoto. |
| Mostrar texto con `textContent` | Los nombres escritos por el usuario se muestran como texto, sin interpretarse como HTML. |
| Usar alternativas de copia y avisos de error | Mantiene una salida manual cuando falla la API del portapapeles. El guardado visible solo se actualiza tras persistir correctamente. |
| Combinar Grid, Flexbox y consultas de medios | Adapta tarjetas, controles y pie de página a distintos anchos sin duplicar el contenido. |
| Animación breve con alternativa sin movimiento | Suaviza la aparición de tarjetas y se desactiva si el dispositivo solicita movimiento reducido. |

Estas decisiones describen la implementación actual. La generación busca combinaciones variadas; no garantiza armonía cromática ni contraste suficiente para cualquier uso de texto.

## Posibles mejoras

Propuestas futuras; **todavía no están implementadas**:

1. **Renombrar y actualizar paletas guardadas:** editar un guardado existente sin crear otra entrada.
2. **Exportar e importar JSON:** trasladar paletas entre navegadores y conservar una copia de respaldo.
3. **Exportar variables CSS:** copiar una combinación como `--color-1`, `--color-2`, etc., lista para otro proyecto.
4. **Medir contraste:** indicar si dos colores permiten leer texto según el nivel de contraste elegido.
5. **Elegir armonías cromáticas:** generar combinaciones complementarias, análogas o monocromáticas.
6. **Deshacer cambios:** recuperar una combinación anterior después de generar o eliminar por accidente.
7. **Compartir combinaciones con un enlace:** recuperar los colores de una URL, sin requerir cuentas.
8. **Ampliar las pruebas en navegadores reales:** revisar teclado, tamaños móviles y comportamientos de almacenamiento y copia.

## Prompts y evidencia del proceso

El [registro de prompts](./prompts.md) incluye pedidos reales de esta conversación, su resultado y cómo comprobarlo. No se reconstruyeron mensajes desconocidos ni se presentan mejoras futuras como funciones realizadas.

## Revisión de la rúbrica de Henry

Comparación con la [rúbrica FE Color Palette](https://drive.google.com/file/d/1NIpVSbm4ZbYSLyPL7suFEqt4tGobxVYQ/view), revisada el 9 de diciembre de 2026. Es una autoevaluación técnica, no una calificación de Henry.

| Requisito | Estado y evidencia |
| --- | --- |
| Estructura clara | Archivos separados para HTML, CSS y JavaScript, más imagen y documentación. |
| Repositorio y commits descriptivos | Repositorio público con código y documentación separados e historial de commits descriptivos de la publicación. No se reconstruyó un historial ficticio del desarrollo previo. |
| Despliegue en GitHub Pages | Demo pública desplegada y verificada: [abrir aplicación](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/). |
| HTML semántico | `header`, un `main`, `section`, tarjetas `article`, `nav` en el pie y `footer`. |
| CSS coherente | Variables, Grid, Flexbox y reglas para distintos anchos. Revisado en Brave, incluido el pie a 390 píxeles de viewport. |
| Colores aleatorios HSL y formato adicional | HSL y HEX del mismo color; conversión y cambio de formato implementados. |
| Render dinámico y selector 6/8/9 | Tarjetas creadas desde JavaScript y regeneradas al cambiar la cantidad. |
| Interfaz clara y funcional | Controles etiquetados, avisos de estado y foco visible. Probados generación, cantidades, bloqueos, guardado, recuperación y copia en Brave. |
| Prompts con evidencia visual | Registro de mensajes reales y capturas de resultados en escritorio y móvil. |
| README: uso, despliegue, decisiones y mejoras | Secciones presentes en este documento. |
| Extras | Copia individual/completa y desde la muestra, bloqueos, reordenamiento, guardado local y animación con movimiento reducido implementados. |

## Comprobaciones

Se verificó la lógica con pruebas en un entorno de DOM simulado: generación, bloqueos, copia individual y completa en HEX/HSL, guardado, recuperación tras reinicializar, eliminación, independencia de las copias y manejo de fallos de almacenamiento y portapapeles. Además se probó la aplicación local en Brave: recuperación después de recargar, portapapeles real, cantidades 6/8/9, imagen cargada y pie en escritorio y viewport de 390 píxeles, sin desbordamiento horizontal observado.

Antes de entregar, realizá estas comprobaciones en la página:

- [x] Los estilos y la imagen cargan.
- [x] La cantidad de tarjetas coincide con 6, 8 o 9.
- [x] Cambiar de formato conserva los colores.
- [x] Bloquear mueve el color al primer espacio y generar lo conserva.
- [x] Copiar un color envía su código correcto al portapapeles.
- [x] Copiar la paleta envía todos los códigos al portapapeles en el orden visible.
- [x] Guardar, recargar y cargar recupera colores, formato y bloqueos.
- [x] Eliminar quita la paleta también después de recargar.
- [x] Se verificó el avance del foco con Tab y su contorno visible, y se revisó el pie en una pantalla angosta sin desbordamiento horizontal.

## Subir el proyecto a GitHub

Git es la herramienta de control de versiones; GitHub aloja el repositorio. Estos pasos describen la subida desde la web:

1. Iniciá sesión en tu cuenta de GitHub y creá un repositorio llamado `ProyectoM1_Giuseppe`.
2. Pegá la descripción breve de este documento. Si usarás GitHub Pages con GitHub Free, elegí visibilidad pública.
3. Entrá al repositorio y elegí **Add file → Upload files**.
4. Conservá la estructura de la entrega: `Desarrollo` para el código y `Documentación` para la guía, prompts y capturas. El `index.html` de la raíz abre la aplicación de `Desarrollo`.
5. Incluí este `README.md`. Subí los archivos descomprimidos; un ZIP solo no publica la página.
6. Escribí un mensaje como `Agregar Colorfly Studio y documentación` y confirmá la subida siguiendo la interfaz.
7. Revisá que la portada muestre los archivos y esta documentación.

Referencia: [subir archivos a un repositorio — GitHub Docs](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

## Publicar la página con GitHub Pages

Después de subir los archivos:

1. Abrí **Settings → Pages** dentro del repositorio.
2. En **Build and deployment → Source**, elegí **Deploy from a branch**.
3. Seleccioná la rama que contiene los archivos, normalmente `main`, y la carpeta **/(root)**.
4. Presioná **Save**.
5. Cuando termine el despliegue, abrí el enlace que indique GitHub Pages y comprobá la página.

Referencias: [configurar la fuente de publicación](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) y [crear un sitio con GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

**Estado:** código y documentación publicados. GitHub Pages configurado desde `main` y `/(root)`. [Demo verificada](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/). La entrada de la raíz dirige a `Desarrollo/` para conservar la estructura solicitada por Henry.

## Problemas frecuentes

| Problema | Qué revisar |
| --- | --- |
| La página aparece sin estilos | Que `style.css` esté junto a `index.html` y se conserve el nombre exacto. |
| No aparece la foto | La carpeta `img`, el archivo `giuseppe-sin-fondo.png` y sus mayúsculas/minúsculas. |
| No funcionan los botones | Que `app.js` se haya subido y no haya errores en la consola del navegador. |
| No se guarda una paleta | El aviso de la página y si el navegador permite almacenamiento para ese sitio. |
| No se ven los guardados de la copia local en GitHub Pages | Son orígenes diferentes: el almacenamiento local no se transfiere automáticamente. |
| Se borraron las paletas guardadas | Limpiar los datos del sitio también elimina `localStorage`; no existe una copia remota. |
| No copia automáticamente | Usar la copia manual que ofrece la página y comprobar las opciones del navegador. |
| GitHub Pages devuelve un error 404 | La rama y carpeta elegidas, la ubicación de `index.html` y el resultado del despliegue. |

## Autor

Página creada por **Giuseppe**. Proyecto de práctica para explicar y aplicar los conceptos utilizados en su construcción.
