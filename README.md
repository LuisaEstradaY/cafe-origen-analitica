# Café Origen — motor de analítica de ventas v1.0

Motor de análisis en JavaScript/Node.js para resumir ventas, identificar
clientes y productos importantes, recomendar combos de regalo y analizar
tendencias de ventas. No requiere dependencias externas.

## Requisitos

- Node.js 18 o posterior.
- Clonar o descargar el repositorio y ejecutar los comandos desde su raíz.

## Ejecución

Clona el repositorio y ejecuta el reporte con los 12 registros del Día 1:

```sh
git clone https://github.com/LuisaEstradaY/cafe-origen-analitica.git
cd cafe-origen-analitica
node src/reporte.js
```

Reporte con una cantidad de ventas generadas:

```sh
node src/reporte.js 100000
```

Validar cálculos, casos borde y resultados equivalentes:

```sh
node src/verificar.js
```

Medir los tres algoritmos de clientes recurrentes:

```sh
node src/medirRecurrentes.js
```

Comparar los tiempos de ejecución de los reportes:

```sh
node src/medirVersiones.js
```

Las mediciones son orientativas: dependen de la máquina y de los datos
aleatorios que se generen. Consulta [RENDIMIENTO.md](./RENDIMIENTO.md) para
ver complejidades, mediciones y decisiones de optimización.

## Preguntas que responde

- ¿Cuántas ventas y unidades hubo, cuál fue el valor vendido y el ticket
  promedio?
- ¿Cuánto se vendió por ciudad y por producto?
- ¿Cuáles son los tres productos que más valor generaron?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto más vendido en cada ciudad?
- ¿Qué dos productos del catálogo suman el valor de una tarjeta regalo?
- ¿Qué cliente realizó una sola compra y puede recibir un cupón?
- ¿Cuál fue la mejor semana de la serie diaria de ejemplo?

## Estructura del proyecto

```text
.
├── README.md
├── RENDIMIENTO.md
├── bitacora.md/
│   └── registro.md
└── src/
    ├── analitica.js
    ├── catalogo.js
    ├── datos.js
    ├── explorar.js
    ├── generador.js
    ├── medir.js
    ├── medirRecurrentes.js
    ├── medirTiempo.js
    ├── medirVersiones.js
    ├── reporte.js
    ├── reporteV01.js
    └── verificar.js
```

`src/datos.js` contiene las ventas del Día 1; `src/generador.js` permite crear
datos sintéticos con la misma estructura; `src/analitica.js` aloja las
funciones de análisis; `src/reporte.js` integra el reporte de producto;
`src/verificar.js` ejecuta las comprobaciones; y los archivos `medir*.js`
permiten repetir las mediciones. `src/reporteV01.js` conserva el reporte base
para poder comparar la evolución de rendimiento.
