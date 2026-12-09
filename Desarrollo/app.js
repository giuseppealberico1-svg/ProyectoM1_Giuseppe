const controles = document.getElementById("controles");
const cantidad = document.getElementById("cantidad");
const formato = document.getElementById("formato");
const contenedor = document.getElementById("paleta");
const estado = document.getElementById("estado");
const nombrePaleta = document.getElementById("nombre-paleta");
const guardarPaleta = document.getElementById("guardar-paleta");
const copiarPaleta = document.getElementById("copiar-paleta");
const listaGuardadas = document.getElementById("paletas-guardadas");
const sinGuardadas = document.getElementById("sin-guardadas");
const copiaManual = document.getElementById("copia-manual");
const textoCopia = document.getElementById("texto-copia");
const cerrarCopia = document.getElementById("cerrar-copia");
const claveGuardadas = "colorfly.paletas.v1";
let colores = [];
let generaciones = 0;
let paletasGuardadas = [];
let origenCopia = null;

function enteroAleatorio(minimo, maximo) {
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

// Convertimos el mismo color HSL a HEX, no generamos otro distinto.
function hslAHex(h, s, l) {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let rgb;
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return "#" + rgb.map(canal =>
    Math.round((canal + m) * 255)
      .toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}

function crearColor() {
  const h = enteroAleatorio(0, 359);
  const s = enteroAleatorio(45, 90);
  const l = enteroAleatorio(30, 75);
  return {
    hsl: `hsl(${h}, ${s}%, ${l}%)`,
    hex: hslAHex(h, s, l),
    bloqueado: false
  };
}

function actualizarBloqueo(tarjeta, boton, indicador, color) {
  tarjeta.classList.toggle("bloqueada", color.bloqueado);
  boton.setAttribute("aria-pressed", String(color.bloqueado));
  indicador.hidden = !color.bloqueado;
}

// La alternativa con selección permite copiar también al abrir index.html.
function copiarConSeleccion(texto) {
  const campoTemporal = document.createElement("textarea");
  campoTemporal.value = texto;
  campoTemporal.className = "copiador-temporal";
  campoTemporal.setAttribute("readonly", "");
  campoTemporal.setAttribute("aria-label", "Texto para copiar");
  document.body.append(campoTemporal);
  try {
    campoTemporal.select();
    return document.execCommand("copy");
  } finally {
    campoTemporal.remove();
    if (origenCopia) origenCopia.focus();
  }
}

async function copiarTexto(texto, mensaje) {
  origenCopia = document.activeElement;
  copiaManual.hidden = true;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(texto);
      } catch (error) {
        if (!copiarConSeleccion(texto)) throw error;
      }
    } else if (!copiarConSeleccion(texto)) {
      throw new Error("Portapapeles no disponible");
    }
    estado.textContent = mensaje;
  } catch (error) {
    copiaManual.hidden = false;
    textoCopia.value = texto;
    textoCopia.focus();
    textoCopia.select();
    estado.textContent = "La copia automática no está disponible. Dejamos los códigos seleccionados para que puedas copiarlos.";
  }
}

function copiarCodigo(codigo) {
  return copiarTexto(codigo, `Código copiado: ${codigo}`);
}

function renderizar(colorEnfocado = null) {
  copiaManual.hidden = true;
  let botonParaEnfocar = null;
  contenedor.replaceChildren();
  colores.forEach((color, indice) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    const muestra = document.createElement("button");
    muestra.type = "button";
    muestra.className = "muestra";
    muestra.style.backgroundColor = color.hsl;
    muestra.setAttribute("aria-label", `Copiar HEX del color ${indice + 1}: ${color.hex}`);
    muestra.addEventListener("click", () => copiarCodigo(color.hex));
    const etiquetaMuestra = document.createElement("span");
    etiquetaMuestra.textContent = "Copiar HEX";
    muestra.append(etiquetaMuestra);
    const datos = document.createElement("div");
    datos.className = "datos";
    const titulo = document.createElement("h3");
    titulo.textContent = `Color ${indice + 1}`;
    const indicador = document.createElement("span");
    indicador.className = "indicador-bloqueo";
    indicador.textContent = "Bloqueado";
    const encabezado = document.createElement("div");
    encabezado.className = "encabezado-tarjeta";
    encabezado.append(titulo, indicador);
    const codigo = document.createElement("code");
    const valor = color[formato.value];
    codigo.textContent = valor;
    const copiar = document.createElement("button");
    copiar.type = "button";
    copiar.textContent = "Copiar código";
    copiar.setAttribute("aria-label", `Copiar color ${indice + 1}: ${valor}`);
    copiar.addEventListener("click", () => copiarCodigo(valor));
    const bloquear = document.createElement("button");
    bloquear.type = "button";
    bloquear.textContent = "Bloquear";
    bloquear.setAttribute("aria-label", `Bloquear color ${indice + 1}`);
    actualizarBloqueo(tarjeta, bloquear, indicador, color);
    bloquear.addEventListener("click", function () {
      color.bloqueado = !color.bloqueado;
      if (color.bloqueado) {
        // Quitamos el color de su lugar y lo ponemos primero, sin duplicarlo.
        colores.splice(indice, 1);
        colores.unshift(color);
      } else {
        // Al liberarlo, queda detrás de los que siguen bloqueados.
        const bloqueados = colores.filter(item => item.bloqueado);
        const libres = colores.filter(item => !item.bloqueado);
        colores = bloqueados.concat(libres);
      }
      renderizar(color);
      estado.textContent = color.bloqueado
        ? "Color bloqueado y movido al primer espacio. Se conservará al generar otra paleta."
        : "Color desbloqueado. Los colores bloqueados siguen primero.";
    });
    const acciones = document.createElement("div");
    acciones.className = "acciones-tarjeta";
    acciones.append(copiar, bloquear);
    datos.append(encabezado, codigo, acciones);
    tarjeta.append(muestra, datos);
    contenedor.append(tarjeta);
    if (color === colorEnfocado) botonParaEnfocar = bloquear;
  });
  // El botón se reconstruyó: devolvemos el foco al mismo color.
  if (botonParaEnfocar) botonParaEnfocar.focus();
}

function generarPaleta() {
  const total = Number(cantidad.value);
  if (![6, 8, 9].includes(total)) {
    estado.textContent = "Elegí 6, 8 o 9 colores.";
    return;
  }
  // Conservamos cada color bloqueado en su posición. Las posiciones que
  // quedan fuera al reducir el tamaño se eliminan, aunque estén bloqueadas.
  const nuevaPaleta = [];
  for (let i = 0; i < total; i += 1) {
    const colorActual = colores[i];
    if (colorActual && colorActual.bloqueado) {
      nuevaPaleta.push(colorActual);
    } else {
      nuevaPaleta.push(crearColor());
    }
  }
  colores = nuevaPaleta;
  generaciones += 1;
  renderizar();
  const bloqueados = colores.filter(color => color.bloqueado).length;
  estado.textContent = bloqueados === total
    ? "Todos los colores están bloqueados. Desbloqueá alguno para generar nuevos colores."
    : `Paleta ${generaciones}: ${total} colores, ${bloqueados} bloqueados.`;
}

controles.addEventListener("submit", function (event) {
  event.preventDefault();
  generarPaleta();
});
cantidad.addEventListener("change", generarPaleta);
formato.addEventListener("change", function () {
  renderizar();
  estado.textContent = `Formato ${formato.value.toUpperCase()} aplicado.`;
});
copiarPaleta.addEventListener("click", function () {
  const codigos = colores.map(color => color[formato.value]).join("\n");
  copiarTexto(codigos, `Paleta completa copiada: ${colores.length} colores en ${formato.value.toUpperCase()}.`);
});

guardarPaleta.addEventListener("click", function () {
  const nombre = nombrePaleta.value.trim() || `Paleta ${paletasGuardadas.length + 1}`;
  const nueva = {
    nombre,
    formato: formato.value,
    colores: colores.map(color => ({ ...color }))
  };
  if (actualizarGuardadas([nueva, ...paletasGuardadas])) {
    estado.textContent = `Paleta guardada: ${nombre}. Podés recuperarla en Paletas guardadas.`;
  }
});

cerrarCopia.addEventListener("click", function () {
  copiaManual.hidden = true;
  if (origenCopia) origenCopia.focus();
});

function recuperarGuardadas() {
  try {
    const datos = JSON.parse(localStorage.getItem(claveGuardadas) || "[]");
    // No dibujamos como paletas los datos antiguos o dañados del navegador.
    if (!Array.isArray(datos)) throw new Error("Datos inválidos");
    const validas = datos.filter(paleta =>
      paleta && typeof paleta.nombre === "string" &&
      ["hex", "hsl"].includes(paleta.formato) &&
      Array.isArray(paleta.colores) && [6, 8, 9].includes(paleta.colores.length) &&
      paleta.colores.every(color =>
        color && /^#[0-9A-F]{6}$/i.test(color.hex) &&
        typeof color.hsl === "string" &&
        /^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/.test(color.hsl) &&
        typeof color.bloqueado === "boolean"
      )
    );
    paletasGuardadas = validas;
    return validas.length === datos.length ? "" : "Algunas paletas guardadas tenían datos inválidos y no se cargaron.";
  } catch (error) {
    return "No se pudieron recuperar las paletas guardadas. Podés seguir generando y copiando colores.";
  }
}

function actualizarGuardadas(nuevas) {
  try {
    // Solo cambiamos la lista visible después de confirmar el guardado.
    localStorage.setItem(claveGuardadas, JSON.stringify(nuevas));
    paletasGuardadas = nuevas;
    renderizarGuardadas();
    return true;
  } catch (error) {
    estado.textContent = "No se pudo guardar el cambio. El almacenamiento del navegador está bloqueado o no tiene espacio.";
    return false;
  }
}

function renderizarGuardadas() {
  listaGuardadas.replaceChildren();
  sinGuardadas.hidden = paletasGuardadas.length > 0;
  paletasGuardadas.forEach(paleta => {
    const elemento = document.createElement("li");
    elemento.className = "paleta-guardada";
    const titulo = document.createElement("h3");
    titulo.textContent = paleta.nombre;
    const vista = document.createElement("div");
    vista.className = "vista-guardada";
    vista.setAttribute("aria-hidden", "true");
    paleta.colores.forEach(color => {
      const muestra = document.createElement("span");
      muestra.style.backgroundColor = color.hsl;
      vista.append(muestra);
    });
    const detalle = document.createElement("p");
    detalle.textContent = `${paleta.colores.length} colores en ${paleta.formato.toUpperCase()}`;
    const cargar = document.createElement("button");
    cargar.type = "button";
    cargar.className = "boton-secundario";
    cargar.textContent = "Cargar";
    cargar.setAttribute("aria-label", `Cargar paleta ${paleta.nombre}`);
    cargar.addEventListener("click", function () {
      // Editar una paleta cargada no debe modificar la versión guardada.
      colores = paleta.colores.map(color => ({ ...color }));
      cantidad.value = String(colores.length);
      formato.value = paleta.formato;
      nombrePaleta.value = paleta.nombre;
      renderizar();
      estado.textContent = `Paleta cargada: ${paleta.nombre}.`;
      copiarPaleta.focus();
    });
    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "boton-secundario";
    eliminar.textContent = "Eliminar";
    eliminar.setAttribute("aria-label", `Eliminar paleta ${paleta.nombre}`);
    eliminar.addEventListener("click", function () {
      const restantes = paletasGuardadas.filter(item => item !== paleta);
      if (actualizarGuardadas(restantes)) {
        estado.textContent = `Paleta eliminada: ${paleta.nombre}.`;
        (listaGuardadas.querySelector("button") || guardarPaleta).focus();
      }
    });
    const acciones = document.createElement("div");
    acciones.className = "acciones-guardada";
    acciones.append(cargar, eliminar);
    elemento.append(titulo, vista, detalle, acciones);
    listaGuardadas.append(elemento);
  });
}

const avisoGuardadas = recuperarGuardadas();
renderizarGuardadas();
generarPaleta();
if (avisoGuardadas) estado.textContent = avisoGuardadas;
