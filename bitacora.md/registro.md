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

## Prediccion de crecimiento y medicion

Antes de medir, si n se multiplica por 10:

- `primeraVenta` tiene operaciones constantes: predigo que no crece.
- `totalVendido` recorre una vez cada venta: predigo que crece 10 veces.
- `ventaMayor` visita las ventas y hace una comparacion por cada visita:
  predigo que crece aproximadamente 10 veces.
- `totalPorCiudad` visita una vez cada venta y hace una comprobacion por ciudad
  en cada visita: predigo que crece aproximadamente 10 veces.

### Resultados medidos

| n | primeraVenta | totalVendido | ventaMayor | totalPorCiudad |
|---:|---:|---:|---:|---:|
| 100 | 1 | 100 | 198 | 200 |
| 1.000 | 1 | 1.000 | 1.998 | 2.000 |
| 10.000 | 1 | 10.000 | 19.998 | 20.000 |
| 100.000 | 1 | 100.000 | 199.998 | 200.000 |

Las predicciones coincidieron con las mediciones: al pasar de 100 a 1.000,
de 1.000 a 10.000 y de 10.000 a 100.000, las operaciones de las funciones
lineales se multiplican aproximadamente por 10.

- `primeraVenta`: devuelve `ventas[0]` despues de una comprobacion. No depende
  de n, por lo que es **O(1)**.
- `totalVendido`: el unico ciclo visita los n elementos una vez. Es **O(n)**.
- `ventaMayor`: recorre desde el segundo elemento y hace una visita y una
  comparacion por elemento, es decir, aproximadamente `2(n - 1)`. Es **O(n)**.
- `totalPorCiudad`: recorre los n elementos una vez y realiza una comprobacion
  por elemento. Es **O(n)**.

No se encontró ninguna función con crecimiento cuadrático. Para que una
función fuera **O(n²)**, tendría que haber un ciclo anidado o, al menos,
n operaciones por cada uno de los n elementos. Las cuatro mediciones muestran
crecimientos constante o lineal, no n².

## Clientes recurrentes

### Verificacion con los datos del Día 1

La función `recurrentes(ventas)` devuelve `["C01", "C02", "C03"]` con las 12
ventas del Día 1. La prueba fue agregada a `src/verificar.js` y pasó
correctamente.

### Traza con cinco ventas

Usamos las ventas:

```text
C01, C02, C01, C03, C01
```

| Venta | Lista `vistos` antes | Comparaciones de `includes` |
|---|---|---:|
| C01 | `[]` | 0 |
| C02 | `[C01]` | 1 |
| C01 | `[C01, C02]` | `vistos`: 1; `recurrentes`: 0 |
| C03 | `[C01, C02]` | 2 |
| C01 | `[C01, C02]` | `vistos`: 1; `recurrentes`: 1 |

En este ejemplo se hacen 6 comparaciones en total.

Con n ventas, el peor caso ocurre al usar muchos clientes distintos. La
busqueda de `vistos.includes(cliente)` puede comparar 0, 1, 2, ..., n - 1
clientes, por lo que suma `n(n - 1)/2` comparaciones. Por eso el bucle puede
ser O(n²). También `recurrentes.includes(cliente)` recorre otro arreglo:
cuando aparecen nuevas repeticiones, puede revisar hasta todos los clientes
ya clasificados como recurrentes. En el peor caso, este costo se suma y
también puede crecer de forma cuadrática.

### Medición del tiempo

Medición realizada con `console.time` y `console.timeEnd` sobre ventas
generadas:

| n | Tiempo |
|---:|---:|
| 1.000 | 0.48 ms |
| 2.000 | 0.985 ms |
| 4.000 | 5.752 ms |
| 8.000 | 14.120 ms |
| 16.000 | 78.323 ms |
| 100.000 | 1889 ms |

Al duplicar n, el tiempo no se mantiene cerca de multiplicarse por 2:
aumenta de manera mucho más pronunciada y, en los tamaños grandes, suele
aproximarse a multiplicarse por 4. Esto coincide con el O(n²): al duplicar
la cantidad de ventas, el trabajo esperado se cuadruplica.

A partir de los 16.000 datos, la estimación fue:

- 100.000 ventas: aproximadamente 2910 ms, es decir, 2.91 s.
- 1.000.000 ventas: aproximadamente 291082 ms, es decir, 291 s (4.85 min).

El tiempo real medido con 100.000 fue 1889 ms, por lo que la estimación inicial
fue conservadora. Aplicando el mismo crecimiento cuadrático desde 100.000,
1.000.000 se estima alrededor de 189 s (aproximadamente 3.15 min). No se
ejecutó 1.000.000.

### Conclusión para la gerente

El reporte se vuelve lento porque para cada venta vuelve a revisar listas
anteriores para saber si el cliente ya apareció y si ya era recurrente. Al
aumentar el número de ventas, esas búsquedas crecen mucho más rápido que las
ventas mismas. Por eso pasar de miles a cientos de miles de registros puede
ocasionar varios segundos o minutos de espera.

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

## Observación de revisión del informe

Observación simulada para el informe `RENDIMIENTO.md`: “El informe debería
distinguir claramente cuándo O(n) describe tiempo y cuándo describe memoria
auxiliar”.

Respuesta: se aclaró que el informe separa las columnas de complejidad temporal
y complejidad espacial, y que cada función indica si crea arreglos, mapas o
conjuntos adicionales. También se añadió el criterio para el orden de riesgos.

## Total vendido por ciudad con cadena y una pasada

Con 10.000 ventas generadas, `totalCiudadCadena` y
`totalCiudadUnaPasada` devolvieron el mismo total para Medellín. La comparación
se agregó a `src/verificar.js` y pasó correctamente.

### Recorridos y memoria

`totalCiudadCadena` ejecuta, conceptualmente:

1. `map` normaliza la ciudad y calcula el valor de las n ventas.
2. `filter` recorre el arreglo creado y conserva solo una ciudad.
3. `map` extrae los valores en un tercer arreglo.
4. `reduce` recorre los valores para sumarlos.

Por lo tanto, hace cuatro recorridos completos y crea tres arreglos
intermedios de tamaño proporcional a n. Su complejidad es O(n) en tiempo y
O(n) en espacio.

`totalCiudadUnaPasada` hace un único recorrido y acumula el total en una
variable. No crea arreglos intermedios. Su complejidad es O(n) en tiempo y
O(1) en espacio.

Aunque la versión encadenada recorre el arreglo cuatro veces, las constantes
se eliminan en la notación Big O: 4n pertenece a O(n). Las cuatro operaciones
lineales siguen creciendo proporcionalmente a n. La única pasada evita el
trabajo de crear y recorrer arreglos intermedios, por lo que resulta más
económica con datos grandes.

### Complejidad espacial del motor

Memoria adicional constante, O(1):

- `totalVendidoCiclo`, `unidadesVendidasCiclo`, `ventaMayorCiclo`,
  `ticketPromedioCiclo`, `ventasPorCiudadCiclo` y `totalCiudadUnaPasada`
  usan variables locales y recorren sin construir arreglos adicionales.
- `ventaMayorMetodo`, `totalVendidoMetodo`, `unidadesVendidasMetodo` y
  `ventasPorCiudadMetodo` usan acumuladores o reducciones sin guardar otros
  resultados además del valor devuelto. Por otro lado,
  `ventasPorCiudadMetodo` sí tiene un arreglo intermedio creado por `filter`,
  así que su espacio auxiliar es O(n).
- `totalCiudadCadena` usa varios arreglos intermedios y es O(n).

Memoria proporcional a los datos, O(n):

- `totalPorCiudad` conserva grupos, normalmente hasta una entrada por ciudad;
  en el peor caso donde todas las ciudades son diferentes, usa O(n).
- `unidadesPorProducto` conserva un total por producto y puede usar O(n).
- `topProductosPorValor` conserva totales por producto y listas intermedias
  para ordenar; puede usar O(n).
- `recurrentes` conserva arreglos de clientes vistos y recurrentes, por lo que
  usa hasta O(n).
- `ventasDelDia` y `ticketPromedioMetodo` crean arreglos filtrados y pueden
  usar O(n).
- `ventasPorCiudadMetodo` crea un arreglo con `filter` y usa O(n).

### Decisión de implementación

Dejaré `totalCiudadUnaPasada` como versión preferida del motor. Aunque
`totalCiudadCadena` expresa claramente los pasos con `map`, `filter` y
`reduce`, una sola pasada tiene mejor uso de memoria y menos trabajo con datos
grandes. `totalCiudadUnaPasada` es igualmente corta y clara, por lo que ofrece
el mejor balance entre legibilidad y recursos.

## MiniReto 9: clientes recurrentes en tiempo lineal

La fuerza bruta compara clientes en arreglos con `includes` y puede tardar
O(n²). `clientesRecurrentesSet` guarda clientes vistos y recurrentes en dos
conjuntos; `comprasPorCliente` cuenta cada cliente en un `Map`, y
`clientesRecurrentesMap` deriva los recurrentes de esas frecuencias. Ambas
alternativas procesan las ventas en tiempo esperado O(n), con memoria O(u)
para los u clientes distintos. Se compararon las tres respuestas ordenadas con
los datos base y con 5.000 ventas generadas.

## MiniReto 10: combos y frecuencias con Map

El catálogo contiene productos con su precio en `src/catalogo.js`.
`comboRegaloBruta` revisa todos los pares y cuesta O(c²); `comboRegalo` busca
el complemento en un `Map` durante un único recorrido, con tiempo esperado
O(c) y memoria O(c). Para $87.000 devuelve Origen Huila 500 g y Origen Sierra
500 g; cuando no existe pareja devuelve `null`.

`productoEstrellaPorCiudad` agrupa frecuencias por ciudad y producto en mapas.
En empate conserva el producto de primera aparición. `primerClienteUnico`
cuenta compras y luego recorre las ventas en orden; con los datos base devuelve
C04. Las tres funciones usan tiempo esperado O(n) respecto a la entrada y
espacio O(n).

## MiniReto 11: mejor racha y presupuesto exacto

`mejorSemanaBruta` vuelve a sumar cada ventana; `mejorSemana` reutiliza la suma
anterior y actualiza al entrar/salir de un día, reduciendo el recorrido a O(n)
con O(1) memoria. Ambas encuentran el máximo de la serie en el día 24, con
3.670 miles de pesos para siete días. `parMasCercano` ordena una copia del
catálogo y mueve dos punteros; el ordenamiento determina O(c log c) y el
recorrido O(c). Nunca supera el presupuesto y devuelve `null` si no existe un
par válido.
