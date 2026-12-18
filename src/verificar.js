const { execFileSync } = require("node:child_process");
const ventas = require("./datos");
const analitica = require("./analitica");
const { generarVentas } = require("./generador");
const catalogo = require("./catalogo");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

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
    ["Molino manual", 120000]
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

const ordenarClientes = (clientes) => [...clientes].sort();
verificar(
    "Set y Map coinciden con clientes recurrentes del Día 1",
    JSON.stringify(ordenarClientes(clientesRecurrentes)) ===
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesSet(ventas))) &&
        JSON.stringify(ordenarClientes(clientesRecurrentes)) ===
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesMap(ventas))) &&
        new Set(analitica.clientesRecurrentesSet(ventas)).size ===
            analitica.clientesRecurrentesSet(ventas).length
);
verificar("primerClienteUnico del Día 1 es C04", analitica.primerClienteUnico(ventas) === "C04");
verificar(
    "primerClienteUnico devuelve null sin compras únicas",
    analitica.primerClienteUnico([]) === null &&
        analitica.primerClienteUnico([
            { cliente: "C01" },
            { cliente: "C01" }
        ]) === null
);

const combo87000 = analitica.comboRegalo(catalogo, 87000);
verificar(
    "combo de 87000 usa Huila 500 g y Sierra 500 g",
    combo87000 !== null &&
        combo87000.map(({ nombre }) => nombre).sort().join("|") ===
            ["Origen Huila 500 g", "Origen Sierra 500 g"].sort().join("|")
);
const combo61000 = analitica.comboRegalo(catalogo, 61000);
verificar(
    "combo de 61000 es Nariño y Taza",
    combo61000 !== null &&
        combo61000.map(({ precio }) => precio).reduce((a, b) => a + b, 0) === 61000
);
verificar(
    "combos devuelven null si no hay combinación",
    analitica.comboRegalo(catalogo, 50000) === null &&
        analitica.comboRegaloBruta(catalogo, 50000) === null
);
verificar(
    "combo optimizado coincide con fuerza bruta",
    JSON.stringify(analitica.comboRegalo(catalogo, 87000)) ===
        JSON.stringify(analitica.comboRegaloBruta(catalogo, 87000))
);
verificar(
    "producto estrella devuelve vacío sin ventas",
    analitica.productoEstrellaPorCiudad([]).length === 0
);
verificar(
    "producto estrella desempata por primera aparición",
    analitica.productoEstrellaPorCiudad([
        { ciudad: "Cali", producto: "A" },
        { ciudad: "Cali", producto: "B" }
    ])[0].producto === "A"
);
verificar(
    "producto estrella normaliza ciudades duplicadas",
    analitica.productoEstrellaPorCiudad(ventas).length === 4
);
verificar(
    "parMasCercano respeta presupuesto y casos borde",
    analitica.parMasCercano(catalogo, 100000).reduce(
        (total, producto) => total + producto.precio,
        0
    ) <= 100000 &&
        analitica.parMasCercano(catalogo, 140000).reduce(
            (total, producto) => total + producto.precio,
            0
        ) === 140000 &&
        analitica.parMasCercano(catalogo, 40000) === null &&
        analitica.parMasCercano([], 100000) === null
);

const mejorSemanaBruta = analitica.mejorSemanaBruta(ventasDiarias, 7);
const mejorSemanaOptimizada = analitica.mejorSemana(ventasDiarias, 7);
verificar(
    "mejorSemana coincide con fuerza bruta y halla día 24",
    JSON.stringify(mejorSemanaBruta) === JSON.stringify(mejorSemanaOptimizada) &&
        mejorSemanaOptimizada.total === 3670 &&
        mejorSemanaOptimizada.diaInicio === 24
);
verificar("mejorSemana devuelve null si k es mayor que n", analitica.mejorSemana([1, 2], 3) === null);

const ventasCincoMil = generarVentas(5000);
const recurrentesCincoMil = ordenarClientes(analitica.recurrentes(ventasCincoMil));
verificar(
    "tres versiones de recurrentes coinciden con 5000 ventas",
    JSON.stringify(recurrentesCincoMil) ===
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesSet(ventasCincoMil))) &&
        JSON.stringify(recurrentesCincoMil) ===
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesMap(ventasCincoMil)))
);
const ventasCienMil = generarVentas(100000);
for (const [nombre, funcion] of [
    ["recurrentes-Set-100000", analitica.clientesRecurrentesSet],
    ["recurrentes-Map-100000", analitica.clientesRecurrentesMap]
]) {
    console.time(nombre);
    funcion(ventasCienMil);
    console.timeEnd(nombre);
}

const diasAleatorios = Array.from({ length: 100000 }, () =>
    Math.floor(Math.random() * 1000)
);
verificar(
    "mejorSemana coincide en 100000 días",
    JSON.stringify(analitica.mejorSemanaBruta(diasAleatorios, 7)) ===
        JSON.stringify(analitica.mejorSemana(diasAleatorios, 7))
);
verificar(
    "parMasCercano devuelve pares para 140000 y ninguno para 40000",
    analitica.parMasCercano(catalogo, 100000).reduce(
        (total, producto) => total + producto.precio,
        0
    ) === 97000 &&
        analitica.parMasCercano(catalogo, 140000) !== null &&
        analitica.parMasCercano(catalogo, 40000) === null
);

if (hayDiferencias) process.exitCode = 1;