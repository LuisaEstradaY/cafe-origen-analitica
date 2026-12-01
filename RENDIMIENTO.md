# Rendimiento del motor Café Origen

Las mediciones se realizaron con Node.js en esta máquina y datos generados
aleatoriamente. Los tiempos pueden variar; los scripts `src/medir*.js` permiten
repetir las mediciones. `u` representa la cantidad de claves únicas.

## Complejidad y mediciones

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Operaciones/medición con 10.000 |
|---|---|---|---|---|---|
| `totalVendidoCiclo` / `totalVendidoMetodo` | Suma el valor de ventas. | O(n) | O(1) | Una visita por venta y un acumulador. | 10.000 visitas; ciclo medido en 0.45 ms |
| `unidadesVendidasCiclo` / `unidadesVendidasMetodo` | Suma unidades. | O(n) | O(1) | Una visita por venta. | 10.000 visitas |
| `ventaMayorCiclo` / `ventaMayorMetodo` | Busca la venta de mayor valor. | O(n) | O(1) | Una comparación por venta. | 19.998 operaciones instrumentadas |
| `ticketPromedioCiclo` | Promedia ventas válidas. | O(n) | O(1) | Un recorrido y dos acumuladores. | 10.000 visitas |
| `ticketPromedioMetodo` | Filtra y promedia ventas válidas. | O(n) | O(n) | El filtro guarda hasta n ventas. | Hasta 10.000 referencias temporales |
| `ventasPorCiudadCiclo` | Suma por ciudad en un ciclo. | O(n) | O(1) | Una comparación por venta. | 10.000 visitas |
| `ventasPorCiudadMetodo` | Filtra ventas de una ciudad y las suma. | O(n) | O(n) | `filter` crea un arreglo temporal. | Hasta 10.000 referencias temporales |
| `ventasDelDia` | Filtra ventas por fecha. | O(n) | O(n) | Revisa todas las ventas y retorna coincidencias. | 10.000 revisiones |
| `totalCiudadCadena` | Normaliza, filtra y suma por ciudad. | O(n) | O(n) | Cuatro etapas lineales y tres arreglos intermedios. | 1.48 ms medidos |
| `totalCiudadUnaPasada` | Suma ciudad en una pasada. | O(n) | O(1) | Un ciclo sin arreglos adicionales. | 0.65 ms medidos |
| `totalPorCiudad` | Agrupa valor por ciudad. | O(n) esperado | O(u), peor O(n) | Recorre ventas y almacena un grupo por ciudad. | 20.000 operaciones instrumentadas |
| `unidadesPorProducto` | Agrupa cantidades por producto. | O(n) esperado | O(u), peor O(n) | Un recorrido y un total por producto. | 0.83 ms medidos |
| `topProductosPorValor` | Agrupa y ordena productos por valor. | O(n + u log u) | O(u) | Acumula en `Map`, luego ordena u productos; peor caso O(n log n). | 1.40 ms medidos; catálogo pequeño |
| `recurrentes` (original, no usada por el reporte final) | Busca clientes repetidos con `includes`. | O(n²) peor caso | O(n) | Repite búsquedas lineales en listas crecientes. | 16.83 ms; 100.000 omitido |
| `clientesRecurrentesSet` | Encuentra clientes repetidos con dos `Set`. | O(n) esperado | O(u) | `has`/`add` son O(1) esperado; cada venta se visita una vez. | 1.18 ms |
| `comprasPorCliente` | Cuenta compras por cliente con `Map`. | O(n) esperado | O(u) | Una actualización de frecuencia por venta. | 10.000 actualizaciones |
| `clientesRecurrentesMap` | Devuelve clientes con más de una compra. | O(n) esperado | O(n) | Cuenta en Map y extrae frecuencias. | 0.89 ms |
| `comboRegaloBruta` | Prueba todos los pares de productos. | O(c²) | O(1) | Dos ciclos sobre c productos. | Catálogo de 8: hasta 28 pares |
| `comboRegalo` | Busca complemento de precio con Map. | O(c) esperado | O(c) | Un recorrido y búsquedas por complemento. | Catálogo de 8: hasta 8 búsquedas |
| `productoEstrellaPorCiudad` | Cuenta apariciones por ciudad y producto. | O(n) esperado | O(u), peor O(n) | Un recorrido y mapas de frecuencias. | 10.000 actualizaciones |
| `primerClienteUnico` | Encuentra primer cliente con una compra. | O(n) esperado | O(u) | Cuenta con Map y recorre de nuevo hasta hallar el primero. | Hasta 20.000 visitas |
| `mejorSemanaBruta` | Vuelve a sumar cada bloque de k días. | O((n-k+1)k) | O(1) | Para cada inicio vuelve a sumar k valores. | En 30 días y k=7: hasta 168 sumas |
| `mejorSemana` | Mantiene una ventana semanal. | O(n) | O(1) | Calcula la ventana inicial y actualiza cada día en O(1). | 100.000 días: 0.71 ms |
| `parMasCercano` | Ordena precios y busca el par más cercano al presupuesto. | O(c log c) | O(c) | Ordena una copia y luego recorre con dos punteros. | Catálogo de 8 productos |
| `primeraVenta` / `primeraVentaInstrumentada` | Devuelve la primera venta. | O(1) | O(1) | Accede por índice constante. | 1 operación |
| `totalVendidoInstrumentada` | Suma ventas y cuenta visitas. | O(n) | O(1) | Una visita instrumentada por venta. | 10.000 visitas |
| `ventaMayorInstrumentada` | Busca la venta mayor y cuenta visitas/comparaciones. | O(n) | O(1) | Un recorrido con hasta una comparación por elemento. | 19.998 operaciones |
| `totalPorCiudadInstrumentada` | Agrupa ciudades y cuenta visitas/comprobaciones. | O(n) esperado | O(u) | Un recorrido; acumula un grupo por ciudad. | 20.000 operaciones |
| `generarVentas` | Crea n ventas de ejemplo. | O(n) | O(n) | Construye un objeto de salida por venta. | 10.000 objetos |

El motor conserva algunas versiones brutas para comparar y aprender. El reporte
final usa `clientesRecurrentesSet`, `totalCiudadUnaPasada` y las versiones
lineales de conteo; no llama a la función cuadrática `recurrentes`.

## Medición de clientes recurrentes

Ejecutado con `node src/medirRecurrentes.js`:

| n | Original con `includes` | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 0.40 ms | 0.14 ms | 0.19 ms |
| 10.000 | 16.83 ms | 1.18 ms | 0.89 ms |
| 100.000 | Omitida por el costo cuadrático | 7.18 ms | 6.41 ms |

Las tres implementaciones se compararon ordenando los resultados para ignorar
el orden de inserción. Coincidieron con los datos del Día 1 y con 5.000 ventas
generadas. Set y Map procesaron 100.000 ventas en menos de un segundo.

## Comparación de reportes v0.1 y v1.0

`node src/medirVersiones.js` mide cinco ejecuciones completas en procesos
separados e informa la mediana de tiempo de pared. El tiempo incluye el inicio
de Node, generación de datos, cálculos, formato y salida capturada. La v1.0
incluye secciones nuevas respecto a la v0.1.

| Ventas | Reporte v0.1 | Reporte v1.0 |
|---:|---:|---:|
| 10.000 | 73.46 ms | 76.89 ms |
| 100.000 | 106.95 ms | 124.05 ms |

La ejecución de `node src/reporte.js 100000` quedó muy por debajo del límite de
cinco segundos. La v1.0 agrega análisis sin el cuello de botella cuadrático;
la diferencia medida se mantiene pequeña y dentro del objetivo.

## Proyección a 1.000.000 de ventas

Estimación lineal extrapolada desde la mediana medida con 100.000 ventas:

| Reporte | Base de cálculo | Estimación para 1.000.000 |
|---|---|---:|
| v0.1 | 106.95 ms × 10 | aproximadamente 1.07 s |
| v1.0 | 124.05 ms × 10 | aproximadamente 1.24 s |
| Clientes recurrentes con Set | 7.18 ms × 10 | aproximadamente 72 ms |
| Clientes recurrentes con Map | 6.41 ms × 10 | aproximadamente 64 ms |

Son proyecciones, no garantías. La memoria necesaria para almacenar un millón
de ventas y sus resultados también puede influir en el tiempo.

## Riesgos

De mayor a menor riesgo para el reporte final:

1. `topProductosPorValor`: puede acercarse a O(n log n) si cada venta aporta un
   producto distinto; para el catálogo acotado del proyecto, u es pequeño.
2. `totalPorCiudad`, `unidadesPorProducto`, `productoEstrellaPorCiudad` y
   `primerClienteUnico`: son lineales, pero almacenan conteos o grupos O(u).
3. `clientesRecurrentesSet`: es lineal y almacena clientes únicos; su costo en
   memoria crece O(u).
4. `ventasDelDia`, `ticketPromedioMetodo` y `ventasPorCiudadMetodo`: lineales,
   con arreglos temporales O(n); el reporte usa solo la función diaria para
   las dos fechas de ejemplo.
5. `totalVendido`, `ventaMayor`, `totalCiudadUnaPasada`, `mejorSemana` y los
   cálculos acumuladores: lineales y con espacio auxiliar O(1).

La versión original `recurrentes` y las variantes brutas de combos y semanas
son cuadráticas, pero se mantienen solo para comparación y no se usan en el
reporte integrado.
