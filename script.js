/*//1. PASOS PARA UNIR CON JAVASCRISPT, AL FINAL AGREGAR ESTA LINEA: 
// //<script src = "script"></script>
console.log("script cargado")

//2. SELECCIONAR LOS ELEMENTOS: es para decirle a JS que agarre los elementos del html y queryselector usa los mismos selectores que css


/* 
document         → el documento HTML completo
.querySelector   → "busca dentro de él"
(".op1")         → el elemento que tenga clase op1
=                → guárdalo en...
const op1        → esta variable llamada op1

const op1 = document.querySelector(".op1")
const op2 = document.querySelector(".op2")
const op3 = document.querySelector(".op3")

//verificar si funciona: console.log("op1:", op1)
console.log("op1:", op1)
console.log("op2:", op2)
console.log("op3:", op3)

//3. LOS DATOS: Se hace un arreglo de las ropas
//objeto categoria donde cada objeto es un arreglo
const categorias = {
    ropa:[
        "imagenes/ropa/ropa1.png",
        "imagenes/ropa/ropa2.png",
        "imagenes/ropa/ropa3.png"
    ],
    pelo:[
        "imagenes/pelo/pelo1.png",
        "imagenes/pelo/pelo2.png",
        "imagenes/pelo/pelo3.png"
    ],
    acce:[
        "imagenes/acce/acce1.png",
        "imagenes/acce/acce2.png",
        "imagenes/acce/acce3.png"
    ],
    accePelo:[
        "imagenes/accePelo/accePelo1.png",
        "imagenes/accePelo/accePelo2.png",
        "imagenes/accePelo/accePelo3.png"
    ]

}

//var para el estado que esta seleccionado
let categoriaActiva = "ropa"; 
let indiceActual = 0
console.log("categorias cargadas:", categorias)

//PASO FINAL PARA PONER ROPA
function aplicarPrenda() {
  const src = categorias[categoriaActiva][indiceActual]
  const capa = capas[categoriaActiva]

  capa.src = src
  capa.style.display = "block"
}


//3: MOSTRAR EN LOS CUADROS
function mostrarOpciones(){
    const lista = categorias[categoriaActiva]
    const total = lista.length //cual seria el tamaño? 

    //para que sea cirular 
    //funcionamiento
    /*
    suponiendo total = 3 e indice actual = 0 
    iAnterior  = (0 - 1 + 3) % 3  =  2 % 3  =  2  ← el último
    iCentro    = 0
    iSiguiente = (0 + 1) % 3      =  1 % 3  =  1


    si indice actual = 2 - el ultimo
    iAnterior  = (2 - 1 + 3) % 3  =  4 % 3  =  1
    iCentro    = 2
    iSiguiente = (2 + 1) % 3      =  3 % 3  =  0  ← vuelve al primero

    El % total hace que el número nunca salga del rango 0 a total-1. El + total en el anterior evita números negativos — sin él (0 - 1) % 3 daría -1 que no es un índice válido.
    
    const iAnterior  = (indiceActual - 1 + total) % total
    const iCentro    = indiceActual
    const iSiguiente = (indiceActual + 1) % total

    //poner cada imagen en un cuadro: 
    op1.innerHTML = `<img src="${lista[iAnterior]}" class="img-${categoriaActiva}">`

    op2.innerHTML = `<img src="${lista[iCentro]}" class="img-${categoriaActiva}">`

    op3.innerHTML = `<img src="${lista[iSiguiente]}" class="img-${categoriaActiva}">`

     aplicarPrenda()

    console.log("mostrando índice:", iCentro, "→", lista[iCentro])
}

// Llamar la función para que se ejecute al cargar la página
mostrarOpciones()

//4. PONER LOS BOTONES A FUNCIONAR: usar event listeners, para usarlo primero tenemos que detectar el boton con query selector para que sepa que sobre esa accion estaremos realizado la acción.

const btnDer      = document.querySelector(".der")
const btnIzq      = document.querySelector(".izq")
const btnRopa     = document.querySelector(".ropa")
const btnPelo = document.getElementById("btn-pelo")
const btnAcce = document.getElementById("btn-acce")
const btnAccePelo = document.querySelector(".accePelo")
const btnReiniciar = document.querySelector(".reiniciar")

// 5. EVENTOS — qué hace cada botón al hacer click

// botón derecha → avanza al siguiente
btnDer.addEventListener("click", function() {
    console.log("categoriaActiva:", categoriaActiva)  // agrega esto
  console.log("lista:", categorias[categoriaActiva]) // y esto
  indiceActual = (indiceActual + 1) % categorias[categoriaActiva].length
  mostrarOpciones()
})

// botón izquierda → retrocede al anterior
btnIzq.addEventListener("click", function() {
  const total = categorias[categoriaActiva].length
  indiceActual = (indiceActual - 1 + total) % total
  mostrarOpciones()
})

// botones de categoría → cambian qué lista se muestra
btnRopa.addEventListener("click", function() {
  categoriaActiva = "ropa"
  indiceActual = 0
  mostrarOpciones()
})

btnPelo.addEventListener("click", function() {
  categoriaActiva = "pelo"
  indiceActual = 0
  mostrarOpciones()
})

btnAcce.addEventListener("click", function() {
  categoriaActiva = "acce"
  indiceActual = 0
  mostrarOpciones()
})

btnAccePelo.addEventListener("click", function() {
  categoriaActiva = "accePelo"
  indiceActual = 0
  mostrarOpciones()
})

//---------------------

// seleccionar las capas
const capaRopa     = document.querySelector(".capa-ropa")
const capaPelo     = document.querySelector(".capa-pelo")
const capaAcce     = document.querySelector(".capa-acce")
const capaAccePelo = document.querySelector(".capa-accePelo")

// objeto para encontrar la capa correcta según categoría activa
const capas = {
  ropa:     capaRopa,
  pelo:     capaPelo,
  acce:     capaAcce,
  accePelo: capaAccePelo
}

// click en op2 → aplica la prenda al personaje
op2.addEventListener("click", function() {
  const src = categorias[categoriaActiva][indiceActual]
  const capa = capas[categoriaActiva]
  
  capa.src = src          // cambia la imagen
  capa.style.display = "block"  // la hace visible
})

// reiniciar → esconde todas las capas
btnReiniciar.addEventListener("click", function() {
  capaRopa.style.display     = "none"
  capaPelo.style.display     = "none"
  capaAcce.style.display     = "none"
  capaAccePelo.style.display = "none"
  
  indiceActual = 0
  categoriaActiva = "ropa"
  mostrarOpciones()
})*/


//reorganizado codigo
console.log("script cargado")

// 1. SELECCIONAR ELEMENTOS DE LOS CUADROS
const op1 = document.querySelector(".op1")
const op2 = document.querySelector(".op2")
const op3 = document.querySelector(".op3")

// 2. SELECCIONAR BOTONES
const btnDer       = document.querySelector(".der")
const btnIzq       = document.querySelector(".izq")
const btnRopa      = document.querySelector(".ropa")
const btnPelo      = document.querySelector(".pelo")       // ← querySelector, no getElementById
const btnAcce      = document.querySelector(".acce")       // ← querySelector, no getElementById
const btnAccePelo  = document.querySelector(".accePelo")
const btnReiniciar = document.querySelector(".reiniciar")

// 3. SELECCIONAR CAPAS DEL PERSONAJE
const capaRopa     = document.querySelector(".capa-ropa")
const capaPelo     = document.querySelector(".capa-pelo")
const capaAcce     = document.querySelector(".capa-acce")
const capaAccePelo = document.querySelector(".capa-accePelo")

// 4. DATOS
const categorias = {
    ropa: [
        null,
        "imagenes/ropa/ropa1.png",
        "imagenes/ropa/ropa2.png",
        "imagenes/ropa/ropa3.png"
    ],
    pelo: [
        null,
        "imagenes/pelo/pelo1.png",
        "imagenes/pelo/pelo2.png",
        "imagenes/pelo/pelo3.png"
    ],
    acce: [
        null,
        "imagenes/acce/acce1.png",
        "imagenes/acce/acce2.png",
        "imagenes/acce/acce3.png"
    ],
    accePelo: [
        null,
        "imagenes/accePelo/accePelo1.png",
        "imagenes/accePelo/accePelo2.png",
        "imagenes/accePelo/accePelo3.png"
    ]
}

// objeto que conecta cada categoría con su capa
// (va después de las capas para que ya existan)
const capas = {
    ropa:     capaRopa,
    pelo:     capaPelo,
    acce:     capaAcce,
    accePelo: capaAccePelo
}

// 5. ESTADO
let categoriaActiva = "ropa"
let indiceActual = 0

// 6. FUNCIONES
/*function aplicarPrenda() {
    const src  = categorias[categoriaActiva][indiceActual]
    const capa = capas[categoriaActiva]
    capa.src = src
    capa.style.display = "block"
}*/

function aplicarPrenda(ruta) {
    const capa = capas[categoriaActiva]
    
    // Verificamos que la capa exista en el HTML para evitar errores en la consola
    if (capa) {
        capa.src = ruta // <-- Usamos la ruta que viene con el cambio de carpeta
        capa.style.display = "block"
    }
}

function contenidoCuadro(src) {
    if (src === null) {
        return `<span class="quitar">✕</span>`
    }
    return `<img src="${src}" class="img-${categoriaActiva}">`
}


function mostrarOpciones() {
    const lista = categorias[categoriaActiva]
    const total = lista.length

    const iAnterior  = (indiceActual - 1 + total) % total
    const iCentro    = indiceActual
    const iSiguiente = (indiceActual + 1) % total

    /*op1.innerHTML = `<img src="${lista[iAnterior]}" class="img-${categoriaActiva}">`
    op2.innerHTML = `<img src="${lista[iCentro]}"   class="img-${categoriaActiva}">`
    op3.innerHTML = `<img src="${lista[iSiguiente]}" class="img-${categoriaActiva}">`*/

    op1.innerHTML = contenidoCuadro(lista[iAnterior])
    op2.innerHTML = contenidoCuadro(lista[iCentro])
    op3.innerHTML = contenidoCuadro(lista[iSiguiente])

    /*const rutaParaElPersonaje = lista[iCentro].replace("imagenes/acce/", "imagenes/acce-personaje/");

    aplicarPrenda()*/

    let rutaParaElPersonaje = lista[iCentro];

    // 3. SI la categoría es "acce", hacemos el truco del reemplazo para usar la imagen grande
   /* if (categoriaActiva === "acce") {
        rutaParaElPersonaje = lista[iCentro].replace("imagenes/acce/", "imagenes/acce-personaje/");
    }

    // 4. Le pasamos la ruta correcta a tu función para que ella la pinte arriba
    aplicarPrenda(rutaParaElPersonaje);*/

    if (rutaParaElPersonaje === null) {
        // si es null, esconder la capa directamente
        const capa = capas[categoriaActiva]
        if (capa) {
            capa.style.display = "none"
            capa.src = ""
        }
        return  // salir de la función, no hay nada más que hacer
    }

    // si no es null, aplicar el replace si es acce
    if (categoriaActiva === "acce") {
        rutaParaElPersonaje = lista[iCentro].replace("imagenes/acce/", "imagenes/acce-personaje/")
    }

    aplicarPrenda(rutaParaElPersonaje)
}

// 7. EVENTOS
btnDer.addEventListener("click", function() {
    indiceActual = (indiceActual + 1) % categorias[categoriaActiva].length
    mostrarOpciones()
})

btnIzq.addEventListener("click", function() {
    const total = categorias[categoriaActiva].length
    indiceActual = (indiceActual - 1 + total) % total
    mostrarOpciones()
})

btnRopa.addEventListener("click", function() {
    categoriaActiva = "ropa"
    indiceActual = 0
    mostrarOpciones()
})

btnPelo.addEventListener("click", function() {
    categoriaActiva = "pelo"
    indiceActual = 0
    mostrarOpciones()
})

btnAcce.addEventListener("click", function() {
    categoriaActiva = "acce"
    indiceActual = 0
    mostrarOpciones()
})

btnAccePelo.addEventListener("click", function() {
    categoriaActiva = "accePelo"
    indiceActual = 0
    mostrarOpciones()
})

btnReiniciar.addEventListener("click", function() {
    capaRopa.style.display     = "none"
    capaPelo.style.display     = "none"
    capaAcce.style.display     = "none"
    capaAccePelo.style.display = "none"
    indiceActual = 0
    categoriaActiva = "ropa"
    mostrarOpciones()
})

// 8. ARRANCAR
mostrarOpciones()

///////////////////////////////////
// ---------------------------------------
// 9. MODAL DE PERSONALIZAR (PAINT)
// ---------------------------------------

// ---- ABRIR / CERRAR MODAL ----
const btnPintar   = document.querySelector(".pintar")
const modalPintar = document.getElementById("modal-pintar")
const cerrarModal = document.getElementById("cerrar-modal")

btnPintar.addEventListener("click", function() {
    modalPintar.classList.remove("oculto")
})

cerrarModal.addEventListener("click", function() {
    modalPintar.classList.add("oculto")
})

// ---- CANVAS DE DIBUJO ----
const canvas = document.getElementById("canvas-pintar")
const ctx = canvas.getContext("2d")
let pintando = false
let herramienta = "pincel" // "pincel" o "balde"

const colorPincel   = document.getElementById("color-pincel")
const grosorPincel  = document.getElementById("grosor-pincel")
const btnModoPincel = document.getElementById("modo-pincel")
const btnModoBalde  = document.getElementById("modo-balde")

function obtenerPosicion(e) {
    const rect = canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

// ---- CAMBIO DE HERRAMIENTA ----
btnModoPincel.addEventListener("click", function() {
    herramienta = "pincel"
    btnModoPincel.classList.add("modo-activo")
    btnModoBalde.classList.remove("modo-activo")
})

btnModoBalde.addEventListener("click", function() {
    herramienta = "balde"
    btnModoBalde.classList.add("modo-activo")
    btnModoPincel.classList.remove("modo-activo")
})

// ---- ÚNICO LISTENER DE MOUSEDOWN ----
canvas.addEventListener("mousedown", function(e) {
    if (herramienta === "balde") {
        const pos = obtenerPosicion(e)
        rellenarBalde(Math.floor(pos.x), Math.floor(pos.y), colorPincel.value)
        return
    }
    pintando = true
    dibujar(e)
})

canvas.addEventListener("mouseup", function() {
    pintando = false
    ctx.beginPath()
})

canvas.addEventListener("mouseout", function() {
    pintando = false
    ctx.beginPath()
})

canvas.addEventListener("mousemove", dibujar)

function dibujar(e) {
    if (!pintando || herramienta !== "pincel") return
    const pos = obtenerPosicion(e)
    ctx.lineWidth = grosorPincel.value
    ctx.lineCap = "round"
    ctx.strokeStyle = colorPincel.value
    ctx.lineTo(pos.x, pos.y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(pos.x, pos.y)
}

// ---- BORRAR ----
document.getElementById("borrar-canvas").addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
})

// ---- GUARDAR (combinado con el personaje) ----
document.getElementById("guardar-dibujo").addEventListener("click", async function() {
    const personajeImg = document.querySelector(".guia-personaje")

    if (!personajeImg.complete || personajeImg.naturalWidth === 0) {
        alert("La imagen del personaje aún no ha cargado. Intenta de nuevo en un momento.")
        return
    }

    // ---- Asegurar que la fuente Ephesis esté lista antes de dibujar texto ----
    await document.fonts.load("28px Ephesis")
    await document.fonts.ready

    // Le damos más espacio arriba para el título, y margen alrededor
    const margen = 20
    const espacioTitulo = 50   // espacio extra solo arriba, para bajar el texto
    const canvasFinal = document.createElement("canvas")
    canvasFinal.width = canvas.width + margen * 2
    canvasFinal.height = canvas.height + margen * 2 + espacioTitulo
    const ctxFinal = canvasFinal.getContext("2d")

    // 1. Fondo blanco de toda la exportación
    ctxFinal.fillStyle = "#ffffff"
    ctxFinal.fillRect(0, 0, canvasFinal.width, canvasFinal.height)

    // ---- Calcular el mismo encuadre "contain" para el personaje ----
    const anchoImg = personajeImg.naturalWidth
    const altoImg  = personajeImg.naturalHeight
    const escala = Math.min(canvas.width / anchoImg, canvas.height / altoImg)
    const anchoFinal = anchoImg * escala
    const altoFinal  = altoImg * escala
    const offsetX = margen + (canvas.width - anchoFinal) / 2
    const offsetY = margen + espacioTitulo + (canvas.height - altoFinal) / 2

    // 2. Dibujar el personaje alineado igual que en pantalla
    ctxFinal.drawImage(personajeImg, offsetX, offsetY, anchoFinal, altoFinal)

    // 3. Dibujar encima lo que pintó la usuaria
    ctxFinal.drawImage(canvas, margen, margen + espacioTitulo)

    // 4. Borde rosa alrededor de todo
    ctxFinal.strokeStyle = "#d5a0c1"
    ctxFinal.lineWidth = 8
    ctxFinal.strokeRect(4, 4, canvasFinal.width - 8, canvasFinal.height - 8)

    // 5. Título con la tipografía Ephesis, más abajo dentro de su espacio
    ctxFinal.fillStyle = "#f382c6"
    ctxFinal.font = "32px Ephesis"
    ctxFinal.textAlign = "center"
    ctxFinal.fillText("Mi diseño personalizado", canvasFinal.width / 2, margen + 38)

    // 6. Descargar el resultado combinado
    const link = document.createElement("a")
    link.download = "mi-diseno.png"
    link.href = canvasFinal.toDataURL("image/png")
    link.click()
})

// ---- FLOOD FILL (BALDE) ----
function hexANumeros(hex) {
    const r = parseInt(hex.substr(1, 2), 16)
    const g = parseInt(hex.substr(3, 2), 16)
    const b = parseInt(hex.substr(5, 2), 16)
    return [r, g, b, 255]
}

function coincideColor(data, pos, colorObjetivo) {
    return data[pos]     === colorObjetivo[0] &&
           data[pos + 1] === colorObjetivo[1] &&
           data[pos + 2] === colorObjetivo[2] &&
           data[pos + 3] === colorObjetivo[3]
}

function rellenarBalde(xInicio, yInicio, colorHex) {
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imgData.data
    const ancho = canvas.width
    const alto = canvas.height

    const posInicio = (yInicio * ancho + xInicio) * 4
    const colorObjetivo = [data[posInicio], data[posInicio + 1], data[posInicio + 2], data[posInicio + 3]]
    const colorNuevo = hexANumeros(colorHex)

    // si ya es el mismo color, no hacer nada (evita loop infinito)
    if (colorObjetivo[0] === colorNuevo[0] &&
        colorObjetivo[1] === colorNuevo[1] &&
        colorObjetivo[2] === colorNuevo[2] &&
        colorObjetivo[3] === colorNuevo[3]) {
        return
    }

    const pila = [[xInicio, yInicio]]

    while (pila.length > 0) {
        const [x, y] = pila.pop()
        if (x < 0 || x >= ancho || y < 0 || y >= alto) continue

        const pos = (y * ancho + x) * 4
        if (!coincideColor(data, pos, colorObjetivo)) continue

        data[pos]     = colorNuevo[0]
        data[pos + 1] = colorNuevo[1]
        data[pos + 2] = colorNuevo[2]
        data[pos + 3] = colorNuevo[3]

        pila.push([x + 1, y])
        pila.push([x - 1, y])
        pila.push([x, y + 1])
        pila.push([x, y - 1])
    }

    ctx.putImageData(imgData, 0, 0)
}

// ---------------------------------------
// 10. BOTÓN DE TOMAR FOTO (captura del gameboy completo)
// ---------------------------------------
const btnFoto = document.querySelector(".foto")

btnFoto.addEventListener("click", function() {
    const gameboyElemento = document.querySelector(".gameboy")

    html2canvas(gameboyElemento, {
        backgroundColor: null,  // respeta transparencias, no agrega fondo blanco
        useCORS: true           // ayuda a evitar problemas con imágenes
    }).then(function(canvasFoto) {
        const link = document.createElement("a")
        link.download = "mi-personaje.png"
        link.href = canvasFoto.toDataURL("image/png")
        link.click()
    }).catch(function(error) {
        console.error("Error al tomar la foto:", error)
        alert("Hubo un problema al generar la foto. Revisa la consola para más detalles.")
    })
})