const datosDia = require("./datos");
const analitica = require("./analitica");
const { generarVentas } = require("./generador");

const cantidad = process.argv[2] === undefined ? null : Number(process.argv[2]);
if (
    cantidad !== null &&
    (!Number.isSafeInteger(cantidad) || cantidad < 0)
) {
    console.error("Indica un número entero no negativo de ventas.");
    process.exitCode = 1;
} else {
    const ventas = cantidad === null ? datosDia : generarVentas(cantidad);
    const ventasPorCiudad = analitica.totalPorCiudad(ventas);
    const unidadesPorProducto = analitica.unidadesPorProducto(ventas);
    const topProductos = analitica.topProductosPorValor(ventas, 3);
    const resumenDelDia = (fecha) => {
        const ventasDia = analitica.ventasDelDia(ventas, fecha);
        return `${fecha}: ${ventasDia.length} ventas | $ ${Math.round(
            analitica.totalVendido(ventasDia)
        ).toLocaleString("es-CO")}`;
    };

    console.log([
        "CAFE ORIGEN | REPORTE v0.1",
        `Operaciones: ${ventas.length}`,
        `Unidades vendidas: ${analitica.unidadesVendidas(ventas)}`,
        `Valor vendido: $ ${Math.round(analitica.totalVendido(ventas)).toLocaleString("es-CO")}`,
        `Ticket promedio: $ ${Math.round(analitica.ticketPromedio(ventas)).toLocaleString("es-CO")}`,
        "VENTAS POR CIUDAD",
        ...Object.entries(ventasPorCiudad).map(([ciudad, total]) => `${ciudad}: ${total}`),
        "UNIDADES POR PRODUCTO",
        ...Object.entries(unidadesPorProducto).map(([producto, unidades]) => `${producto}: ${unidades}`),
        "TOP 3 PRODUCTOS",
        ...topProductos.map(({ producto, total }) => `${producto}: ${total}`),
        "RESUMEN POR DIA",
        resumenDelDia("2026-09-01"),
        resumenDelDia("2026-09-07")
    ].join("\n"));
}
