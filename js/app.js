const productos = [
    { id: 1, nombre: "Amatista (Cristal)", precio: 1500, img: "./img/amatista.png" },
    { id: 2, nombre: "Incienso de Sándalo", precio: 500, img: "./img/sandalo.png" },
    { id: 3, nombre: "Vela de Soja", precio: 1200, img: "./img/velasoja.png" },
    { id: 4, nombre: "Palo Santo (Pack)", precio: 800, img: "./img/palosanto.png" }
];

// carrito del storage o iniciamos vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

//  Referencias al DOM
const contenedorProductos = document.getElementById('contenedor-productos');
const listaCarrito = document.getElementById('lista-carrito');
const precioTotalElement = document.getElementById('precio-total');
const btnVaciar = document.getElementById('btn-vaciar');

// Funciones
function renderizarProductos() {
    contenedorProductos.innerHTML = ""; 

    productos.forEach((producto) => {
        const div = document.createElement('div');
        div.classList.add('col-md-6', 'mb-4'); 

        div.innerHTML = `
            <div class="card h-100">
                <img src="${producto.img}" class="card-img-top" alt="${producto.nombre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${producto.nombre}</h5>
                    <p class="card-text">Precio: $${producto.precio}</p>
                    <button id="agregar-${producto.id}" class="btn btn-primary mt-auto">Agregar al Carrito</button>
                </div>
            </div>
        `;

        contenedorProductos.appendChild(div);

        const boton = document.getElementById(`agregar-${producto.id}`);
        boton.addEventListener('click', () => {
            agregarAlCarrito(producto.id);
        });
    });
}

function agregarAlCarrito(id) {
    const item = productos.find((prod) => prod.id === id);
    if (item) {
        carrito.push(item);
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    listaCarrito.innerHTML = "";

    carrito.forEach((prod, index) => {
        const li = document.createElement('li');
        li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        
        // Botón rojo para borrar un item específico
        li.innerHTML = `
            ${prod.nombre} - $${prod.precio}
            <button onclick="eliminarDelCarrito(${index})" class="btn btn-sm btn-danger">X</button>
        `;
        
        listaCarrito.appendChild(li);
    });

    const total = carrito.reduce((acc, prod) => acc + prod.precio, 0);
    precioTotalElement.textContent = total;

    // Guardar en LocalStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Función para eliminar item individual 
window.eliminarDelCarrito = function(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// Eventos Globales
btnVaciar.addEventListener('click', () => {
    carrito = [];
    actualizarCarrito();
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos();
    actualizarCarrito();
});