const ventas = require("./datos");

console.log("Registros:", ventas.length);
console.log("Primero:", ventas[[0]]);
console.log("Último:", ventas[ventas.length - 1]);
console.log("Producto:", ventas [4].producto);
console.table(ventas);
