const ventas = require("./datos");
const analitica = require("./analitica");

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

if (hayDiferencias) process.exitCode = 1;
