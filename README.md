# Pre-Entrega 8: Sincronización de estado entre DOM y Storage

## Descripción

Simulador de productos desarrollado con HTML, CSS y JavaScript, cuyo objetivo es implementar la persistencia de datos mediante `localStorage` y mantener sincronizados el array de productos y la interfaz del usuario.

La aplicación permite agregar, editar, eliminar y buscar productos, conservando los cambios realizados incluso después de actualizar la página.

## Funcionalidades

- Agregar productos al inventario.
- Validar los datos ingresados.
- Evitar productos duplicados.
- Editar productos existentes (nombre, precio y stock).
- Cancelar una edición en curso.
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
- Delegación de eventos.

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
4. Utilizar el formulario para agregar o editar productos y las opciones disponibles para buscar o eliminar elementos.

Los cambios del inventario se almacenan en el navegador mediante `localStorage`.

## Prueba de persistencia

1. Agregar un producto o editar uno existente.
2. Verificar que los cambios se reflejen en el inventario.
3. Recargar la página con F5.
4. Comprobar que los datos modificados se mantienen.

## Autor

Proyecto realizado como parte del curso de JavaScript de Coderhouse.

**Comisión:** 92470

**Entrega:** Pre-Entrega 8 - Sincronización de estado entre DOM y Storage
