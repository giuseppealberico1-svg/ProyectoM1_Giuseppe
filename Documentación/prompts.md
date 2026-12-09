# Prompts y resultados — Colorfly Studio

Registro de pedidos reales realizados durante el desarrollo con asistencia de inteligencia artificial (IA). Se corrigieron la ortografía y la puntuación para facilitar la lectura, conservando el sentido de cada pedido. Las versiones revisadas no son transcripciones literales; las explicaciones de los resultados son resúmenes.

## 1. Bloquear colores

**Pedido revisado:**

> Empecemos por bloquear colores. Si no me equivoco, hay una sección de CSS o del DOM que nos permite hacer eso, ¿no?

**Resultado actual:** cada tarjeta tiene un botón que modifica la propiedad `bloqueado` y actualiza la presentación mediante el DOM. Al generar otra paleta se conservan los bloqueados que entran en el tamaño elegido.

**Cómo comprobarlo:** bloquear una tarjeta, generar y comparar el código del color conservado.

## 2. Mover el color elegido al primer espacio

**Pedido revisado:**

> Quiero también que el color que bloqueemos pase al primer espacio. ¿Es eso posible? ¿Me podés explicar cómo lo harías?

**Resultado actual:** el color recién bloqueado se retira con `splice` y se agrega al comienzo con `unshift`. Al liberarlo, los que siguen bloqueados quedan primero.

**Cómo comprobarlo:** bloquear la tercera tarjeta y verificar que ese código aparece en el primer espacio, con el indicador de bloqueo.

## 3. Guardar y copiar

**Pedido revisado:**

> Nos falta agregar la opción «Guardar paleta» y permitir copiar cada color o la paleta completa de colores seleccionados.

**Resultado actual:** guardado con nombre opcional en `localStorage`, recuperación y eliminación, copia individual y de la paleta completa en HEX/HSL, con alternativa manual si falla la copia automática.

**Cómo comprobarlo:** guardar una paleta, recargar y cargarla; copiar los códigos y pegarlos para comparar su formato y orden.

## 4. Documentar el trabajo

**Pedido revisado:**

> quiero que me ayudes a ordenar la pagina de README.MD para que lusca mejor y sea mas atractiva a la vista.

**Resultado actual:** `README.md` con descripción, índice, guía de uso, explicación de la implementación e instrucciones para GitHub y GitHub Pages. El repositorio y la demo están publicados.

## 5. Mejoras, decisiones, pie y demo

**Pedido revisado:**

> Agreguemos un apartado de posibles mejoras y otro de decisiones técnicas.  Además agreguemos una demo en vivo de la aplicación.

**Resultado implementado:** apartados de decisiones técnicas y posibles mejoras, revisión de la rúbrica y pie de página con la identidad del proyecto, autor, tecnologías y enlaces internos. La [demo pública](https://giuseppealberico1-svg.github.io/ProyectoM1_Giuseppe/) fue publicada y verificada.

## Capturas del intercambio con la IA

<img width="886" height="586" alt="image" src="https://github.com/user-attachments/assets/1c499313-a915-4bf0-86ff-f9fb06d92fdc" />
<img width="771" height="631" alt="image" src="https://github.com/user-attachments/assets/05f576f7-958b-4c92-8079-e65689f290f1" />
<img width="838" height="442" alt="image" src="https://github.com/user-attachments/assets/caf00544-328b-4aa4-88e2-3d4ae0916877" />
<img width="816" height="543" alt="image" src="https://github.com/user-attachments/assets/2a402703-f572-4112-b528-1265d79405b1" />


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
