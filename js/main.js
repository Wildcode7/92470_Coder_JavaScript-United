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
const productosIniciales = [
    new Producto(1, "Laptop", 2500000, "Computadores", 7),
    new Producto(2, "Teclado", 120000, "Perifericos", 10),
    new Producto(3, "Mouse", 65000, "Perifericos", 15),
    new Producto(4, "Monitor", 850000, "Pantallas", 5),
    new Producto(5, "Auriculares", 180000, "Audio", 8)
];

// Recuperar productos del localStorage.
const productosGuardados = JSON.parse(localStorage.getItem("productos")) ?? productosIniciales;

// Crear nuevamente los objetos Producto.
const productos = productosGuardados.map(({ id, nombre, precio, categoria, stock }) =>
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
const contenedorProductos = document.querySelector("#contenedor-productos");
const inputBuscar = document.querySelector("#buscar");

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

// Mostrar los productos al cargar la página.
renderizarProductos(productos);

// Escuchar el envío del formulario.
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);
    const cantidad = Number(inputCantidad.value);

    const productoExistente = productos.find(producto =>
        producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (nombre === "" || isNaN(precio) || precio <= 0) {
        mensaje.textContent = "Ingresa un nombre y un precio válido.";

    } else if (productoExistente) {
        mensaje.textContent = "Este producto ya existe en el inventario.";

    } else if (isNaN(cantidad) || cantidad <= 0 || cantidad % 1 !== 0) {
        mensaje.textContent = "Ingresa una cantidad entera mayor que cero.";

    } else {
        const nuevoProducto = new Producto(
            obtenerNuevoId(),
            nombre,
            precio,
            "General",
            cantidad
        );

        productos.push(nuevoProducto);

        guardarProductos();

        renderizarProductos(productos);

        mensaje.textContent = `Producto ${nombre} agregado correctamente.`;

        formulario.reset();
    }
});

contenedorProductos.addEventListener("click", (event) => {

    const id = Number(event.target.id);

    const productoAEliminar = productos.find(producto => producto.id === id);

    if (productoAEliminar) {

        const indice = productos.indexOf(productoAEliminar);

        const eliminado = productos.splice(indice, 1)[0];

        guardarProductos();

        renderizarProductos(productos);

        mensaje.textContent = `Se eliminó ${eliminado.nombre}.`;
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

