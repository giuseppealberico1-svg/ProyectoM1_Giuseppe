# Prompts y resultados — Colorfly Studio

Registro de mensajes reales del proceso con asistencia de IA. Se conservan los pedidos tal como fueron escritos; las explicaciones de resultados son resúmenes. No se atribuyen a la IA instrucciones que no constan en la conversación.

## 1. Bloquear colores

**Pedido:**

> empezemos por eso bloquear colores , si no me equivoco hay una seccion de css o dom que nos permite hacer erso no ?

**Resultado actual:** cada tarjeta tiene un botón que modifica la propiedad `bloqueado` y actualiza la presentación mediante el DOM. Al generar otra paleta se conservan los bloqueados que entran en el tamaño elegido.

**Cómo comprobarlo:** bloquear una tarjeta, generar y comparar el código del color conservado.

## 2. Mover el color elegido al primer espacio

**Pedido:**

> quiero tambienq ue el que bloquiemos pase al primer espacio es eso posible ? me puedes explicar como lo harias

**Resultado actual:** el color recién bloqueado se retira con `splice` y se agrega al comienzo con `unshift`. Al liberarlo, los que siguen bloqueados quedan primero.

**Cómo comprobarlo:** bloquear la tercera tarjeta y verificar que ese código aparece en el primer espacio, con el indicador de bloqueo.

## 3. Guardar y copiar

**Pedido:**

> nos falta el guardar paleta , y copiar cada color o la paleta completa de colores seleccionado

**Resultado actual:** guardado con nombre opcional en `localStorage`, recuperación y eliminación, copia individual y de la paleta completa en HEX/HSL, con alternativa manual si falla la copia automática.

**Cómo comprobarlo:** guardar una paleta, recargar y cargarla; copiar los códigos y pegarlos para comparar su formato y orden.

## 4. Documentar el trabajo

**Pedido:**

> despues quiero que me ayudaes a hacer la pagina de git , tanto para subir el archivo como para hacer la descripcion con indice y guias paso a paso de lo que hicimos

**Resultado actual:** `README.md` con descripción, índice, guía de uso, explicación de la implementación e instrucciones para GitHub y GitHub Pages. La preparación local no equivale a una publicación realizada.

## 5. Mejoras, decisiones, pie y demo

**Pedido:**

> agreguemos un apartado de posibles mehjores y uno de desiciones tecnicas y ahora revisamos la pagina de henry a ver si falta algo , ademnas de mejhorar el fooder , y agregar una demo en vivo de la pagina

**Resultado implementado:** apartados de decisiones técnicas y posibles mejoras, revisión contra la rúbrica, y pie con identidad del proyecto, autor, tecnologías y enlaces internos. La [demo pública](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/) fue publicada y verificada.

## Evidencia visual de los resultados

Capturas reales de la aplicación local en Brave, obtenidas el 9 de diciembre de 2026:

### Paleta bloqueada y guardada

![Seis colores HEX, primer color bloqueado y paleta guardada con nombre](./capturas/01-paleta-bloqueada-guardada.jpg)

Se probó además que la misma combinación se recupera después de recargar y que los códigos copiados coinciden con el portapapeles real.

### Pie en escritorio

![Pie con navegación, foto de Giuseppe y tecnologías del proyecto](./capturas/02-pie-escritorio.jpg)

### Pie en móvil

![Pie adaptado a una pantalla angosta, sin desbordamiento horizontal](./capturas/03-pie-movil.jpg)

### Demo pública

[Visitar la aplicación publicada](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/). La captura siguiente corresponde a esa demo, verificada en Brave con estilos, imagen, generación y pegado real de códigos. La captura muestra el contenido de la página; el enlace anterior identifica su dirección.

![Aplicación publicada en GitHub Pages](./capturas/04-demo-publica.jpg)

Las capturas anteriores corresponden a la prueba local y están identificadas por separado.
