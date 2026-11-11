# Pre-Entrega 6: Interactuando con Funciones de Orden Superior

## Descripción del proyecto

Este proyecto consiste en un simulador de inventario y ventas desarrollado con JavaScript como parte de las actividades del curso de Coderhouse.

El objetivo es administrar productos mediante un menú interactivo, aplicando conceptos de programación orientada a objetos, arrays, funciones, condicionales, ciclos, validación de datos y funciones de orden superior.

En esta entrega se trabaja con la clase `Producto`, que permite crear instancias con sus propios datos y gestionar el stock mediante un método. Además, se incorporan los métodos `find()`, `filter()` y `map()` para buscar, filtrar y transformar información del inventario.

## Objetivos

- Crear una clase utilizando `class`.
- Definir un constructor con propiedades y utilizar `this`.
- Instanciar objetos mediante `new`.
- Implementar un método que modifique el estado de un objeto.
- Trabajar con arrays de objetos.
- Aplicar funciones de orden superior: `find()`, `filter()` y `map()`.
- Integrar las funciones de orden superior con un menú interactivo.
- Validar los datos ingresados por el usuario.

## Tecnologías utilizadas

- HTML5
- JavaScript
- Git
- GitHub

## Estructura del proyecto

```text
proyecto/
├── index.html
├── js/
│   └── main.js
└── README.md
```

## Clase Producto

La clase `Producto` representa cada artículo del inventario.

### Propiedades

| Propiedad | Descripción |
|---|---|
| `id` | Identificador del producto. |
| `nombre` | Nombre del producto. |
| `precio` | Precio unitario. |
| `categoria` | Categoría del producto. |
| `stock` | Cantidad disponible en inventario. |

### Método `vender(cantidad)`

Este método permite realizar una venta cuando la cantidad solicitada es válida.

Comprueba que la cantidad sea un número entero, mayor que cero y que no supere el stock disponible. Si la validación se cumple, descuenta las unidades vendidas y devuelve `true`. En caso contrario, devuelve `false`.

## Productos iniciales

El inventario comienza con cinco instancias de la clase `Producto`:

- Laptop
- Teclado
- Mouse
- Monitor
- Auriculares

Cada producto cuenta con su identificador, nombre, precio, categoría y stock inicial.

## Funcionalidades del simulador

El menú permite realizar las siguientes operaciones:

1. **Listar productos:** muestra los productos registrados.
2. **Agregar producto al final:** incorpora un nuevo producto al final del array.
3. **Agregar producto al principio:** incorpora un nuevo producto al inicio del array.
4. **Eliminar último producto:** utiliza `pop()`.
5. **Eliminar primer producto:** utiliza `shift()`.
6. **Buscar producto:** permite localizar un producto por su nombre.
7. **Reemplazar producto:** sustituye un producto existente conservando su identificador.
8. **Vender producto:** valida la cantidad, descuenta el stock y calcula el total de la compra.
9. **Buscar producto por ID:** utiliza `find()` para localizar un producto.
10. **Filtrar productos por categoría:** utiliza `filter()` para obtener los productos de una categoría determinada.
11. **Mostrar precios con descuento:** utiliza `map()` para generar una nueva lista con los precios originales y los precios con descuento.
12. **Salir:** muestra el mensaje de despedida.

## Funciones de orden superior utilizadas

### `find()`

Permite buscar un producto por su identificador y devuelve el primer objeto que cumple la condición establecida.

### `filter()`

Permite filtrar los productos según su categoría y devuelve un nuevo array con los elementos que cumplen la condición.

### `map()`

Permite transformar los datos del inventario y generar una nueva lista que contiene el nombre del producto, su precio original y su precio con descuento, sin modificar el array original.

## Cálculo del total de la compra

Cuando la venta es válida, el simulador calcula el importe mediante la siguiente fórmula:

**Total de la compra = precio unitario × cantidad comprada**

El resultado se muestra con formato numérico para pesos colombianos. También se informa el producto vendido, las unidades compradas y el stock restante.

Por ejemplo, si se compran dos Mouse a $65.000 cada uno, el total es de $130.000.

## Validaciones

El simulador incluye validaciones para:

- Evitar nombres vacíos.
- Comprobar que el precio sea un número válido mayor que cero.
- Verificar que el stock sea un número entero igual o mayor que cero.
- Evitar ventas con cantidades no enteras, negativas, iguales a cero o superiores al stock disponible.
- Informar cuando un producto no existe o cuando los datos ingresados no son válidos.
- Evitar eliminaciones cuando el inventario está vacío.
- Validar el porcentaje de descuento ingresado.

## Ejecución del proyecto

1. Descargar o clonar el repositorio.
2. Abrir el proyecto en Visual Studio Code.
3. Abrir `index.html` en el navegador, por ejemplo mediante Live Server.
4. Interactuar con el menú y seguir las instrucciones de los cuadros de diálogo.
5. Consultar la consola del navegador para revisar los resultados de las operaciones.

El archivo HTML carga el código JavaScript mediante la etiqueta `script` con el atributo `defer`.

## Autor

**Milton Developer**

Tecnólogo en Sistemas en formación como desarrollador Full Stack.

## Propósito académico

Proyecto desarrollado con fines educativos para practicar la creación de clases e instancias, la manipulación de arrays de objetos, el uso de métodos y funciones de orden superior, la validación de datos y la integración de la programación orientada a objetos en un simulador funcional.
