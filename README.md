# Pre-Entrega 7 - Simulador de productos

## Descripción

Aplicación web desarrollada con HTML, CSS y JavaScript que permite gestionar dinámicamente un inventario de productos mediante la manipulación del DOM y el uso de eventos.

Este proyecto corresponde a la Pre-Entrega 7 del curso de JavaScript de Coderhouse, Comisión 92470.

## Objetivo

Migrar el simulador de productos desarrollado en entregas anteriores a una interfaz gráfica interactiva, utilizando JavaScript para manipular elementos del DOM y responder a las acciones del usuario sin necesidad de recargar la página.

## Funcionalidades

- **Visualizar productos:** muestra dinámicamente los productos del inventario mediante tarjetas.
- **Agregar productos:** permite ingresar el nombre, el precio y la cantidad inicial mediante un formulario.
- **Buscar productos:** filtra los productos mientras el usuario escribe, permitiendo búsquedas parciales.
- **Eliminar productos:** permite eliminar individualmente los productos del inventario.
- **Validar datos:** verifica que el nombre no esté vacío, que el precio sea válido y que la cantidad sea un número entero mayor que cero.
- **Evitar productos duplicados:** comprueba si el nombre del producto ya existe en el inventario antes de agregarlo.
- **Mensajes de confirmación:** muestra información visual sobre las acciones realizadas y los errores de validación.

## Tecnologías utilizadas

- HTML5: estructura de la aplicación.
- CSS3: estilos, diseño visual y adaptación a diferentes tamaños de pantalla.
- JavaScript: lógica de programación, manipulación del DOM y gestión de eventos.

## Estructura del proyecto

```text
92470_Coder_JavaScript-United/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    └── main.js
```

## Conceptos de JavaScript aplicados

- Clases y objetos.
- Arrays y manipulación de colecciones.
- Funciones.
- Ciclos `for...of`.
- `querySelector()`.
- `addEventListener()`.
- Eventos `submit`, `click` e `input`.
- `preventDefault()`.
- `innerHTML` y template literals.
- `forEach()`, `filter()` y `find()`.
- `indexOf()`.
- `push()` y `splice()`.
- `Number()` e `isNaN()`.
- `trim()`, `toLowerCase()` e `includes()`.
- Manipulación de propiedades del DOM.

## Cómo ejecutar el proyecto

1. Clonar o descargar este repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` en un navegador web.
4. Utilizar el formulario para agregar productos indicando nombre, precio y cantidad.
5. Utilizar el buscador para filtrar el inventario.
6. Utilizar el botón Eliminar para quitar productos.

## Autor

**Milton Developer**

Proyecto académico desarrollado como parte del curso de JavaScript de Coderhouse.

---

*Pre-Entrega 7 - Interfaz dinámica con DOM y eventos.*
