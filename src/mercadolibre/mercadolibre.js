// mercadoLibre.js - Módulos de Mercado Libre

// [TC-008, TC-009, TC-010, TC-011] Módulo: Registro de Domicilio
const registrarDomicilio = (datos) => {
    if (!datos.nombreApellido || datos.nombreApellido.trim() === "") {
        return { exito: false, mensaje: "debes ingresar nombre y apellido" };
    }
    if (!datos.telefono || datos.telefono.trim() === "") {
        return { exito: false, mensaje: "debes ingresar numero de teléfono" };
    }
    
    // TC-011: Validar si contiene espacios o caracteres no numéricos
    const tieneEspacios = datos.telefono.includes(" ");
    const esNumerico = /^\d+$/.test(datos.telefono);
    if (tieneEspacios || !esNumerico) {
        return { exito: false, mensaje: "ingresa un telefono (cod. area + numero, sin espacios)" };
    }

    // TC-008: Éxito redirige a Google Maps
    return { 
        exito: true, 
        mensaje: "Registro de domicilio exitoso", 
        urlRedireccion: "https://maps.google.com/?q=" + encodeURIComponent(datos.direccion) 
    };
};

// [TC-012, TC-013] Módulo: Catálogo
const filtrarCatalogo = (productos, criterios) => {
    return productos.filter(prod => {
        // TC-012: Descuento desde 50%
        if (criterios.descuentoMin !== undefined && prod.descuento < criterios.descuentoMin) {
            return false;
        }
        // TC-013: Rango de precios de 150 a 200
        if (criterios.precioMin !== undefined && prod.precio < criterios.precioMin) {
            return false;
        }
        if (criterios.precioMax !== undefined && prod.precio > criterios.precioMax) {
            return false;
        }
        return true;
    });
};

// [TC-014] Módulo: Registro de Tarjeta de Crédito
const registrarTarjeta = (tarjeta, listaNegraTarjetas) => {
    if (listaNegraTarjetas.includes(tarjeta.numero)) {
        return { exito: false, mensaje: "no puedes pagar con esta tarjeta" };
    }
    return { exito: true, mensaje: "Tarjeta registrada con éxito" };
};

module.exports = { registrarDomicilio, filtrarCatalogo, registrarTarjeta };