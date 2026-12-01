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

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();
    for (const venta of ventas) {
        const cantidad = compras.has(venta.cliente)
            ? compras.get(venta.cliente) + 1
            : 1;
        compras.set(venta.cliente, cantidad);
    }
    return compras;
}

function clientesRecurrentesMap(ventas) {
    return [...comprasPorCliente(ventas)]
        .filter(([, cantidad]) => cantidad > 1)
        .map(([cliente]) => cliente);
}

function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const productosPorPrecio = new Map();
    for (const producto of catalogo) {
        const complemento = valor - producto.precio;
        if (productosPorPrecio.has(complemento)) {
            return [productosPorPrecio.get(complemento), producto];
        }
        productosPorPrecio.set(producto.precio, producto);
    }
    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const frecuenciasPorCiudad = new Map();

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim();
        const claveCiudad = normalizar(ciudad);
        if (!frecuenciasPorCiudad.has(claveCiudad)) {
            frecuenciasPorCiudad.set(claveCiudad, {
                ciudad,
                frecuencias: new Map()
            });
        }
        const frecuencias = frecuenciasPorCiudad.get(claveCiudad).frecuencias;
        frecuencias.set(
            venta.producto,
            (frecuencias.get(venta.producto) ?? 0) + 1
        );
    }

    return [...frecuenciasPorCiudad.values()].map(({ ciudad, frecuencias }) => {
        let productoEstrella = null;
        let frecuenciaMaxima = 0;
        for (const [producto, frecuencia] of frecuencias) {
            if (frecuencia > frecuenciaMaxima) {
                productoEstrella = producto;
                frecuenciaMaxima = frecuencia;
            }
        }
        return { ciudad, producto: productoEstrella, frecuencia: frecuenciaMaxima };
    });
}

function primerClienteUnico(ventas) {
    const compras = new Map();
    for (const venta of ventas) {
        compras.set(venta.cliente, (compras.get(venta.cliente) ?? 0) + 1);
    }

    for (const venta of ventas) {
        if (compras.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }
    return null;
}

function mejorSemanaBruta(dias, k) {
    if (!Number.isInteger(k) || k <= 0) {
        throw new RangeError("k debe ser un entero positivo");
    }
    if (k > dias.length) return null;

    let mejor = null;
    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let total = 0;
        for (let desplazamiento = 0; desplazamiento < k; desplazamiento++) {
            total += dias[inicio + desplazamiento];
        }
        if (mejor === null || total > mejor.total) {
            mejor = { total, diaInicio: inicio + 1 };
        }
    }
    return mejor;
}

function mejorSemana(dias, k) {
    if (!Number.isInteger(k) || k <= 0) {
        throw new RangeError("k debe ser un entero positivo");
    }
    if (k > dias.length) return null;

    let total = 0;
    for (let indice = 0; indice < k; indice++) {
        total += dias[indice];
    }

    let mejor = { total, diaInicio: 1 };
    for (let indice = k; indice < dias.length; indice++) {
        total += dias[indice] - dias[indice - k];
        if (total > mejor.total) {
            mejor = { total, diaInicio: indice - k + 2 };
        }
    }
    return mejor;
}

function parMasCercano(catalogo, presupuesto) {
    const productosOrdenados = [...catalogo].sort((a, b) => a.precio - b.precio);
    let izquierda = 0;
    let derecha = productosOrdenados.length - 1;
    let mejorSuma = -Infinity;
    let mejorPar = null;

    while (izquierda < derecha) {
        const suma = productosOrdenados[izquierda].precio +
            productosOrdenados[derecha].precio;
        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [productosOrdenados[izquierda], productosOrdenados[derecha]];
            }
            izquierda++;
        } else {
            derecha--;
        }
    }
    return mejorPar;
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
    recurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};

