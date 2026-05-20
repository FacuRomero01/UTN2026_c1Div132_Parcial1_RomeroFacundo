/* Función que obtiene el carrito almacendano en el localStorage parseandolo primero. De no haber carrito crea uno.*/

function obtenerCarrito() 
{
    let carrito = localStorage.getItem("carrito"); // Uso localStorage.getItem para buscar dentro de la memoria del navegador la key "carrito"
    return JSON.parse(carrito) || []; // Uso JSON.parse para convertir el texto plano a un objeto JS para poder trabajar con él
}

/* Funcion que renderiza cada producto del carrito en formato de tabla, mostrando nombre, cantidad y precio unitario.
Después, calcula el monto total a pagar.
*/
function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito"); //Busca el elemento en el HTML con id "tabla-carrito" con .getElementById
    let carrito = obtenerCarrito(); // Obtengo el carrito
    let precioFinal = document.getElementById("valor-final"); //Busca el elemento en el HTML con id "valor-final" con .getElementById
    let montoTotal = 0;

    // Inyecto en el HTML la tabla solo con los header de cada columna para que siempre esté tal cual el carrito y no haya duplicados ni errores
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
    `;

    // Ciclo por cada producto de mi carrito con el .forEach y por cada producto creo una tabla con la info del producto.
    carrito.forEach(producto => {
        let fila = document.createElement("tr"); // creo la fila de la tabla, vacia por ahora

        // Inyecto los datos en el HTML con .innerHTML
        fila.innerHTML = `
            <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>$${producto.precio}</td>
        `;
    
        tabla.appendChild(fila); // Con el .apendChild lo uno al final de mi tabla principal

        montoTotal += producto.cantidad *producto.precio; // Calculo el monto a pagar
    });

    precioFinal.innerText = `El valor final a pagar es de: $${montoTotal}`; // Actualizo el monto a pagar en el HTML
}

// Función que borra el carrito
function limpiarCarrito() 
{
    let carrito = obtenerCarrito(); // obtengo el carrito
    
    // Si no hay nada en el carrito alerta al usuario
    if (carrito.length === 0) {
        
        alert("No hay nada en el carrito");
    
    // Si hay algo en el carrito lo alerta y con .removeItem lo elimina de la memoria
    } else {

        alert("El carrito ha sido vaciado");

        localStorage.removeItem("carrito");
    }

    cargarProductosCarrito(); // Llamo a la funcion para que vuelva a renderizar el carrito en la pagina
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});