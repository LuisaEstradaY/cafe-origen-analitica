# Cafe Origen: analitica de ventas

Proyecto de practica en JavaScript para explorar ventas de Cafe Origen y
generar un reporte de ingresos, ciudades, productos y ventas por fecha. Los
datos de ejemplo estan en `src/datos.js`.

## Ejecucion

Se requiere Node.js. Desde la raiz del proyecto:

```sh
node src/reporte.js
```

Para comparar las versiones de los indicadores y comprobar las agrupaciones:

```sh
node src/verificar.js
```

Para generar ventas aleatorias desde otro archivo:

```js
const { generarVentas } = require("./src/generador");
const ventas = generarVentas(30);
```

Cada venta generada conserva la estructura del conjunto de ejemplo y usa una
fecha fija del Día 1. Para `n > 0`, el generador elige hasta `floor(n / 3)`
clientes distintos (como mínimo uno), además de un producto, ciudad y cantidad
aleatorios.

## Preguntas que responde

- Cuantas operaciones y unidades se registraron y cual fue el valor vendido
  y el ticket promedio.
- Cuanto se vendio por ciudad, normalizando espacios y mayusculas/minusculas.
- Cuantas unidades se vendieron por producto.
- Cuales fueron los tres productos que mas valor generaron.
- Que ventas y que valor corresponden a una fecha determinada, incluso cuando
  no hubo ventas ese dia.
- Que recorro, que filtro, que transformo, que acumulo y como agrupo cada
  indicador.
