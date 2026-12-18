const { spawnSync } = require("node:child_process");
const path = require("node:path");

const versiones = [
    ["v0.1", path.join(__dirname, "reporteV01.js")],
    ["v1.0", path.join(__dirname, "reporte.js")]
];
const resultados = [];
const repeticiones = 5;

for (const n of [10000, 100000]) {
    for (const [version, archivo] of versiones) {
        const muestras = [];
        for (let repeticion = 0; repeticion < repeticiones; repeticion++) {
            const inicio = process.hrtime.bigint();
            const resultado = spawnSync(process.execPath, [archivo, String(n)], {
                encoding: "utf8"
            });
            const milisegundos =
                Number(process.hrtime.bigint() - inicio) / 1_000_000;
            if (resultado.error) throw resultado.error;
            if (resultado.status !== 0) {
                throw new Error(resultado.stderr || `${version} terminó con error`);
            }
            muestras.push(milisegundos);
        }
        muestras.sort((a, b) => a - b);
        resultados.push({
            n,
            version,
            medianaMs: Number(muestras[Math.floor(muestras.length / 2)].toFixed(2))
        });
    }
}

console.table(resultados);
