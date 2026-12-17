// Recuperar el carrito desde localStorage.
const carritoGuardado = JSON.parse(localStorage.getItem("carrito"));

const carrito = carritoGuardado ?? [];

// Guardar el carrito en localStorage.
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Selección de elementos del carrito en el DOM.
const contenedorCarrito = document.querySelector("#contenedor-carrito");
const totalCarrito = document.querySelector("#total-carrito");

// Agregar productos al carrito.
function agregarAlCarrito(producto, cantidad) {

    const productoExistente = carrito.find(item =>
        item.id === producto.id
    );

    const cantidadActual = productoExistente
        ? productoExistente.cantidad
        : 0;

    if (cantidadActual + cantidad > producto.stock) {
        return false;
    }

    if (productoExistente) {
        productoExistente.cantidad += cantidad;
    } else {
        const productoCarrito = {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        };

        carrito.push(productoCarrito);
    }

        guardarCarrito();

    return true;
}

// Calcular el total de la compra.
function calcularTotal() {

    return carrito.reduce((total, producto) => {
        return total + producto.precio * producto.cantidad;
    }, 0);
}

// Mostrar los productos del carrito.
function renderizarCarrito() {

    contenedorCarrito.innerHTML = "";

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;

        contenedorCarrito.innerHTML += `
            <div class="producto-carrito">

                <h3>${producto.nombre}</h3>

                <p>Precio: $${producto.precio.toLocaleString("es-CO")}</p>

                <div class="controles-cantidad">

                    <button
                        class="btn-disminuir"
                        value="${producto.id}"
                        type="button"
                    >
                        -
                    </button>

                    <span>${producto.cantidad}</span>

                    <button
                        class="btn-aumentar"
                        value="${producto.id}"
                        type="button"
                    >
                        +
                    </button>

                </div>

                <p>Subtotal: $${subtotal.toLocaleString("es-CO")}</p>

                <button
                    class="btn-eliminar-carrito"
                    value="${producto.id}"
                    type="button"
                >
                    Eliminar
                </button>

            </div>
        `;
    });

    totalCarrito.textContent =
        `Total: $${calcularTotal().toLocaleString("es-CO")}`;
}

// Eliminar todos los productos del carrito.
function vaciarCarrito() {
    carrito.length = 0;
    
    guardarCarrito();
    renderizarCarrito();
}

// Controlar las cantidades de los productos del carrito.
contenedorCarrito.addEventListener("click", (event) => {

    const boton = event.target;

    // Identificar el producto seleccionado.
    const id = Number(boton.value);

    const productoCarrito = carrito.find(producto =>
        producto.id === id
    );

    if (!productoCarrito) {
        return;
    }

    // Eliminar completamente un producto del carrito.
    if (boton.classList.contains("btn-eliminar-carrito")) {

        const indice = carrito.findIndex(producto =>
            producto.id === id
        );

        carrito.splice(indice, 1);
    }

    // Aumentar la cantidad.
    else if (boton.classList.contains("btn-aumentar")) {

        const productoInventario = productos.find(producto =>
            producto.id === id
        );

        if (productoInventario &&
            productoCarrito.cantidad < productoInventario.stock) {

            productoCarrito.cantidad++;

        } else {
            Toastify({
                text: "No hay suficiente stock disponible.",
                duration: 3000,
                style: {
                    background: "#d32f2f"
                }
            }).showToast();
        }
    }

    // Disminuir la cantidad.
    else if (boton.classList.contains("btn-disminuir")) {

        productoCarrito.cantidad--;

        if (productoCarrito.cantidad === 0) {

            const indice = carrito.findIndex(producto =>
                producto.id === id
            );

            carrito.splice(indice, 1);
        }
    }
    // Guardar los cambios del carrito.
    guardarCarrito();
    // Actualizar cantidades, subtotales y total.
    renderizarCarrito();
});
