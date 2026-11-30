const { execFileSync } = require("node:child_process");
const ventas = require("./datos");
const analitica = require("./analitica");
const { generarVentas } = require("./generador");

let hayDiferencias = false;

function verificar(nombre, condicion) {
    const resultado = condicion ? "OK" : "DIFERENTE";
    console.log(`${nombre}: ${resultado}`);
    if (!condicion) hayDiferencias = true;
}

function verificarPar(nombre, ciclo, metodo) {
    verificar(nombre, JSON.stringify(ciclo) === JSON.stringify(metodo));
}

verificarPar(
    "totalVendido",
    analitica.totalVendidoCiclo(ventas),
    analitica.totalVendidoMetodo(ventas)
);
verificarPar(
    "unidadesVendidas",
    analitica.unidadesVendidasCiclo(ventas),
    analitica.unidadesVendidasMetodo(ventas)
);
verificarPar(
    "ventaMayor",
    analitica.ventaMayorCiclo(ventas),
    analitica.ventaMayorMetodo(ventas)
);
verificarPar(
    "ticketPromedio",
    analitica.ticketPromedioCiclo(ventas),
    analitica.ticketPromedioMetodo(ventas)
);
verificarPar(
    "ventasPorCiudad",
    analitica.ventasPorCiudadCiclo(ventas, "Bogotá"),
    analitica.ventasPorCiudadMetodo(ventas, "Bogotá")
);

const ventasBogota = [
    { producto: "Cafe", ciudad: "Bogotá", cantidad: 1, precio: 100 },
    { producto: "Cafe", ciudad: "Bogotá ", cantidad: 2, precio: 100 }
];
const totalesPorCiudad = analitica.totalPorCiudad(ventasBogota);
verificar(
    "totalPorCiudad agrupa espacios",
    Object.keys(totalesPorCiudad).length === 1 && totalesPorCiudad.Bogotá === 300
);
verificar(
    "unidadesPorProducto",
    analitica.unidadesPorProducto(ventasBogota).Cafe === 3
);

const ventasOriginales = JSON.stringify(ventas);
const topProductos = analitica.topProductosPorValor(ventas, 3);
verificar(
    "topProductosPorValor ordena y limita",
    JSON.stringify(topProductos) === JSON.stringify([
        { producto: "Origen Huila 500 g", total: 294000 },
        { producto: "Origen Sierra 500 g", total: 225000 },
        { producto: "Prensa francesa", total: 190000 }
    ])
);
verificar(
    "topProductosPorValor conserva ventas",
    JSON.stringify(ventas) === ventasOriginales
);

const ventasSinVentas = analitica.ventasDelDia(ventas, "2026-09-07");
verificar(
    "reproduce NaN con división sin guardia",
    Number.isNaN(0 / 0)
);
verificar(
    "día sin ventas produce ceros",
    ventasSinVentas.length === 0 &&
        analitica.totalVendido(ventasSinVentas) === 0 &&
        analitica.ticketPromedio(ventasSinVentas) === 0
);

const ciudadesSinNormalizar = new Set(ventas.map((venta) => venta.ciudad)).size;
const ciudadesAgrupadas = analitica.totalPorCiudad(ventas);
verificar(
    "reproduce duplicado por mayúsculas y verifica corrección",
    ciudadesSinNormalizar === 5 &&
        Object.keys(ciudadesAgrupadas).length === 4 &&
        ciudadesAgrupadas["Medellín"] === 356000
);

const reporte = execFileSync(process.execPath, [require.resolve("./reporte")], {
    encoding: "utf8"
});
verificar("reporte sin NaN ni undefined", !/\b(?:NaN|undefined)\b/.test(reporte));

const seccionCiudades = reporte.split("VENTAS POR CIUDAD\n")[1]?.split("\n\n")[0] ?? "";
const ciudadesEnReporte = seccionCiudades
    .split("\n")
    .map((linea) => linea.match(/^(.+?)\s+\$/)?.[1])
    .filter(Boolean);
verificar(
    "reporte sin grupos de ciudad duplicados",
    ciudadesEnReporte.length === 4 &&
        new Set(ciudadesEnReporte).size === ciudadesEnReporte.length &&
        ciudadesEnReporte.includes("Medellín") &&
        !ciudadesEnReporte.includes("medellín")
);

const ventasGeneradas = generarVentas(30);
const preciosPorProducto = new Map([
    ["Origen Huila 500 g", 42000],
    ["Origen Nariño 250 g", 26000],
    ["Prensa francesa", 95000],
    ["Origen Sierra 500 g", 45000],
    ["Molino manual", 12000]
]);
const ciudadesPermitidas = new Set(["Medellín", "Bogotá", "Cali", "Pereira"]);
const estructuraValida = ventasGeneradas.every((venta, indice) =>
    Object.keys(venta).join(",") ===
        "id,fecha,cliente,producto,ciudad,cantidad,precio" &&
    venta.id === indice + 1 &&
    venta.fecha === "2026-09-01" &&
    preciosPorProducto.get(venta.producto) === venta.precio &&
    ciudadesPermitidas.has(venta.ciudad) &&
    Number.isInteger(venta.cantidad) &&
    venta.cantidad >= 1 &&
    venta.cantidad <= 5
);
const clientesGenerados = new Set(ventasGeneradas.map((venta) => venta.cliente));
verificar("generarVentas devuelve n ventas", ventasGeneradas.length === 30);
verificar(
    "generarVentas respeta estructura y opciones",
    estructuraValida &&
        clientesGenerados.size >= 1 &&
        clientesGenerados.size <= 10
);
verificar("generarVentas(0) devuelve arreglo vacío", generarVentas(0).length === 0);

const clientesRecurrentes = analitica.recurrentes(ventas);
verificar(
    "recurrentes devuelve C01, C02 y C03",
    JSON.stringify(clientesRecurrentes) === JSON.stringify(["C01", "C02", "C03"])
);

const ventasDiezMil = generarVentas(10000);
const ciudadDiezMil = "Medellín";
const totalCadena = analitica.totalCiudadCadena(ventasDiezMil, ciudadDiezMil);
const totalUnaPasada = analitica.totalCiudadUnaPasada(
    ventasDiezMil,
    ciudadDiezMil
);
verificar(
    "totalCiudadCadena y totalCiudadUnaPasada coinciden con 10000 ventas",
    totalCadena === totalUnaPasada
);

if (hayDiferencias) process.exitCode = 1;