# Proyecto Final: Simulador de productos y carrito de compras

## Descripción

Aplicación web desarrollada con HTML, CSS y JavaScript que simula la gestión de un inventario de productos y un proceso de compra.

El proyecto permite administrar productos, consultar su disponibilidad, agregarlos a un carrito de compras, modificar cantidades, calcular totales y confirmar ventas.

Los productos iniciales se obtienen desde un archivo JSON local mediante `fetch()`. La información del inventario, el carrito y el historial de ventas se conserva utilizando `localStorage`.

La interfaz utiliza Toastify para mostrar notificaciones de éxito y error.

## Funcionalidades

### Inventario de productos
- Cargar productos desde un archivo JSON.
- Mostrar productos con sus imágenes, precios, categorías y existencias.
- Agregar nuevos productos.
- Validar los datos ingresados.
- Evitar productos duplicados.
- Editar productos existentes.
- Cancelar una edición.
- Eliminar productos.
- Buscar productos por nombre.
- Mostrar la disponibilidad de cada producto.
- Guardar y recuperar el inventario mediante `localStorage`.

### Carrito de compras
- Agregar productos al carrito.
- Evitar superar las existencias disponibles.
- Aumentar y disminuir las cantidades.
- Calcular el subtotal de cada producto.
- Calcular el total de la compra.
- Eliminar productos del carrito.
- Vaciar el carrito.
- Conservar el carrito después de actualizar la página.
- Confirmar una compra y actualizar las existencias del inventario.

### Historial de ventas
- Registrar las compras confirmadas.
- Mostrar los productos vendidos y sus cantidades.
- Mostrar los totales de las ventas.
- Conservar el historial mediante `localStorage`.

### Otras funcionalidades
- Mostrar notificaciones mediante Toastify.
- Informar sobre el proceso de carga de productos.
- Gestionar errores durante las peticiones asincrónicas.
- Mostrar un recordatorio mediante `setTimeout()`.

## Conceptos aplicados

- HTML5 y etiquetas semánticas.
- CSS3 y diseño responsive.
- Manipulación dinámica del DOM.
- Eventos y delegación de eventos.
- Clases y objetos.
- Arrays y métodos de orden superior.
- `forEach()`, `map()`, `filter()`, `find()`, `findIndex()` y `reduce()`.
- `localStorage`.
- `JSON.parse()` y `JSON.stringify()`.
- Operador ternario.
- Operadores lógicos.
- Destructuring.
- Operador nullish coalescing (`??`).
- Funciones asincrónicas.
- Promesas.
- `fetch()`.
- `async/await`.
- Manejo de errores mediante `try/catch/finally`.
- Librerías externas mediante CDN.
- Notificaciones con Toastify.

## Tecnologías y librerías utilizadas

- HTML5.
- CSS3.
- JavaScript.
- Toastify JS.

## Estructura del proyecto

```text
Proyecto/
├── index.html
├── README.md
├── assets/
│   └── img/
│       ├── Monitor.jpeg
│       ├── Mouse.jpeg
│       ├── Portátil.jpeg
│       └── Teclado.jpeg
├── css/
│   └── style.css
├── data/
│   └── data.json
└── js/
    ├── productos.js
    ├── carrito.js
    └── main.js
```

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` mediante un servidor local, por ejemplo, Live Server.
4. Utilizar las opciones de inventario, carrito de compras e historial de ventas.

Se recomienda utilizar un servidor local para permitir la carga correcta del archivo JSON mediante `fetch()`.

## Persistencia de datos

La aplicación utiliza `localStorage` para conservar:

- Los productos del inventario.
- Los productos y cantidades del carrito.
- El historial de ventas.

Los datos permanecen almacenados en el navegador después de actualizar la página.

## Autor

Proyecto realizado como parte del curso de JavaScript de Coderhouse.

**Comisión:** 92470

**Entrega:** Proyecto Final de JavaScript

