const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendidoCiclo(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta); //suma el resultado de la funcion y lo guarda en la misma variable
    }
    return total;
}

console.log("Total completo:", totalVendidoCiclo(ventas));
console.log("Total una venta:", totalVendidoCiclo(unicaVenta));
console.log("Total vacío:", totalVendidoCiclo(ventaVacia));

function unidadesVendidasCiclo(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += venta.cantidad;
    }
    return total;
}

console.log(unidadesVendidasCiclo("Origen Huila 500 g")); 
console.log(unidadesVendidasCiclo("Prensa francesa"));    
console.log(unidadesVendidasCiclo("Molino manual"));     
console.log(unidadesVendidasCiclo("Producto inexistente"));

function ventaMayorCiclo(ventas) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) mayor = venta;
    }
    return mayor;
}

console.log("Mayor completo:", ventaMayorCiclo(ventas));
console.log("Mayor una venta:", ventaMayorCiclo(ventaUnica));
console.log("Mayor vacío:", ventaMayorCiclo(ventasVacias));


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

console.log("Promedio completo:", ticketPromedioCiclo(ventas));
console.log("Promedio una venta:", ticketPromedioCiclo(ventaUnica));
console.log("Promedio vacío:", ticketPromedioCiclo(ventasVacias));

function ventasPorCiudadCiclo(ventas, ciudad) {
    let total = 0;
    for (const venta of ventas) {
        if (normalizar(venta.ciudad) === normalizar(ciudad)) {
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

const unicaVenta = [ventas[0]];
const ventaVacia = [];

// TOTAL VENDIDO


// UNIDADES VENDIDAS
 

// VENTA MAYOR


// TICKET PROMEDIO


// VENTAS POR CIUDA
console.log("Ciudad completo:", ventasPorCiudadCiclo(ventas, "Medellín"));
console.log("Ciudad una venta:", ventasPorCiudadCiclo(ventaUnica, "Medellín"));
console.log("Ciudad vacío:", ventasPorCiudadCiclo(ventasVacias, "Medellín"));

const totalVendidoMetodo = (ventas) =>
    ventas.reduce((acc, venta) => acc + valorVenta(venta), 0);

const unidadesVendidasMetodo = (ventas) =>
    ventas.reduce((total, venta) => total + venta.cantidad, 0);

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
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
};

