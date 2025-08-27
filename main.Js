let carrito = [];
let listaDeseos = [];

// Navegación entre secciones
function mostrarSeccion(seccion) {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('catalogo').style.display = 'none';
    document.getElementById('promociones').style.display = 'none';
    if (document.getElementById(seccion)) {
        document.getElementById(seccion).style.display = 'block';
    }
}
// Mostrar catálogo por defecto al cargar
window.onload = function() {
    mostrarSeccion('catalogo');
};

// Carrito
function agregarAlCarrito(nombre, precio) {
    const producto = carrito.find(item => item.nombre === nombre);
    if (producto) {
        producto.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    actualizarCarrito();
}

function quitarDelCarrito(nombre) {
    const producto = carrito.find(item => item.nombre === nombre);
    if (producto) {
        producto.cantidad--;
        if (producto.cantidad <= 0) {
            carrito = carrito.filter(item => item.nombre !== nombre);
        }
    }
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    if (!lista) return;
    lista.innerHTML = '';
    let total = 0;
    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        const li = document.createElement('li');
        li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
        const btnQuitar = document.createElement('button');
        btnQuitar.textContent = 'Quitar';
        btnQuitar.onclick = () => quitarDelCarrito(item.nombre);
        li.appendChild(btnQuitar);
        lista.appendChild(li);
    });
    const totalElem = document.getElementById('total');
    if (totalElem) totalElem.textContent = `Total: $${total}`;
}

function confirmarCompra() {
    // Validar datos del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const direccion = document.getElementById('direccion').value.trim();

    if (!nombre || !correo || !direccion) {
        alert('Por favor, ingresa todos los datos antes de confirmar la compra.');
        return;
    }

    if (carrito.length === 0) {
        alert('El carrito está vacío.');
        return;
    }
    alert('¡Compra confirmada! Gracias por tu pedido.');
    carrito = [];
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}

// Formulario de entrega
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-entrega');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const direccion = document.getElementById('direccion').value.trim();

            if (!nombre || !correo || !direccion) {
                alert('Por favor, ingresa todos los datos antes de continuar.');
                return;
            }

            alert(`Datos guardados:\nNombre: ${nombre}\nCorreo: ${correo}\nDirección: ${direccion}`);
        });
    }
});

// Lista de deseos
function agregarListaDeseos(nombre, precio) {
    const producto = listaDeseos.find(item => item.nombre === nombre);
    if (!producto) {
        listaDeseos.push({ nombre, precio });
    }
    actualizarListaDeseos();
}

function quitarDeListaDeseos(nombre) {
    listaDeseos = listaDeseos.filter(item => item.nombre !== nombre);
    actualizarListaDeseos();
}

function vaciarListaDeseos() {
    listaDeseos = [];
    actualizarListaDeseos();
}

function actualizarListaDeseos() {
    const lista = document.getElementById('deseos-lista');
    if (!lista) return;
    lista.innerHTML = '';
    listaDeseos.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - $${item.precio}`;
        const btnQuitar = document.createElement('button');
        btnQuitar.textContent = 'Quitar';
        btnQuitar.onclick = () => quitarDeListaDeseos(item.nombre);
        li.appendChild(btnQuitar);
        lista.appendChild(li);
    });
}
