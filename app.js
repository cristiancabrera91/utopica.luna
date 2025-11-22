    //  consiga variables, constantes, arrays
const productos = [
    { id: 1, nombre: "Amatista (Cristal)", precio: 1500 },
    { id: 2, nombre: "Incienso de Sándalo", precio: 500 },
    { id: 3, nombre: "Vela de Soja", precio: 1200 },
    { id: 4, nombre: "Palo Santo (Pack)", precio: 800 }
];

let carrito = [];
let totalCompra = 0;

    // consigna funciones
function mostrarMenu() {
    let menu = "Bienvenido a 'Utópica Luna'\nSelecciona un producto por su número:\n";
    for (const producto of productos) {
        menu += `${producto.id}. ${producto.nombre} - $${producto.precio}\n`;
    }
    menu += "0. Finalizar compra y Salir";
    return menu;
}

function buscarProducto(id) {
    return productos.find(item => item.id === id); 
}

    // consigna condicionales, iteraccion
function finalizarSimulador() {
    if (carrito.length === 0) {
        alert("No has comprado nada. ¡Esperamos verte pronto!");
        console.warn("El usuario salió sin comprar.");
    } else {
        let mensajeFinal = "Resumen de tu compra:\n\n";
        carrito.forEach(prod => {
            mensajeFinal += `- ${prod.nombre} ($${prod.precio})\n`;
        });
        mensajeFinal += `\nTotal a pagar: $${totalCompra}`;

        // consigna alert, consola
        alert(mensajeFinal);
        console.log("--- COMPRA FINALIZADA ---");
        console.log(carrito);
        console.log("Total: $" + totalCompra);
    }
}
       // consigna llamada a funciones, ciclos iteracion
function comprar() {
    let seguirComprando = true;

    while (seguirComprando) {
        let menuTexto = mostrarMenu();
        let opcion = parseInt(prompt(menuTexto));

        if (opcion === 0) {
            seguirComprando = false;
        } else if (opcion > 0 && opcion <= 4) {
            let productoSeleccionado = buscarProducto(opcion);
            
            if (productoSeleccionado) {
                carrito.push(productoSeleccionado);
                totalCompra += productoSeleccionado.precio;
                alert(`Agregaste: ${productoSeleccionado.nombre} al carrito.`);
                console.log(`Producto agregado: ${productoSeleccionado.nombre}`);
            }
        } else {
            alert("Opción no válida. Por favor intenta de nuevo.");
        }
        
        if(seguirComprando) {
            let verTotal = confirm("¿Deseas finalizar la compra ahora?");
            if(verTotal){
                seguirComprando = false;
            }
        }
    }

    finalizarSimulador();
}

alert("✨ Hola, bienvenido a tu espacio holístico ✨");
comprar(); 