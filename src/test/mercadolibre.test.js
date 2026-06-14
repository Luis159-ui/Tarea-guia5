const { registrarDomicilio, filtrarCatalogo, registrarTarjeta } = require("../mercadolibre/mercadolibre");

describe("Pruebas Unitarias Mercado Libre - Tarea Lab 05", () => {

    // ==========================================
    // MÓDULO: REGISTRO DE DOMICILIO
    // ==========================================

    test("TC-008: Registro de domicilio exitoso redirige a un google maps", () => {
        // ARRANGE (Preparar)
        const domicilioValido = {
            nombreApellido: "Carlos Mendoza",
            telefono: "51966123456",
            direccion: "Jr. Asamblea 123, Ayacucho"
        };

        // ACT (Actuar)
        const resultado = registrarDomicilio(domicilioValido);

        // ASSERT (Verificar)
        expect(resultado.exito).toBe(true);
        expect(resultado.urlRedireccion).toContain("https://maps.google.com");
    });

    test("TC-009: Número de teléfono incorrecto (vacío) devuelve mensaje esperado", () => {
        // ARRANGE
        const domicilioSinTelefono = {
            nombreApellido: "Carlos Mendoza",
            telefono: "",
            direccion: "Jr. Asamblea 123"
        };

        // ACT
        const resultado = registrarDomicilio(domicilioSinTelefono);

        // ASSERT
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("debes ingresar numero de teléfono");
    });

    test("TC-010: Nombre y apellido incorrecto (vacío) devuelve mensaje esperado", () => {
        // ARRANGE
        const domicilioSinNombre = {
            nombreApellido: "",
            telefono: "51966123456",
            direccion: "Jr. Asamblea 123"
        };

        // ACT
        const resultado = registrarDomicilio(domicilioSinNombre);

        // ASSERT
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("debes ingresar nombre y apellido");
    });

    test("TC-011: Formato incorrecto con espacios (Edge case) devuelve mensaje instructivo", () => {
        // ARRANGE
        const domicilioTelefonoConEspacios = {
            nombreApellido: "Carlos Mendoza",
            telefono: "51 966 123 456", // Tiene espacios
            direccion: "Jr. Asamblea 123"
        };

        // ACT
        const resultado = registrarDomicilio(domicilioTelefonoConEspacios);

        // ASSERT
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("ingresa un telefono (cod. area + numero, sin espacios)");
    });

    // ==========================================
    // MÓDULO: CATÁLOGO
    // ==========================================

    // Mock del catálogo base para los análisis de límites
    const listaProductosMock = [
        { id: 1, nombre: "Audífonos Gamer", precio: 160, descuento: 55 },
        { id: 2, nombre: "Mouse Inalámbrico", precio: 80, descuento: 20 },
        { id: 3, nombre: "Teclado Mecánico", precio: 190, descuento: 50 },
        { id: 4, nombre: "Soporte Laptop", precio: 220, descuento: 10 }
    ];

    test("TC-012: Muestra los productos filtrados con descuento desde 50% (Análisis de límite)", () => {
        // ARRANGE
        const filtroDescuento = { descuentoMin: 50 };

        // ACT
        const resultadoFiltrado = filtrarCatalogo(listaProductosMock, filtroDescuento);

        // ASSERT
        // Deben incluirse el Audífono (55%) y el Teclado (50%). Total = 2 productos
        expect(resultadoFiltrado.length).toBe(2);
        expect(resultadoFiltrado[0].descuento).toBeGreaterThanOrEqual(50);
        expect(resultadoFiltrado[1].descuento).toBeGreaterThanOrEqual(50);
    });

    test("TC-013: Muestra los productos filtrados con rango de precios de 150 a 200 (Análisis de límite)", () => {
        // ARRANGE
        const filtroPrecioRange = { precioMin: 150, precioMax: 200 };

        // ACT
        const resultadoFiltrado = filtrarCatalogo(listaProductosMock, filtroPrecioRange);

        // ASSERT
        // Deben calificar: Audífonos (160) y Teclado (190). Total = 2 productos
        expect(resultadoFiltrado.length).toBe(2);
        expect(resultadoFiltrado[0].precio).toBe(160);
        expect(resultadoFiltrado[1].precio).toBe(190);
    });

    // ==========================================
    // MÓDULO: REGISTRO DE TARJETA DE CRÉDITO
    // ==========================================

    test("TC-014: Registro rechazado devuelve mensaje 'no puedes pagar con esta tarjeta'", () => {
        // ARRANGE
        const tarjetaInvalida = { numero: "4557123456789012", ccv: "123" };
        const listaNegraSimulada = ["4557123456789012"]; // Tarjeta bloqueada en el sistema

        // ACT
        const resultado = registrarTarjeta(tarjetaInvalida, listaNegraSimulada);

        // ASSERT
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("no puedes pagar con esta tarjeta");
    });
});
