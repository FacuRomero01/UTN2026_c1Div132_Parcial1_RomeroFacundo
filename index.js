//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carrito = localStorage.getItem("carrito"); // Uso localStorage.getItem para buscar dentro de la memoria del navegador la key "carrito"
    return JSON.parse(carrito) || []; // Uso JSON.parse para convertir el texto plano a un objeto JS para poder trabajar con él
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito)
{
    console.log("Carrito:", carrito) // Imprimo por consola el carrito
    localStorage.setItem("carrito", JSON.stringify(carrito)); // Uso localStorage.setItem para guardarlo en la memoria y JSON.stringify para pasarlo de objeto a texto
}

// Función que agrega nombre y precio del producto seleccionado al carrito, alerta al usuario del hecho y guarda el carrito en la memoria del navegador
function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let card = elementoClickeado.parentElement; // Con .parentElement busco la clase padre la cual usaré para sacar la info del producto

    let nombreExtraido = card.querySelector(".nombre-producto").innerText;
    let precioTexto = card.querySelector(".precio-producto").innerText;
    let precioExtraido = parseFloat(precioTexto.replace("$",""));

    let carrito = obtenerCarrito(); // Obtengo el carrito

    const productoSeleccionado = carrito.find(producto => producto.nombre === nombreExtraido); // Uso .find() para ver sin el producto ya se encuentra en el carrito

    // Si lo está, le agrega 1 a la cantidad
    if(productoSeleccionado) { 
        productoSeleccionado.cantidad++;  
    
    // Si no, lo agrega al carrito con .push
    } else { 
        carrito.push({
            nombre: nombreExtraido,
            precio: precioExtraido,
            cantidad: 1
        })
    };

    alert(`¡Se a ingresado ${nombreExtraido} al carrito con exito!`); // Se alerta al usuario con .alert 

    guardarCarrito(carrito); // Llamo a la función para que guarde el nuevo carrito
}

/* Función que resta el producto del carrito teniendo en cuenta si:
    - No hay nada en el carrito
    - Si la cantidad del producto llega a 0
    - Solamente se resta 1 cantidad
Después, guarda el carrito en la memoria del navegador
*/
function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let card = elementoClickeado.parentElement; // Con .parentElement busco la clase padre la cual usaré para sacar la info del producto

    let nombreExtraido = card.querySelector(".nombre-producto").innerText;
    let precioTexto = card.querySelector(".precio-producto").innerText;
    let precioExtraido = parseFloat(precioTexto.replace("$",""));

    let carrito = obtenerCarrito(); // Obtengo el carrito

    // Si no hay nada en el carrito alerta al usuario.
    if (carrito.length === 0) { 
        alert("No hay ningun producto en el carrito");
        return;
    }
        
    let indexProducto = carrito.findIndex(producto => producto.nombre === nombreExtraido); // Busco el indice del producto en el carrito con .findIndex

    // Si se encontró el producto, se le resta 1 a la cantidad y se alerta al usuario
    if (indexProducto !== -1) { 
        carrito[indexProducto].cantidad --;
        alert(`Se elimino un ${nombreExtraido} del carrito`)

        // Si la cantidad del producto llega 0 lo remueve del carrito con .splice
        if (carrito[indexProducto].cantidad === 0) {
            carrito.splice(indexProducto, 1);
        }

        guardarCarrito(carrito); // Guardo el carrito
    
    // Si ya es 0 la cantidad alerta al usuario
    } else {
        alert(`No hay mas ${nombreExtraido} en el carrito`)
    }
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
