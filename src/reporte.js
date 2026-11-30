//Traen los datos de ventas y el objeto analitica, con las funciones de calculo
const ventas = require("./datos"); //datos de venta
const analitica = require("./analitica"); //funciones de calculo

//Definen el ancho fijo de las colummnas
//50 caracteres en total, para que el reporte quede alienado como tabla en consola
const anchoEtiqueta = 30;
const anchoValor = 20;

const formatoPesos = (valor) =>
    `$ ${Math.round(valor).toLocaleString("es-CO")}`; //Redondea al entero mas cercano,

const fila = (etiqueta, valor) =>
    `${etiqueta.padEnd(anchoEtiqueta)}${String(valor).padStart(anchoValor)}`;

function resumenDia(fecha) {
    const ventasDelDia = analitica.ventasDelDia(ventas, fecha);
    return [
        fila(
            fecha,
            `${ventasDelDia.length} ventas | ${formatoPesos(
                analitica.totalVendido(ventasDelDia)
            )}`
        )
    ];
}

const ventasPorCiudad = analitica.totalPorCiudad(ventas);
const unidadesPorProducto = analitica.unidadesPorProducto(ventas);
const topProductos = analitica.topProductosPorValor(ventas, 3);

const lineas = [
    "CAFE ORIGEN | REPORTE DE VENTAS",
    "=".repeat(anchoEtiqueta + anchoValor),
    "",
    "RESUMEN GENERAL",
    fila("Operaciones", ventas.length),
    fila("Unidades vendidas", analitica.unidadesVendidas(ventas)),
    fila("Valor vendido", formatoPesos(analitica.totalVendido(ventas))),
    fila("Ticket promedio", formatoPesos(analitica.ticketPromedio(ventas))),
    "",
    "VENTAS POR CIUDAD",
    ...Object.entries(ventasPorCiudad).map(([ciudad, total]) =>
        fila(ciudad, formatoPesos(total))
    ),
    "",
    "UNIDADES POR PRODUCTO",
    ...Object.entries(unidadesPorProducto).map(([producto, unidades]) =>
        fila(producto, unidades)
    ),
    "",
    "TOP 3 PRODUCTOS POR VALOR",
    ...topProductos.map(({ producto, total }, indice) =>
        fila(`${indice + 1}. ${producto}`, formatoPesos(total))
    ),
    "",
    "RESUMEN POR DIA",
    ...resumenDia("2026-09-01"),
    ...resumenDia("2026-09-07")
];

console.log(lineas.join("\n"));
