const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendidoCiclo(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta); //suma el resultado de la funcion y lo guarda en la misma variable
    }
    return total;
}

function unidadesVendidasCiclo(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += venta.cantidad;
    }
    return total;
}

function ventaMayorCiclo(ventas) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) mayor = venta;
    }
    return mayor;
}

function ticketPromedioCiclo(ventas) {
    let total = 0;
    let cantidadVentas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0 && venta.precio > 0) {
            total += valorVenta(venta);
            cantidadVentas++;
        }
    }
    return cantidadVentas === 0 ? 0 : total / cantidadVentas;
}

function ventasPorCiudadCiclo(ventas, ciudad) {
    let total = 0;
    for (const venta of ventas) {
        if (normalizar(venta.ciudad) === normalizar(ciudad)) {
            total += valorVenta(venta);
        }
    }
    return total;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = normalizar(ciudad);
    return ventas
        .map((venta) => ({
            ciudad: normalizar(venta.ciudad),
            valor: valorVenta(venta)
        }))
        .filter((venta) => venta.ciudad === ciudadNormalizada)
        .map((venta) => venta.valor)
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = normalizar(ciudad);
    let total = 0;

    for (const venta of ventas) {
        if (normalizar(venta.ciudad) === ciudadNormalizada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalPorCiudad(ventas) {
    const grupos = new Map();
    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim();
        const clave = normalizar(ciudad);
        const grupo = grupos.get(clave);
        if (grupo) {
            grupo.total += valorVenta(venta);
        } else {
            grupos.set(clave, { ciudad, total: valorVenta(venta) });
        }
    }
    return Object.fromEntries(
        [...grupos.values()].map(({ ciudad, total }) => [ciudad, total])
    );
}

function unidadesPorProducto(ventas) {
    const unidades = new Map();
    for (const venta of ventas) {
        unidades.set(
            venta.producto,
            (unidades.get(venta.producto) ?? 0) + venta.cantidad
        );
    }
    return Object.fromEntries(unidades);
}

function topProductosPorValor(ventas, k) {
    const totales = new Map();
    for (const venta of ventas) {
        totales.set(
            venta.producto,
            (totales.get(venta.producto) ?? 0) + valorVenta(venta)
        );
    }
    return [...totales.entries()]
        .map(([producto, total]) => ({ producto, total }))
        .sort((a, b) => b.total - a.total)
        .slice(0, Number.isFinite(k) ? Math.max(0, Math.floor(k)) : 0);
}

const totalVendidoMetodo = (ventas) =>
    ventas.reduce((acc, venta) => acc + valorVenta(venta), 0);

const unidadesVendidasMetodo = (ventas) =>
    ventas.reduce((total, venta) => total + venta.cantidad, 0);

const ventaMayorMetodo = (ventas) =>
    ventas.reduce(
        (mayor, venta) =>
            mayor === null || valorVenta(venta) > valorVenta(mayor)
                ? venta
                : mayor,
        null
    );

const ticketPromedioMetodo = (ventas) => {
    const ventasValidas = ventas.filter(
        (venta) => venta.cantidad > 0 && venta.precio > 0
    );
    const total = ventasValidas.reduce(
        (acumulado, venta) => acumulado + valorVenta(venta),
        0
    );
    return ventasValidas.length === 0 ? 0 : total / ventasValidas.length;
};

const ventasPorCiudadMetodo = (ventas, ciudad) =>
    ventas
        .filter((venta) => normalizar(venta.ciudad) === normalizar(ciudad))
        .reduce((total, venta) => total + valorVenta(venta), 0);

const ventasDelDia = (ventas, fecha) =>
    ventas.filter((venta) => venta.fecha === fecha);

function recurrentes(ventas) {
    const vistos = [];
    const clientesRecurrentes = [];

    for (const venta of ventas) {
        if (!vistos.includes(venta.cliente)) {
            vistos.push(venta.cliente);
        } else if (!clientesRecurrentes.includes(venta.cliente)) {
            clientesRecurrentes.push(venta.cliente);
        }
    }

    return clientesRecurrentes;
}

//Exportar funciones
module.exports = {
    totalVendido: totalVendidoCiclo,
    totalVendidoCiclo,
    totalVendidoMetodo,
    unidadesVendidas: unidadesVendidasCiclo,
    unidadesVendidasCiclo,
    unidadesVendidasMetodo,
    ventaMayor: ventaMayorCiclo,
    ventaMayorCiclo,
    ventaMayorMetodo,
    ticketPromedio: ticketPromedioCiclo,
    ticketPromedioCiclo,
    ticketPromedioMetodo,
    ventasPorCiudad: ventasPorCiudadCiclo,
    ventasPorCiudadCiclo,
    ventasPorCiudadMetodo,
    ventasDelDia,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    recurrentes
};

