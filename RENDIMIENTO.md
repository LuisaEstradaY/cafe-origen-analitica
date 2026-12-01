# Informe de rendimiento

Mediciones realizadas con `node src/medir.js`, `node src/medirTiempo.js` y
mediciones locales de 10.000 ventas generadas. Los tiempos pueden variar según
la máquina y los datos, pero muestran el crecimiento relativo de cada función.

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Operaciones o tiempo medido con 10.000 |
|---|---|---|---|---|---:|
| `totalVendidoCiclo` | Suma el valor de todas las ventas. | O(n) | O(1) | Recorre una vez el arreglo y mantiene solo el acumulador. | 0.450 ms |
| `totalVendidoMetodo` | Suma con `reduce`. | O(n) | O(1) | El reductor visita cada venta una vez. | O(n); sin arreglo auxiliar |
| `unidadesVendidasCiclo` | Suma las cantidades. | O(n) | O(1) | Un recorrido y un acumulador. | O(n); O(1) |
| `unidadesVendidasMetodo` | Suma cantidades con `reduce`. | O(n) | O(1) | Un recorrido y un acumulador. | O(n); O(1) |
| `ventaMayorCiclo` | Encuentra la venta de mayor valor. | O(n) | O(1) | Visita n elementos y hace hasta una comparación por elemento. | 19.998 operaciones |
| `ventaMayorMetodo` | Encuentra la venta mayor con `reduce`. | O(n) | O(1) | Una comparación por elemento. | O(n); O(1) |
| `ticketPromedioCiclo` | Calcula el promedio de ventas válidas. | O(n) | O(1) | Recorre una vez y mantiene total y cantidad. | O(n); O(1) |
| `ticketPromedioMetodo` | Filtra ventas válidas y reduce. | O(n) | O(n) | `filter` crea un arreglo intermedio proporcional a n. | O(n); arreglo auxiliar O(n) |
| `ventasPorCiudadCiclo` | Suma ventas de una ciudad en un recorrido. | O(n) | O(1) | Compara una vez por elemento y acumula. | O(n); O(1) |
| `ventasPorCiudadMetodo` | Filtra una ciudad y reduce. | O(n) | O(n) | `filter` crea un arreglo intermedio. | O(n); O(n) |
| `ventasDelDia` | Filtra las ventas de una fecha. | O(n) | O(n) | `filter` conserva las coincidencias en un arreglo nuevo. | O(n); hasta n elementos |
| `totalPorCiudad` | Agrupa el valor por ciudad con `Map`. | O(n) | O(n) | Recorre una vez, pero guarda una entrada por ciudad. | 2.177 ms |
| `unidadesPorProducto` | Agrupa unidades por producto. | O(n) | O(n) | Recorre una vez y guarda un total por producto. | 0.828 ms |
| `topProductosPorValor` | Agrupa productos y los ordena. | O(n log n) | O(n) | El agrupamiento es lineal; `sort` domina el tiempo. | 1.397 ms |
| `recurrentes` | Encuentra clientes que aparecen al menos dos veces. | O(n²) peor caso | O(n) | Por cada venta, `includes` puede buscar en arreglos que crecen hasta n. | 19.309 ms |
| `totalCiudadCadena` | Normaliza, filtra y suma por ciudad encadenando métodos. | O(n) | O(n) | Hace `map`, `filter`, `map` y `reduce`: cuatro recorridos y tres arreglos intermedios. | 1.481 ms |
| `totalCiudadUnaPasada` | Normaliza una vez y acumula por ciudad en un ciclo. | O(n) | O(1) | Un recorrido sin arreglos intermedios. | 0.646 ms |

La medición instrumentada confirmó que `ventaMayorCiclo` hizo 19.998
operaciones con 10.000 datos y `totalPorCiudad` hizo 20.000. `totalVendidoCiclo`
hizo 10.000 visitas.

## Proyección

Las proyecciones corresponden a 1.000.000 de ventas:

| Función o reporte | Crecimiento usado | Tiempo estimado |
|---|---|---:|
| `recurrentes` | Cuadrático desde 100.000 (1889 ms) | 188.900 ms, aproximadamente 189 s |
| `totalVendidoCiclo` | Lineal desde 10.000 | aproximadamente 45 ms |
| `ventaMayorCiclo` | Lineal desde 10.000 | aproximadamente 76 ms |
| `totalPorCiudad` | Lineal desde 10.000 | aproximadamente 217 ms |
| `unidadesPorProducto` | Lineal desde 10.000 | aproximadamente 83 ms |
| `topProductosPorValor` | n log n desde 10.000 | aproximadamente 210 ms |
| `totalCiudadCadena` | Lineal desde 10.000 | aproximadamente 148 ms |
| `totalCiudadUnaPasada` | Lineal desde 10.000 | aproximadamente 65 ms |

Estas cifras son estimaciones basadas en una sola ejecución; no representan
garantías ni reemplazan mediciones completas.

## Riesgos

Ordenadas de mayor a menor riesgo:

1. `recurrentes`: es cuadrática en el peor caso y también crece su memoria
   proporcional a los clientes. Es el riesgo principal.
2. `topProductosPorValor`: crece O(n log n) y mantiene estructuras intermedias.
3. `totalPorCiudad` y `unidadesPorProducto`: son lineales, pero conservan una
   entrada por grupo y pueden consumir mucha memoria si aumentan las ciudades
   o los productos.
4. `ticketPromedioMetodo`, `ventasPorCiudadMetodo` y `ventasDelDia`: son
   lineales, pero crean arreglos temporales que pueden duplicar memoria.
5. `totalCiudadCadena`: es lineal, pero crea tres arreglos intermedios.
6. Funciones lineales de una sola pasada con memoria constante:
   `totalVendido`, `ventaMayor`, `ticketPromedioCiclo`, `ventasPorCiudadCiclo`
   y `totalCiudadUnaPasada`.

El criterio combina crecimiento temporal y memoria adicional. La función con
crecimiento cuadrático aparece primero; después siguen funciones O(n log n),
agrupaciones con memoria lineal y, por último, recorridos con memoria constante.

## Plan de optimización

La función de mayor riesgo es `recurrentes`. Actualmente repite trabajo porque
por cada venta busca el cliente en `vistos` y, cuando ya aparece, vuelve a
buscarlo en `clientesRecurrentes`. Con `includes`, ambas búsquedas pueden
recorrer arreglos cada vez más grandes.

La mejora sería conservar estados que respondan rápidamente si un cliente ya fue
visto y si ya fue marcado como recurrente. Dos conjuntos (`Set`) podrían evitar
las búsquedas lineales: uno para clientes vistos y otro para clientes
recurrentes. Al recorrer una venta:

- si el cliente está en el conjunto visto, se agrega al conjunto recurrente;
- si no está, se registra en visto.

Esta idea conservaría O(n) en tiempo y O(n) en espacio, sin modificar aún el
código ni la salida de la función.

## Revisión

Observación simulada de compañero: “El informe debería distinguir claramente cuándo
O(n) describe tiempo y cuándo describe memoria auxiliar”.

Respuesta incorporada: las columnas separan complejidad temporal y espacial,
y las explicaciones indican cuándo se crean arreglos intermedios, conjuntos o
mapas.
