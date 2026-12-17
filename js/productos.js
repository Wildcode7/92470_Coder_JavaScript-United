// Clase que representa un producto del inventario.
class Producto {
    constructor(id, nombre, precio, categoria, stock, imagen = "") {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
        this.imagen = imagen;
    }
}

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
                    ${producto.imagen ? `<img src="${producto.imagen}" alt="${producto.nombre}" class="imagen-producto">` : ""}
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

                    <button
                    class="btn-agregar-carrito"
                    value="${producto.id}"
                    type="button"
                    >
                    Agregar al carrito
                    </button>

                </div>

                    `);
    });

    contenedorProductos.innerHTML = tarjetas.join("");
}
