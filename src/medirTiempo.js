const { generarVentas } = require("./generador");
const { recurrentes } = require("./analitica");

const tamanos = [1000, 2000, 4000, 8000, 16000];
const tiempos = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const nombre = `recurrentes(${n})`;

    console.time(nombre);
    recurrentes(ventas);
    console.timeEnd(nombre);

    const inicio = process.hrtime.bigint();
    recurrentes(ventas);
    const fin = process.hrtime.bigint();
    tiempos.push({
        n,
        milisegundos: Number(fin - inicio) / 1_000_000
    });
}

console.table(tiempos);

const ultimo = tiempos[tiempos.length - 1];
const escala100k = (100000 / ultimo.n) ** 2;
const escala1m = (1000000 / ultimo.n) ** 2;
const estimado100k = ultimo.milisegundos * escala100k;
const estimado1m = ultimo.milisegundos * escala1m;

console.log(`Estimación 100.000: ${estimado100k.toFixed(2)} ms`);
console.log(`Estimación 1.000.000: ${estimado1m.toFixed(2)} ms`);

if (estimado100k < 120000) {
    const ventas100k = generarVentas(100000);
    console.time("recurrentes(100000)");
    recurrentes(ventas100k);
    console.timeEnd("recurrentes(100000)");
}
