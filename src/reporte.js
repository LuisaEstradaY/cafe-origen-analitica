const datosDia = require("./datos");
const analitica = require("./analitica");
const catalogo = require("./catalogo");
const { generarVentas } = require("./generador");

const argumento = process.argv[2];
let ventas = datosDia;

if (argumento !== undefined) {
    const cantidad = Number(argumento);
    if (!Number.isSafeInteger(cantidad) || cantidad < 0) {
        console.error("Indica un número entero no negativo de ventas.");
        process.exitCode = 1;
        return;
    }
    ventas = generarVentas(cantidad);
}

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];
const formatoPesos = (valor) => `$ ${Math.round(valor).toLocaleString("es-CO")}`;
const ventasPorCiudad = analitica.totalPorCiudad(ventas);
const unidadesPorProducto = analitica.unidadesPorProducto(ventas);
const topProductos = analitica.topProductosPorValor(ventas, 3);
const combo = analitica.comboRegalo(catalogo, 87000);
const mejorSemana = analitica.mejorSemana(ventasDiarias, 7);
const clienteUnico = analitica.primerClienteUnico(ventas);
const clientesFrecuentes = analitica.clientesRecurrentesSet(ventas);
const productoEstrella = analitica.productoEstrellaPorCiudad(ventas);
const vistaClientesRecurrentes = clientesFrecuentes.length > 20
    ? `${clientesFrecuentes.slice(0, 20).join(", ")} ... (mostrando 20 de ${clientesFrecuentes.length})`
    : clientesFrecuentes.length
        ? clientesFrecuentes.join(", ")
        : "Ninguno";
const fila = (etiqueta, valor) =>
    `${etiqueta.padEnd(30)}${String(valor).padStart(20)}`;

const lineas = [
    "CAFE ORIGEN | REPORTE DE VENTAS v1.0",
    "=".repeat(55),
    `Fuente: ${argumento === undefined ? "datos reales del Día 1" : `${ventas.length} ventas generadas`}`,
    "",
    "RESUMEN GENERAL",
    `Operaciones: ${ventas.length}`,
    `Unidades vendidas: ${analitica.unidadesVendidas(ventas)}`,
    `Valor vendido: ${formatoPesos(analitica.totalVendido(ventas))}`,
    `Ticket promedio: ${formatoPesos(analitica.ticketPromedio(ventas))}`,
    "",
    "VENTAS POR CIUDAD",
    ...Object.entries(ventasPorCiudad).map(([ciudad, total]) =>
        fila(ciudad, formatoPesos(total))
    ),
    "",
    "UNIDADES POR PRODUCTO",
    ...Object.entries(unidadesPorProducto).map(([producto, unidades]) =>
        `${producto}: ${unidades}`
    ),
    "",
    "TOP 3 PRODUCTOS POR VALOR",
    ...topProductos.map(({ producto, total }, indice) =>
        `${indice + 1}. ${producto}: ${formatoPesos(total)}`
    ),
    "",
    "CLIENTES RECURRENTES",
    vistaClientesRecurrentes,
    "",
    "PRODUCTO ESTRELLA POR CIUDAD",
    ...productoEstrella.map(({ ciudad, producto, frecuencia }) =>
        `${ciudad}: ${producto} (${frecuencia} ventas)`
    ),
    "",
    "COMBO DE REGALO SUGERIDO ($ 87.000)",
    combo
        ? `${combo.map(({ nombre }) => nombre).join(" + ")} = ${formatoPesos(
            combo.reduce((total, producto) => total + producto.precio, 0)
        )}`
        : "No se encontró una combinación",
    "",
    "CLIENTE PARA CUPÓN",
    clienteUnico ?? "No hay un cliente de compra única",
    "",
    "MEJOR SEMANA (SERIE DIARIA DE EJEMPLO)",
    `Día ${mejorSemana.diaInicio}: ${formatoPesos(mejorSemana.total * 1000)} en 7 días`
];

console.log(lineas.join("\n"));
