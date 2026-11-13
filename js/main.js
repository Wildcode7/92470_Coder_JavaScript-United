// Clase que representa un producto del inventario.
class Producto {
    constructor(id, nombre, precio, categoria, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    vender(cantidad) {
        if (cantidad <= 0) {
            return false;
        }

        if (cantidad % 1 !== 0) {
            return false;
        }

        if (cantidad > this.stock) {
            return false;
        }

        this.stock -= cantidad;
        return true;
    }
}

// Inventario inicial.
const productos = [
    new Producto(1, "Laptop", 2500000, "Computadores", 7),
    new Producto(2, "Teclado", 120000, "Perifericos", 10),
    new Producto(3, "Mouse", 65000, "Perifericos", 15),
    new Producto(4, "Monitor", 850000, "Pantallas", 5),
    new Producto(5, "Auriculares", 180000, "Audio", 8)
];

function obtenerNuevoId() {
    let idMayor = 0;

    for (const producto of productos) {
        if (producto.id > idMayor) {
            idMayor = producto.id;
        }
    }

    return idMayor + 1;
}

// Selección de elementos del DOM.
const formulario = document.querySelector("#formulario-producto");
const inputNombre = document.querySelector("#nombre");
const inputPrecio = document.querySelector("#precio");
const mensaje = document.querySelector("#mensaje");
const contenedorProductos = document.querySelector("#contenedor-productos");
const inputBuscar = document.querySelector("#buscar");

// Renderiza los productos en el DOM.
function renderizarProductos(listaProductos = productos) {
    contenedorProductos.innerHTML = "";

    listaProductos.forEach(producto => {
        contenedorProductos.innerHTML += `
            <div class="producto">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio.toLocaleString("es-CO")}</p>
                <p>Categoría: ${producto.categoria}</p>
                <p>Stock: ${producto.stock}</p>
                <button
        class="btn-eliminar"
        data-id="${producto.id}"
        type="button"
        >
    Eliminar
</button>
            </div>
        `;
    });
}

// Mostrar los productos al cargar la página.
renderizarProductos();

// Escuchar el envío del formulario.
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);

    if (nombre === "" || !Number.isFinite(precio) || precio <= 0) {
        mensaje.textContent = "Ingresa un nombre y un precio válido.";
        return;
    }

    const nuevoProducto = new Producto(
        obtenerNuevoId(),
        nombre,
        precio,
        "General",
        0
    );

    productos.push(nuevoProducto);

    renderizarProductos();

    mensaje.textContent = `Producto ${nombre} agregado correctamente.`;

    formulario.reset();

});

contenedorProductos.addEventListener("click", (event) => {

    if (event.target.classList.contains("btn-eliminar")) {

        const id = Number(event.target.dataset.id);

        const indice = productos.findIndex(producto => producto.id === id);

        if (indice !== -1) {
            const eliminado = productos.splice(indice, 1)[0];

            renderizarProductos();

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
