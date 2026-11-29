# Pre-Entrega 9: Asincronismo y Promesas

## Descripción

Simulador de productos desarrollado con HTML, CSS y JavaScript. Integra la manipulación dinámica del DOM, la persistencia de datos mediante `localStorage` y el manejo de operaciones asincrónicas utilizando Promesas y `async/await`.

La aplicación permite agregar, editar, eliminar y buscar productos, conservando los cambios realizados incluso después de actualizar la página. También simula la carga asincrónica del inventario y contempla el manejo de errores.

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
- Mostrar un recordatorio mediante `setTimeout()`.
- Simular la carga asincrónica de productos mediante Promesas.
- Gestionar resultados exitosos y errores con `resolve()` y `reject()`.
- Utilizar `async/await` para esperar la resolución de las Promesas.
- Implementar `try/catch/finally` para el manejo de errores y la finalización del proceso de carga.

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
- Asincronismo en JavaScript.
- `setTimeout()`.
- Promesas (`Promise`).
- `resolve()` y `reject()`.
- `async/await`.
- Manejo de errores con `try/catch/finally`.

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

## Prueba de asincronismo y manejo de errores

1. Ingresar al simulador y comprobar que aparece el mensaje de carga de productos.
2. Esperar la finalización de la carga asincrónica.
3. Comprobar que aparece el recordatorio después de unos segundos.
4. Verificar el funcionamiento del inventario.
5. Comprobar el manejo de errores mediante el rechazo controlado de una Promesa.

## Autor

Proyecto realizado como parte del curso de JavaScript de Coderhouse.

**Comisión:** 92470

**Entrega:** Pre-Entrega 9 - Asincronismo y Promesas