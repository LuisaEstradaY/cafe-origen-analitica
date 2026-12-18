const productos = [
    { nombre: "Origen Huila 500 g", precio: 42000 },
    { nombre: "Origen Nariño 250 g", precio: 26000 },
    { nombre: "Prensa francesa", precio: 95000 },
    { nombre: "Origen Sierra 500 g", precio: 45000 },
    { nombre: "Molino manual", precio: 120000 }
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function enteroAleatorio(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

function elegirAleatorio(lista) {
    return lista[enteroAleatorio(0, lista.length - 1)];
}

function generarVentas(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("n debe ser un entero no negativo");
    }
    if (n === 0) return [];

    const maxClientes = Math.max(1, Math.floor(n / 3));
    const cantidadClientes = enteroAleatorio(1, maxClientes);
    const clientes = Array.from(
        { length: cantidadClientes },
        (_, indice) => `C${String(indice + 1).padStart(2, "0")}`
    );

    return Array.from({ length: n }, (_, indice) => {
        const producto = elegirAleatorio(productos);
        return {
            id: indice + 1,
            fecha: "2026-09-01",
            cliente: elegirAleatorio(clientes),
            producto: producto.nombre,
            ciudad: elegirAleatorio(ciudades),
            cantidad: enteroAleatorio(1, 5),
            precio: producto.precio
        };
    });
}

const contador = {
  operaciones: 0,
  comparaciones: 0
};

function totalVendido(ventas, contador) {
  let total = 0;

  for (let i = 0; i < ventas.length; i++) {
    contador.operaciones++; // Visitamos un elemento

    total += ventas[i].cantidad * ventas[i].precio;
  }

  return total;
}

function ventaMayor(ventas, contador) {
  if (ventas.length === 0) return null;

  let mayor = ventas[0];

  for (let i = 1; i < ventas.length; i++) {
    contador.operaciones++; // Visitamos un elemento

    contador.comparaciones++; // Comparamos dos ventas

    if (
      ventas[i].cantidad * ventas[i].precio >
      mayor.cantidad * mayor.precio
    ) {
      mayor = ventas[i];
    }
  }

  return mayor;
}

function totalPorCiudad(ventas, contador) {
  const resultados = {};

  for (let i = 0; i < ventas.length; i++) {
    contador.operaciones++; // Visitamos un elemento

    const ciudad = ventas[i].ciudad;
    contador.comparaciones++; // Comprobamos si la ciudad ya tiene un grupo

    if (!resultados[ciudad]) {
      resultados[ciudad] = 0;
    }

    resultados[ciudad] +=
      ventas[i].cantidad * ventas[i].precio;
  }

  return resultados;
}

function primeraVenta(ventas, contador) {
  contador.operaciones++;

  if (ventas.length === 0) {
    return null;
  }

  return ventas[0];
}

const totalVendidoInstrumentada = totalVendido;
const ventaMayorInstrumentada = ventaMayor;
const totalPorCiudadInstrumentada = totalPorCiudad;
const primeraVentaInstrumentada = primeraVenta;

module.exports = {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    generarVentas,
    primeraVenta,
    totalVendidoInstrumentada,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentada,
    primeraVentaInstrumentada,
    contador
};
