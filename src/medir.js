const {
    generarVentas,
    totalVendidoInstrumentada,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentada,
    primeraVentaInstrumentada
} = require("./generador");

const tamanos = [100, 1000, 10000, 100000];

function medir(funcion, ventas) {
    const contador = { operaciones: 0, comparaciones: 0 };
    funcion(ventas, contador);
    return contador.operaciones + contador.comparaciones;
}

const resultados = tamanos.map((n) => {
    const ventas = generarVentas(n);

    return {
        n,
        primeraVenta: medir(primeraVentaInstrumentada, ventas),
        totalVendido: medir(totalVendidoInstrumentada, ventas),
        ventaMayor: medir(ventaMayorInstrumentada, ventas),
        totalPorCiudad: medir(totalPorCiudadInstrumentada, ventas)
    };
});

console.table(resultados);
