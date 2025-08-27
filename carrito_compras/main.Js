let carrito = [];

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
    carrito = carrito.filter(item => item.nombre !== nombre);
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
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
    document.getElementById('total').textContent = `Total: $${total}`;
}

function confirmarCompra() {
    if (carrito.length === 0) {
        alert('El carrito está vacío.');
        return;
    }
    alert('¡Compra confirmada! Gracias por tu pedido.');
    carrito = [];
    actualizarCarrito();
}