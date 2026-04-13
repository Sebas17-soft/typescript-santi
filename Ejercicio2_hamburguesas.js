"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline-sync");
let opcion;
let cantidadCombo;
let precioCombo = 0;
let subtotal = 0;
let totalCuenta = 0;
let totalCombos = 0;
let contadorCombo1 = 0;
let contadorCombo2 = 0;
let contadorCombo3 = 0;
do {
    console.log("\n====== BURGER PALACE ======");
    console.log("1. Clasica — $15.000");
    console.log("2. Doble Poder — $22.000");
    console.log("3. Mega Fest — $35.000");
    console.log("4. Finalizar pedido");
    opcion = parseInt(readline.question("Seleccione combo: "));
    if (opcion >= 1 && opcion <= 3) {
        if (opcion === 1) {
            precioCombo = 15000;
        }
        else if (opcion === 2) {
            precioCombo = 22000;
        }
        else {
            precioCombo = 35000;
        }
        cantidadCombo = parseInt(readline.question("Cantidad: "));
        subtotal = precioCombo * cantidadCombo;
        totalCuenta += subtotal;
        totalCombos += cantidadCombo;
        if (opcion === 1) {
            contadorCombo1 += cantidadCombo;
        }
        else if (opcion === 2) {
            contadorCombo2 += cantidadCombo;
        }
        else {
            contadorCombo3 += cantidadCombo;
        }
        console.log("Subtotal: $" + subtotal.toLocaleString("es-CO"));
        console.log("Total acumulado: $" + totalCuenta.toLocaleString("es-CO"));
    }
    else if (opcion === 4) {
        console.log("\n=== CUENTA FINAL ===");
        console.log("Combos Clasica: " + contadorCombo1);
        console.log("Combos Doble Poder: " + contadorCombo2);
        console.log("Combos Mega Fest: " + contadorCombo3);
        console.log("Total combos: " + totalCombos);
        console.log("TOTAL A PAGAR: $" + totalCuenta.toLocaleString("es-CO"));
    }
    else {
        console.log("Opcion no valida");
    }
} while (opcion !== 4);
//# sourceMappingURL=Ejercicio2_hamburguesas.js.map