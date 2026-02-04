// --- VARIABLES GLOBALES ---
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let productosDisponibles = []; // 

// --- REFERENCIAS AL DOM ---
const contenedorProductos = document.getElementById('contenedor-productos');
const listaCarrito = document.getElementById('lista-carrito');
const precioTotalElement = document.getElementById('precio-total');
const btnVaciar = document.getElementById('btn-vaciar');

// --- INICIALIZACIÓN 
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos(); 
    renderizarCarrito(); 
});

// --- CARGA ASÍNCRONA (JSON) ---
async function cargarProductos() {
    try {
        const response = await fetch('./productos.json'); 
        const data = await response.json();
        
        productosDisponibles = data;
        renderizarProductos(productosDisponibles);
    } catch (error) {
        console.error("Error al cargar productos:", error);
        contenedorProductos.innerHTML = `<p class="text-danger text-center">Hubo un error al cargar los productos. Intenta más tarde.</p>`;
    }
}

// --- RENDERIZADO DE PRODUCTOS ---
function renderizarProductos(productos) {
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

// --- LÓGICA DE CARRITO ---
function agregarAlCarrito(id) {
    const item = productosDisponibles.find((prod) => prod.id === id);
    if (item) {
        carrito.push(item);
        renderizarCarrito();
        guardarStorage();
        mostrarNotificacion(`¡${item.nombre} agregado!`);
    }
}

function renderizarCarrito() {
    listaCarrito.innerHTML = "";

    carrito.forEach((prod, index) => {
        const li = document.createElement('li');
        li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        
        li.innerHTML = `
            ${prod.nombre} - $${prod.precio}
            <button class="btn btn-sm btn-danger btn-eliminar" data-index="${index}">X</button>
        `;
        
        listaCarrito.appendChild(li);
    });

    const total = carrito.reduce((acc, prod) => acc + prod.precio, 0);
    precioTotalElement.textContent = total;

    actualizarBotonesEliminar();
}

function actualizarBotonesEliminar() {
    const botonesEliminar = document.querySelectorAll('.btn-eliminar');
    
    botonesEliminar.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-index');
            eliminarDelCarrito(index);
        });
    });
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    renderizarCarrito();
    guardarStorage();
}

function vaciarCarrito() {
    carrito = [];
    renderizarCarrito();
    guardarStorage();
}

// --- UTILIDADES ---
function guardarStorage() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function mostrarNotificacion(texto) {
    Toastify({
        text: texto,
        duration: 3000,
        gravity: "top", 
        position: "right", 
        style: {
            background: "linear-gradient(to right, #4b6e11, #329b40)",
        },
    }).showToast();
}

// --- EVENTOS GLOBALES ---
btnVaciar.addEventListener('click', () => {
    
    if(carrito.length === 0) return; 

    Swal.fire({
        title: '¿Estás seguro?',
        text: "Se borrarán todos los productos del carrito",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, vaciar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            vaciarCarrito();
            Swal.fire(
                '¡Vaciado!',
                'El carrito ha sido vaciado.',
                'success'
            )
        }
    })
});