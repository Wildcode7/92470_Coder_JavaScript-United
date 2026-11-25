# Pre-Entrega 8: Sincronización de estado entre DOM y Storage

## Descripción

Simulador de productos desarrollado con HTML, CSS y JavaScript, cuyo objetivo es implementar la persistencia de datos mediante `localStorage` y mantener sincronizados el array de productos y la interfaz del usuario.

La aplicación permite agregar, eliminar y buscar productos, conservando los cambios realizados incluso después de actualizar la página.

## Funcionalidades

- Agregar productos al inventario.
- Validar los datos ingresados.
- Evitar productos duplicados.
- Eliminar productos.
- Buscar productos por nombre.
- Mostrar información y disponibilidad de cada producto.
- Guardar y recuperar el inventario utilizando `localStorage`.
- Mantener los cambios al recargar la página.

## Conceptos aplicados

- Manipulación del DOM.
- Eventos de JavaScript.
- Clases y objetos.
- Arrays y sus métodos.
- `localStorage`.
- `JSON.parse()` y `JSON.stringify()`.
- Operador nullish coalescing (`??`).
- Operador ternario.
- Destructuring.
- Persistencia y sincronización de datos.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript

## Estructura del proyecto

```text
Proyecto/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir `index.html` en un navegador.
4. Utilizar el formulario para agregar productos y las opciones disponibles para buscar o eliminar elementos.

Los cambios del inventario se almacenan en el navegador mediante `localStorage`.

## Autor

Proyecto realizado como parte del curso de JavaScript de Coderhouse.

**Comisión:** 92470

**Entrega:** Pre-Entrega 8 - Sincronización de estado entre DOM y Storage
