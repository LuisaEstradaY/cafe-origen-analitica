const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendidoCiclo(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
}

function unidadesVendidasCiclo(ventas) {
    let unidades = 0;
    for (const venta of ventas) {
        unidades += venta.cantidad;
    }
    return unidades;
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
    let ventasValidas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0 && venta.precio > 0) {
            total += valorVenta(venta);
            ventasValidas++;
        }
    }
    return ventasValidas === 0 ? 0 : total / ventasValidas;
}

function ventasPorCiudadCiclo(ventas, ciudad) {
    let total = 0;
    const ciudadBuscada = normalizar(ciudad);
    for (const venta of ventas) {
        if (normalizar(venta.ciudad) === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

module.exports = {
    valorVenta,
    totalVendido: totalVendidoCiclo,
    totalVendidoCiclo,
    unidadesVendidas: unidadesVendidasCiclo,
    unidadesVendidasCiclo,
    ventaMayor: ventaMayorCiclo,
    ventaMayorCiclo,
    ticketPromedio: ticketPromedioCiclo,
    ticketPromedioCiclo,
    ventasPorCiudad: ventasPorCiudadCiclo,
    ventasPorCiudadCiclo
};