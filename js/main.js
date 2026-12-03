// Clase que representa un producto del inventario.
class Producto {
    constructor(id, nombre, precio, categoria, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }
}

// Recuperar productos del localStorage.
const productosGuardados = JSON.parse(localStorage.getItem("productos"));

// Crear nuevamente los objetos Producto.
const productos = (productosGuardados ?? []).map(({ id, nombre, precio, categoria, stock }) =>
    new Producto(id, nombre, precio, categoria, stock)
);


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
let idProductoEnEdicion = null;

async function obtenerProductos() {

    const respuesta = await fetch("./data/data.json");

    if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los productos.");
    }

    const datos = await respuesta.json();

    return datos;
}


function renderizarProductos(listaProductos) {
    const tarjetas = [];

    listaProductos.forEach(producto => {
        tarjetas.push(`
                <div class="producto">
                    <h3>${producto.nombre}</h3>
                    <p>Precio: $${producto.precio.toLocaleString("es-CO")}</p>
                    <p>Categoría: ${producto.categoria}</p>
                    <p>Stock: ${producto.stock}</p>
                    <p>Estado: ${producto.stock > 0 ? "Disponible" : "Agotado"}</p>
                    <button
                        class="btn-editar"
                        value="${producto.id}"
                        type="button"
                        >
                        Editar
                    </button>

                    <button
                        class="btn-eliminar"
                        id="${producto.id}"
                        type="button"
                        >
                        Eliminar
                    </button>
                </div>
            `);
    });

    contenedorProductos.innerHTML = tarjetas.join("");
}

async function iniciarInventario() {
    mensaje.textContent = "Cargando productos...";
    contenedorProductos.setAttribute("aria-busy", "true");

    try {
        if (productosGuardados === null) {
            const listaProductos = await obtenerProductos();

            productos.push(...listaProductos.map(({ id, nombre, precio, categoria, stock }) =>
                new Producto(id, nombre, precio, categoria, stock)
            ));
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
        mensaje.textContent = "";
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
    