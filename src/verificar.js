const ventas = require("./datos");
const analitica = require("./analitica");
const catalogo = require("./catalogo");

const pares = [
    ["totalVendido", analitica.totalVendidoCiclo(ventas), analitica.totalVendidoMetodo(ventas)],
    ["unidadesVendidas", analitica.unidadesVendidasCiclo(ventas), analitica.unidadesVendidasMetodo(ventas)],
    ["ventaMayor", analitica.ventaMayorCiclo(ventas), analitica.ventaMayorMetodo(ventas)],
    ["ticketPromedio", analitica.ticketPromedioCiclo(ventas), analitica.ticketPromedioMetodo(ventas)],
    [
        "ventasPorCiudad",
        analitica.ventasPorCiudadCiclo(ventas, "Medellín"),
        analitica.ventasPorCiudadMetodo(ventas, "Medellín")
    ]
];

let hayDiferencias = false;
for (const [nombre, ciclo, metodo] of pares) {
    const iguales = JSON.stringify(ciclo) === JSON.stringify(metodo);
    console.log(`${nombre}: ${iguales ? "OK" : "DIFERENTE"}`);
    if (!iguales) hayDiferencias = true;
}

if (Object.keys(analitica.totalPorCiudad(ventas)).length !== 4) {
    console.log("totalPorCiudad: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("totalPorCiudad: OK");
}

const ventasOriginales = JSON.stringify(ventas);
const top = analitica.topProductosPorValor(ventas, 3);
if (
    top[0]?.producto !== "Origen Huila 500 g" ||
    JSON.stringify(ventas) !== ventasOriginales
) {
    console.log("topProductosPorValor: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("topProductosPorValor: OK");
}

const clientesRecurrentes = analitica.recurrentes(ventas);
if (JSON.stringify(clientesRecurrentes) !== JSON.stringify(["C01", "C02", "C03"])) {
    console.log("recurrentes: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("recurrentes: OK");
}

const ordenarClientes = (clientes) => [...clientes].sort();
const clientesSet = analitica.clientesRecurrentesSet(ventas);
const clientesMap = analitica.clientesRecurrentesMap(ventas);
if (
    JSON.stringify(ordenarClientes(clientesRecurrentes)) !==
        JSON.stringify(ordenarClientes(clientesSet)) ||
    JSON.stringify(ordenarClientes(clientesRecurrentes)) !==
        JSON.stringify(ordenarClientes(clientesMap))
) {
    console.log("recurrentes Set/Map: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("recurrentes Set/Map: OK");
}

const ventasCincoMil = require("./generador").generarVentas(5000);
const clientesBrutaGenerados = ordenarClientes(analitica.recurrentes(ventasCincoMil));
if (
    JSON.stringify(clientesBrutaGenerados) !==
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesSet(ventasCincoMil))) ||
    JSON.stringify(clientesBrutaGenerados) !==
        JSON.stringify(ordenarClientes(analitica.clientesRecurrentesMap(ventasCincoMil)))
) {
    console.log("recurrentes generados: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("recurrentes generados: OK");
}

const ventasGeneradas = require("./generador").generarVentas(10000);
if (
    analitica.totalCiudadCadena(ventasGeneradas, "Medellín") !==
    analitica.totalCiudadUnaPasada(ventasGeneradas, "Medellín")
) {
    console.log("totalCiudadCadena/totalCiudadUnaPasada: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("totalCiudadCadena/totalCiudadUnaPasada: OK");
}

const combo87000 = analitica.comboRegalo(catalogo, 87000);
if (
    combo87000 === null ||
    combo87000.map(({ nombre }) => nombre).sort().join("|") !==
        ["Origen Huila 500 g", "Origen Sierra 500 g"].sort().join("|") ||
    analitica.comboRegalo(catalogo, 50000) !== null
) {
    console.log("comboRegalo: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("comboRegalo: OK");
}

if (
    analitica.primerClienteUnico(ventas) !== "C04" ||
    analitica.productoEstrellaPorCiudad(ventas).length !== 4
) {
    console.log("frecuencias comerciales: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("frecuencias comerciales: OK");
}

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];
const semanaBruta = analitica.mejorSemanaBruta(ventasDiarias, 7);
const semanaVentana = analitica.mejorSemana(ventasDiarias, 7);
if (
    JSON.stringify(semanaBruta) !== JSON.stringify(semanaVentana) ||
    semanaVentana.total !== 3670 ||
    semanaVentana.diaInicio !== 24
) {
    console.log("mejorSemana: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("mejorSemana: OK");
}

const parPresupuesto = analitica.parMasCercano(catalogo, 100000);
const sumaPar = parPresupuesto?.reduce((total, producto) => total + producto.precio, 0) ?? 0;
if (
    sumaPar > 100000 ||
    analitica.parMasCercano(catalogo, 140000)?.reduce(
        (total, producto) => total + producto.precio,
        0
    ) !== 140000 ||
    analitica.parMasCercano(catalogo, 40000) !== null
) {
    console.log("parMasCercano: DIFERENTE");
    hayDiferencias = true;
} else {
    console.log("parMasCercano: OK");
}

if (hayDiferencias) process.exitCode = 1;
