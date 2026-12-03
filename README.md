# Pre-Entrega 10: APIs, Peticiones y Librerías

## Descripción

Simulador de productos desarrollado con HTML, CSS y JavaScript. Integra la manipulación dinámica del DOM, la persistencia de datos mediante `localStorage` y la carga asincrónica de información utilizando `fetch()` y `async/await`.

La aplicación permite agregar, editar, eliminar y buscar productos, conservando los cambios realizados incluso después de actualizar la página. Los productos iniciales se obtienen desde un archivo JSON local y se utiliza la librería Toastify para mostrar notificaciones de éxito y error.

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
- Obtener los productos desde un archivo JSON utilizando `fetch()`.
- Cargar los productos automáticamente al ingresar al simulador.
- Gestionar la carga asincrónica mediante `async/await`.
- Implementar `try/catch/finally` para el manejo de errores y la finalización del proceso de carga.
- Mostrar notificaciones mediante la librería Toastify.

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
- Persistencia de datos.
- Delegación de eventos.
- Asincronismo en JavaScript.
- `setTimeout()`.
- Promesas.
- `fetch()`.
- Respuestas HTTP y propiedad `response.ok`.
- Conversión de respuestas mediante `response.json()`.
- `async/await`.
- Manejo de errores con `try/catch/finally`.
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
├── data/
│   └── data.json
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── mainW.js (copia local de respaldo, no incluida en Git)
└── README.md
```

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` mediante un servidor local, por ejemplo, Live Server.
4. Utilizar el formulario para agregar o editar productos y las opciones disponibles para buscar o eliminar elementos.

Los cambios del inventario se almacenan en el navegador mediante `localStorage`.

## Prueba de persistencia

1. Agregar un producto o editar uno existente.
2. Verificar que los cambios se reflejen en el inventario.
3. Recargar la página con F5.
4. Comprobar que los datos modificados se mantienen.

## Prueba de carga asincrónica y manejo de errores

1. Ingresar al simulador y comprobar que aparece el mensaje de carga de productos.
2. Verificar que los productos se cargan desde `data/data.json` cuando no existe un inventario guardado en `localStorage`.
3. Comprobar que aparece la notificación de carga exitosa.
4. Verificar el manejo de errores renombrando temporalmente `data.json` dentro de la carpeta `data` cuando no existen productos guardados en `localStorage`.
5. Comprobar que se muestra la notificación de error.
6. Restaurar el nombre original del archivo `data.json`.

## Autor

Proyecto realizado como parte del curso de JavaScript de Coderhouse.

**Comisión:** 92470

**Entrega:** Pre-Entrega 10 - APIs, Peticiones y Librerías
