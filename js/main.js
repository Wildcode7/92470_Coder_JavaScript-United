// Recuperar productos del localStorage.
const productosGuardados = JSON.parse(localStorage.getItem("productos"));

const productos = productosGuardados ?? [];

// Recuperar el historial de ventas del localStorage.
const ventasGuardadas = JSON.parse(localStorage.getItem("ventas"));

const ventas = ventasGuardadas ?? [];

function obtenerNuevoId() {
    let idMayor = 0;

    for (const producto of productos) {
        if (producto.id > idMayor) {
            idMayor = producto.id;
        }
    }

    return idMayor + 1;
}

// Guardar productos en localStorage.
function guardarProductos() {
    localStorage.setItem("productos", JSON.stringify(productos));
}
// Guardar el historial de ventas.
function guardarVentas() {
    localStorage.setItem("ventas", JSON.stringify(ventas));
}
// Mostrar el historial de ventas.
function renderizarVentas() {

    contenedorVentas.innerHTML = "";

    if (ventas.length === 0) {
        contenedorVentas.innerHTML = "<p>No hay ventas registradas.</p>";
        return;
    }

    ventas.forEach(venta => {
        const productosVenta = venta.productos.map(producto => `
            <li>
                ${producto.nombre} -
                ${producto.cantidad} x $${producto.precio.toLocaleString("es-CO")}
            </li>
        `).join("");

        contenedorVentas.innerHTML += `
            <article class="venta">
                <h3>Venta #${venta.id}</h3>
                <p>Fecha: ${new Date(venta.fecha).toLocaleString("es-CO")}</p>
                <ul>${productosVenta}</ul>
                <p>Total: $${venta.total.toLocaleString("es-CO")}</p>
            </article>
        `;
    });
}

// Selección de elementos del DOM.
const formulario = document.querySelector("#formulario-producto");
const inputNombre = document.querySelector("#nombre");
const inputPrecio = document.querySelector("#precio");
const inputCantidad = document.querySelector("#cantidad");
const mensaje = document.querySelector("#mensaje");
const mensajeRecordatorio = document.querySelector("#mensaje-recordatorio");
const contenedorProductos = document.querySelector("#contenedor-productos");
const inputBuscar = document.querySelector("#buscar");
const botonCancelar = document.querySelector("#cancelar-edicion");
const btnVaciarCarrito = document.querySelector("#btn-vaciar-carrito");
const btnConfirmarCompra = document.querySelector("#btn-confirmar-compra");
const contenedorVentas = document.querySelector("#contenedor-ventas");
let idProductoEnEdicion = null;

// Vaciar el carrito de compras.
btnVaciarCarrito.addEventListener("click", () => {
    vaciarCarrito();

    Toastify({
        text: "El carrito se ha vaciado.",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: "#1565c0"
        }
    }).showToast();
});

// Confirmar la compra.
btnConfirmarCompra.addEventListener("click", () => {

    if (carrito.length === 0) {
        Toastify({
            text: "El carrito está vacío.",
            duration: 3000,
            style: {
                background: "#d32f2f"
            }
        }).showToast();

        return;
    }

    // Verificar nuevamente el stock antes de vender.
    for (const productoCarrito of carrito) {

        const productoInventario = productos.find(producto =>
            producto.id === productoCarrito.id
        );

        if (!productoInventario ||
            productoInventario.stock < productoCarrito.cantidad) {

            Toastify({
                text: "Stock insuficiente para completar la compra.",
                duration: 3000,
                style: {
                    background: "#d32f2f"
                }
            }).showToast();

            return;
        }
    }

    // Crear el registro de la venta.
    const nuevaVenta = {
        id: ventas.length + 1,
        fecha: new Date().toISOString(),
        productos: carrito.map(producto => ({
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: producto.cantidad
        })),
        total: calcularTotal()
    };

    // Agregar la venta al historial.
    ventas.push(nuevaVenta);

    // Guardar el historial de ventas.
    guardarVentas();

    // Actualizar el historial en pantalla.
    renderizarVentas();

    // Descontar las unidades vendidas del inventario.
    for (const productoCarrito of carrito) {

        const productoInventario = productos.find(producto =>
            producto.id === productoCarrito.id
        );

        productoInventario.stock -= productoCarrito.cantidad;
    }

    // Guardar y actualizar el inventario.
    guardarProductos();
    renderizarProductos(productos);

    // Vaciar el carrito.
    vaciarCarrito();

    Toastify({
        text: "¡Compra realizada correctamente!",
        duration: 3000,
        style: {
            background: "#1565c0"
        }
    }).showToast();
});

async function iniciarInventario() {
    mensaje.textContent = "Cargando productos...";
    contenedorProductos.setAttribute("aria-busy", "true");

    try {
        if (productosGuardados === null) {
    const listaProductos = await obtenerProductos();

    productos.push(...listaProductos.map(({ id, nombre, precio, categoria, stock, imagen }) =>
        new Producto(id, nombre, precio, categoria, stock, imagen)
    ));

} else {
    try {
        const listaProductos = await obtenerProductos();

        productos.forEach(producto => {
            const productoJSON = listaProductos.find(item =>
                item.id === producto.id
            );

            if (productoJSON) {
                producto.imagen = productoJSON.imagen ?? "";
            }
        });

        guardarProductos();

    } catch (error) {
        // Se conservan los productos guardados si falla la consulta del JSON.
    }
}

        renderizarProductos(productos);

        mensaje.textContent = `${productos.length} productos cargados correctamente.`;

        Toastify({
            text: "Productos cargados con éxito.",
            duration: 3000,
            gravity: "top",
            position: "right",
            style: {
                background: "#1565c0"
            }
        }).showToast();

    } catch (error) {
        mensaje.textContent = "No se pudieron cargar los productos. Intenta nuevamente.";

        Toastify({
            text: "Error al cargar los productos.",
            duration: 4000,
            gravity: "top",
            position: "right",
            style: {
                background: "#d32f2f"
            }
        }).showToast();

    } finally {
        contenedorProductos.removeAttribute("aria-busy");
    }
}

// Iniciar la carga de productos al ingresar al simulador.
iniciarInventario();

setTimeout(() => {
    mensajeRecordatorio.textContent = "Recuerda verificar periódicamente las cantidades disponibles de tu inventario.";
}, 4000);

// Escuchar el envío del formulario.
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);
    const cantidad = Number(inputCantidad.value);

    const productoExistente = productos.find(producto =>
        producto.nombre.toLowerCase() === nombre.toLowerCase() &&
        producto.id !== idProductoEnEdicion
    );

    if (nombre === "" || isNaN(precio) || precio <= 0) {
        mensaje.textContent = "Ingresa un nombre y un precio válido.";

    } else if (productoExistente) {
        mensaje.textContent = "Este producto ya existe en el inventario.";

    } else if (isNaN(cantidad) || cantidad <= 0 || cantidad % 1 !== 0) {
        mensaje.textContent = "Ingresa una cantidad entera mayor que cero.";

    } else {

        if (idProductoEnEdicion !== null) {

            const productoAEditar = productos.find(producto =>
                producto.id === idProductoEnEdicion
            );

            productoAEditar.nombre = nombre;
            productoAEditar.precio = precio;
            productoAEditar.stock = cantidad;

            mensaje.textContent = `Producto ${nombre} actualizado correctamente.`;

            idProductoEnEdicion = null;

            botonCancelar.hidden = true;

            formulario.querySelector('button[type="submit"]').textContent = "Agregar producto";

        } else {

            const nuevoProducto = new Producto(
                obtenerNuevoId(),
                nombre,
                precio,
                "General",
                cantidad
            );

            productos.push(nuevoProducto);

            mensaje.textContent = `Producto ${nombre} agregado correctamente.`;
        }

        guardarProductos();

        renderizarProductos(productos);

        formulario.reset();
    }
});

botonCancelar.addEventListener("click", () => {

    formulario.reset();

    idProductoEnEdicion = null;

    formulario.querySelector('button[type="submit"]').textContent = "Agregar producto";

    botonCancelar.hidden = true;

    mensaje.textContent = "Edición cancelada.";
});

contenedorProductos.addEventListener("click", (event) => {

    if (event.target.classList.contains("btn-editar")) {

        const id = Number(event.target.value);

        const productoAEditar = productos.find(producto =>
            producto.id === id
        );

        if (productoAEditar) {
            inputNombre.value = productoAEditar.nombre;
            inputPrecio.value = productoAEditar.precio;
            inputCantidad.value = productoAEditar.stock;

            idProductoEnEdicion = id;
            botonCancelar.hidden = false;

            mensaje.textContent = `Editando ${productoAEditar.nombre}.`;

            formulario.querySelector('button[type="submit"]').textContent = "Guardar cambios";
        }

    } else if (event.target.classList.contains("btn-eliminar")) {

        const id = Number(event.target.id);

        const productoAEliminar = productos.find(producto =>
            producto.id === id
        );

        if (productoAEliminar) {

            const indice = productos.indexOf(productoAEliminar);

            const eliminado = productos.splice(indice, 1)[0];

            if (idProductoEnEdicion === id) {
                formulario.reset();
                idProductoEnEdicion = null;
                formulario.querySelector('button[type="submit"]').textContent = "Agregar producto";
                botonCancelar.hidden = true;
            }

            guardarProductos();

            renderizarProductos(productos);

            mensaje.textContent = `Se eliminó ${eliminado.nombre}.`;
        }

    } else if (event.target.classList.contains("btn-agregar-carrito")) {

        const id = Number(event.target.value);

        const productoSeleccionado = productos.find(producto =>
            producto.id === id
        );

        if (productoSeleccionado) {
            const cantidad = 1;

            const agregado = agregarAlCarrito(
                productoSeleccionado,
                cantidad
            );

            if (agregado) {
                renderizarCarrito();

                Toastify({
                    text: "Producto agregado al carrito.",
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    style: {
                        background: "#1565c0"
                    }
                }).showToast();

            } else {
                Toastify({
                    text: "Stock insuficiente para agregar este producto.",
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    style: {
                        background: "#d32f2f"
                    }
                }).showToast();
            }
        }
    }
});

// Filtrar productos mientras escribimos.
inputBuscar.addEventListener("input", () => {
    const texto = inputBuscar.value.trim().toLowerCase();

    const productosFiltrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    renderizarProductos(productosFiltrados);
});

// Mostrar el historial de ventas al iniciar.
renderizarVentas();
// Mostrar el carrito guardado al iniciar.
renderizarCarrito();
