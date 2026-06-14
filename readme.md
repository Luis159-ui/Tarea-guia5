# Tarea Laboratorio 05: Implementación de Validaciones con TDD

## I. ANÁLISIS DEL SISTEMA

### Sistema Real Seleccionado: Mercado Libre

**Descripción General:**
Se analiza la plataforma de e-commerce **Mercado Libre**, enfocándose en tres procesos críticos del flujo de compra:

1. **Registro de Domicilio**: Validación de datos de entrega del cliente
2. **Filtrado de Catálogo**: Búsqueda y filtrado de productos con criterios específicos
3. **Registro de Tarjeta de Crédito**: Validación de métodos de pago

---

## II. REQUISITOS

### Stack Tecnológico
- **Lenguaje**: JavaScript (Node.js)
- **Framework de Testing**: Jest 30.4.2
- **Scripts disponibles**:
  - `npm test`: Ejecutar todas las pruebas
  - `npm run test:watch`: Modo vigilancia
  - `npm run test:coverage`: Reporte de cobertura

### Requisitos Mínimos Cumplidos
✅ **7 casos de prueba implementados** (TC-008 al TC-014)  
✅ **Escenarios exitosos**: TC-008, TC-012, TC-013  
✅ **Validaciones de campos obligatorios**: TC-009, TC-010  
✅ **Formatos inválidos**: TC-011  
✅ **Restricciones de negocio**: TC-012, TC-013, TC-014  
✅ **Manejo de errores**: Todos los casos con validaciones

---

## III. APLICACIÓN DEL CICLO TDD (Test Driven Development)

### Fase 1: RED ❌ (Escribir pruebas que fallen)

Se escribieron primero todos los casos de prueba especificando el comportamiento esperado sin implementación:

```javascript
// Ejemplo: Caso de prueba TC-008 (Registro exitoso)
test("TC-008: Registro de domicilio exitoso redirige a un google maps", () => {
    const domicilioValido = {
        nombreApellido: "Carlos Mendoza",
        telefono: "51966123456",
        direccion: "Jr. Asamblea 123, Ayacucho"
    };
    const resultado = registrarDomicilio(domicilioValido);
    expect(resultado.exito).toBe(true);
    expect(resultado.urlRedireccion).toContain("https://maps.google.com");
});
```

**Resultado inicial**: ❌ TODAS LAS PRUEBAS FALLABAN

---

### Fase 2: GREEN ✅ (Implementar código mínimo)

Se implementó el código necesario para que todas las pruebas pasen:

#### **Módulo 1: Registro de Domicilio**

```javascript
const registrarDomicilio = (datos) => {
    // Validación 1: Nombre obligatorio
    if (!datos.nombreApellido || datos.nombreApellido.trim() === "") {
        return { exito: false, mensaje: "debes ingresar nombre y apellido" };
    }
    
    // Validación 2: Teléfono obligatorio
    if (!datos.telefono || datos.telefono.trim() === "") {
        return { exito: false, mensaje: "debes ingresar numero de teléfono" };
    }
    
    // Validación 3: Formato de teléfono (sin espacios, solo dígitos)
    const tieneEspacios = datos.telefono.includes(" ");
    const esNumerico = /^\d+$/.test(datos.telefono);
    if (tieneEspacios || !esNumerico) {
        return { exito: false, mensaje: "ingresa un telefono (cod. area + numero, sin espacios)" };
    }

    // Éxito: Retorna redirección a Google Maps
    return { 
        exito: true, 
        mensaje: "Registro de domicilio exitoso", 
        urlRedireccion: "https://maps.google.com/?q=" + encodeURIComponent(datos.direccion) 
    };
};
```

#### **Módulo 2: Filtrado de Catálogo**

```javascript
const filtrarCatalogo = (productos, criterios) => {
    return productos.filter(prod => {
        // Filtro 1: Descuento mínimo (análisis de límite: >= 50%)
        if (criterios.descuentoMin !== undefined && prod.descuento < criterios.descuentoMin) {
            return false;
        }
        
        // Filtro 2: Rango de precios (análisis de límite: 150-200)
        if (criterios.precioMin !== undefined && prod.precio < criterios.precioMin) {
            return false;
        }
        if (criterios.precioMax !== undefined && prod.precio > criterios.precioMax) {
            return false;
        }
        
        return true;
    });
};
```

#### **Módulo 3: Registro de Tarjeta de Crédito**

```javascript
const registrarTarjeta = (tarjeta, listaNegraTarjetas) => {
    // Validación: Tarjeta en lista negra
    if (listaNegraTarjetas.includes(tarjeta.numero)) {
        return { exito: false, mensaje: "no puedes pagar con esta tarjeta" };
    }
    
    return { exito: true, mensaje: "Tarjeta registrada con éxito" };
};
```

**Resultado**: ✅ TODAS LAS PRUEBAS PASAN

---

### Fase 3: REFACTOR 🔄 (Mejora sin cambiar comportamiento)

#### Mejoras de Calidad Implementadas:

1. **Organización de código**: Módulos separados por funcionalidad
2. **Comentarios explicativos**: Cada función tiene su propósito documentado
3. **Validaciones robustas**: Uso de expresiones regulares y validaciones trim()
4. **Estructura consistente**: Respuestas uniformes con propiedades `exito`, `mensaje`
5. **Identificación de casos**: Comentarios [TC-XXX] vinculan pruebas con implementación

---

## IV. CASOS DE PRUEBA DETALLADOS

### Módulo 1: Registro de Domicilio

| TC | Descripción | Entrada | Resultado | Tipo |
|---|---|---|---|---|
| **TC-008** | Registro exitoso redirige a Google Maps | Datos válidos completos | `{ exito: true, urlRedireccion: "https://maps.google.com/..." }` | ✅ Exitoso |
| **TC-009** | Teléfono vacío genera error | Teléfono: `""` | `{ exito: false, mensaje: "debes ingresar numero de teléfono" }` | ❌ Validación |
| **TC-010** | Nombre vacío genera error | Nombre: `""` | `{ exito: false, mensaje: "debes ingresar nombre y apellido" }` | ❌ Validación |
| **TC-011** | Teléfono con espacios es rechazado | Teléfono: `"51 966 123 456"` | `{ exito: false, mensaje: "ingresa un telefono (cod. area + numero, sin espacios)" }` | ❌ Formato |

### Módulo 2: Filtrado de Catálogo

| TC | Descripción | Entrada | Resultado | Tipo |
|---|---|---|---|---|
| **TC-012** | Filtro de descuento >= 50% (límite inferior) | 4 productos, descuentoMin: 50 | Array con 2 productos (55%, 50%) | ✅ Restricción |
| **TC-013** | Filtro de rango de precios 150-200 (límite) | 4 productos, precioMin: 150, precioMax: 200 | Array con 2 productos ($160, $190) | ✅ Restricción |

### Módulo 3: Registro de Tarjeta

| TC | Descripción | Entrada | Resultado | Tipo |
|---|---|---|---|---|
| **TC-014** | Tarjeta en lista negra es rechazada | Tarjeta: "4557123456789012" en lista negra | `{ exito: false, mensaje: "no puedes pagar con esta tarjeta" }` | ❌ Restricción |

---

## V. VALIDACIONES IMPLEMENTADAS

### Validaciones por Tipo

#### 1. **Campos Obligatorios**
- ✅ Nombre y apellido no vacío
- ✅ Número de teléfono no vacío
- ✅ Validación con `.trim()` para espacios en blanco

#### 2. **Validaciones de Formato**
- ✅ Teléfono: solo dígitos, sin espacios
- ✅ Expresión regular: `/^\d+$/`
- ✅ Detección de espacios y caracteres no numéricos

#### 3. **Análisis de Límites**
- ✅ Descuento >= 50% (frontera inclusiva)
- ✅ Rango de precios 150-200 (límites inclusivos)
- ✅ Casos fronterizos: exactamente 50% y exactamente $150/$200

#### 4. **Restricciones de Negocio**
- ✅ Tarjetas en lista negra rechazadas
- ✅ Validación de métodos de pago bloqueados

#### 5. **Manejo de Errores**
- ✅ Mensajes claros y descriptivos
- ✅ Estructura consistente de respuesta
- ✅ Estados booleanos (`exito`) para control de flujo

---

## VI. RESULTADOS Y COBERTURA

### Ejecución de Pruebas

```bash
$ npm test

PASS  src/test/mercadolibre.test.js
  Pruebas Unitarias Mercado Libre - Tarea Lab 05
    Módulo: Registro de Domicilio
      ✓ TC-008: Registro de domicilio exitoso redirige a un google maps
      ✓ TC-009: Número de teléfono incorrecto (vacío) devuelve mensaje esperado
      ✓ TC-010: Nombre y apellido incorrecto (vacío) devuelve mensaje esperado
      ✓ TC-011: Formato incorrecto con espacios (Edge case) devuelve mensaje instructivo
    Módulo: Catálogo
      ✓ TC-012: Muestra los productos filtrados con descuento desde 50%
      ✓ TC-013: Muestra los productos filtrados con rango de precios de 150 a 200
    Módulo: Registro de Tarjeta de Crédito
      ✓ TC-014: Registro rechazado devuelve mensaje 'no puedes pagar con esta tarjeta'

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

### Cobertura de Escenarios

- **Casos Exitosos**: 3 pruebas (TC-008, TC-012, TC-013)
- **Validaciones**: 4 pruebas (TC-009, TC-010, TC-011, TC-014)
- **Tipos de Error**: Campos obligatorios, formato, restricciones de negocio
- **Análisis de Límites**: Casos fronterizos validados

---

## VII. ESTRUCTURA DEL PROYECTO

```
Tarea-guia5/
├── package.json                    # Dependencias y scripts
├── readme.md                       # Este archivo
└── src/
    ├── mercadolibre/
    │   └── mercadolibre.js        # Implementación de módulos
    └── test/
        └── mercadolibre.test.js   # Casos de prueba (7 tests)
```

---

## VIII. CONCLUSIONES DEL CICLO TDD

### Beneficios Observados

1. **Claridad de requisitos**: Las pruebas definieron exactamente qué se necesitaba
2. **Código confiable**: Cada función está respaldada por pruebas
3. **Mantenibilidad**: Cambios futuros pueden validarse contra estas pruebas
4. **Documentación viva**: Los tests son documentación ejecutable
5. **Deuda técnica reducida**: No se desarrolló más de lo necesario

### Ciclo Completado Exitosamente

- 🔴 **RED**: Pruebas fallaban sin implementación
- 🟢 **GREEN**: Código mínimo implementado para pasar pruebas
- 🔵 **REFACTOR**: Mejoras sin cambiar comportamiento validado

### Próximas Mejoras Potenciales

- Validación de formato de tarjeta (Luhn algorithm)
- Integración con APIs reales de MercadoLibre
- Pruebas de integración end-to-end
- Mayor cobertura de edge cases
- Validación de dirección y geocodificación

---

**Autor**: Luis / Tarea Guía 5  
**Fecha**: 2026  
**Estado**: ✅ Completado - Todas las pruebas pasan
