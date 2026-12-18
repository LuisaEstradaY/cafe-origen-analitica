const {
    generarVentas
} = require("./generador");
const {
    recurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

for (const n of [1000, 10000, 100000]) {
    const ventas = generarVentas(n);
    for (const [nombre, funcion] of [
        ["original", recurrentes],
        ["Set", clientesRecurrentesSet],
        ["Map", clientesRecurrentesMap]
    ]) {
        if (nombre === "original" && n > 10000) {
            console.log(`original (${n}): omitida por su crecimiento cuadrático`);
            continue;
        }
        const etiqueta = `${nombre} (${n})`;
        console.time(etiqueta);
        funcion(ventas);
        console.timeEnd(etiqueta);
    }
}
