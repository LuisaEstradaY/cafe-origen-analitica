# Bitacora de analitica de ventas

Las versiones con ciclo y con metodos se comparan usando los mismos registros
en `src/verificar.js`. Las pruebas tambien cubren la agrupacion de ciudades con
espacios, el total de unidades por producto y que el ordenamiento del top no
altere el arreglo recibido.

## Preguntas de la sesion

### `totalVendido`
- **Que recorro:** cada venta.
- **Que filtro:** nada.
- **Que transformo:** cantidad y precio en el valor de la venta.
- **Que acumulo:** el valor total vendido.
- **Como agrupo:** no agrupa; produce un unico total.

### `unidadesVendidas`
- **Que recorro:** cada venta.
- **Que filtro:** nada.
- **Que transformo:** nada; uso la cantidad registrada.
- **Que acumulo:** las unidades de todas las ventas.
- **Como agrupo:** no agrupa; produce un unico total.

### `ventaMayor`
- **Que recorro:** cada venta.
- **Que filtro:** nada.
- **Que transformo:** comparo cantidad por precio.
- **Que acumulo:** conservo la venta de mayor valor como candidata.
- **Como agrupo:** no agrupa; devuelve una venta o `null` si no hay ventas.

### `ticketPromedio`
- **Que recorro:** cada venta.
- **Que filtro:** ventas con cantidad y precio mayores que cero.
- **Que transformo:** cantidad y precio en valor de venta.
- **Que acumulo:** el valor de las ventas validas y su cantidad para calcular
  el promedio.
- **Como agrupo:** no agrupa; calcula un promedio global.

### `ventasPorCiudad`
- **Que recorro:** cada venta.
- **Que filtro:** ventas cuya ciudad normalizada coincide con la solicitada.
- **Que transformo:** cantidad y precio en valor de venta; normalizo ciudad
  con espacios recortados y minusculas para comparar.
- **Que acumulo:** el valor de las ventas coincidentes.
- **Como agrupo:** selecciona una ciudad y devuelve su total.

### `totalPorCiudad`
- **Que recorro:** cada venta.
- **Que filtro:** nada.
- **Que transformo:** recorto espacios y normalizo ciudad para identificar
  grupos; calculo el valor de cada venta.
- **Que acumulo:** el valor vendido dentro de cada ciudad.
- **Como agrupo:** por ciudad normalizada; la clave visible conserva el nombre
  recortado de su primera aparicion.

### `unidadesPorProducto`
- **Que recorro:** cada venta.
- **Que filtro:** nada.
- **Que transformo:** nada; tomo el producto y sus unidades.
- **Que acumulo:** cantidad por producto.
- **Como agrupo:** por nombre de producto.

### `topProductosPorValor`
- **Que recorro:** cada venta.
- **Que filtro:** nada antes de sumar; al final limito el resultado a `k`.
- **Que transformo:** cantidad y precio en valor vendido y cada grupo en un
  objeto `{ producto, total }`.
- **Que acumulo:** el valor vendido por producto.
- **Como agrupo:** por nombre de producto; ordeno una lista nueva de mayor a
  menor sin modificar el arreglo original.

## Errores revisados para el reporte v0.1

**Nota:** no se recibieron los mensajes originales de la gerente. Los siguientes
dos casos se infieren de los sintomas mencionados para el reporte (grupos
duplicados y `NaN`); las pruebas documentan esas reproducciones concretas.

### Grupos de ciudad duplicados
- **Sintoma:** Medellin y `medellín` aparecen como ciudades separadas.
- **Entrada que lo produce:** las ventas de Medellin y `medellín` en
  `src/datos.js` (por ejemplo, las ventas con ids 1 y 5).
- **Hipotesis:** la agrupacion usa el texto original de la ciudad como clave.
- **Prueba realizada:** agrupar por el texto original produce cinco nombres
  distintos en estos datos; `totalPorCiudad(ventas)` produce cuatro grupos y
  suma `$ 356.000` para Medellin, incluido en
  `node src/verificar.js`.
- **Causa:** no normalizar espacios y mayusculas/minusculas antes de agrupar.
- **Correccion:** `totalPorCiudad` usa una clave recortada y en minusculas, y
  conserva la primera grafia recortada para mostrarla. La prueba tambien cubre
  `Bogota` y `Bogota `.

### Promedio de un dia sin ventas
- **Sintoma:** un promedio calculado sobre un dia vacio puede mostrar `NaN`.
- **Entrada que lo produce:** la fecha `2026-09-07`, que no tiene ventas en los
  datos; dividir el total vacio entre cero reproduce el caso (`0 / 0`).
- **Hipotesis:** se calcula el promedio sin comprobar que haya ventas validas.
- **Prueba realizada:** `node src/verificar.js` confirma que `ventasDelDia`
  devuelve un arreglo vacio y que el total y el ticket promedio son `0`; tambien
  comprueba que la salida del reporte no contiene `NaN` ni `undefined`.
- **Causa:** la division entre cero cuando no existen ventas para promediar.
- **Correccion:** `ticketPromedio` devuelve `0` cuando no hay ventas validas y
  el resumen diario muestra cero ventas y `$ 0` para esa fecha.
