"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let costoPorHora = 5000;
let acumuladorIngresos = 0;
let contadorDescuentos = 0;
rl.question("Cuantos clientes va a registrar hoy? ", function (cantidadClientes) {
    cantidadClientes = parseInt(cantidadClientes);
    let i = 0;
    function registrarCliente() {
        if (i < cantidadClientes) {
            rl.question("Nombre del cliente: ", function (nombreCliente) {
                rl.question("Cantidad de horas alquiladas: ", function (horasAlquiler) {
                    horasAlquiler = parseFloat(horasAlquiler);
                    let costoTotal = horasAlquiler * costoPorHora;
                    let descuento = 0;
                    let mensajeDescuento = (horasAlquiler > 12) ? "CON DESCUENTO" : "SIN DESCUENTO";
                    if (horasAlquiler > 12) {
                        descuento = costoTotal * 0.30;
                        contadorDescuentos++;
                    }
                    let totalPagar = costoTotal - descuento;
                    acumuladorIngresos += totalPagar;
                    console.log("\n--- CLIENTE " + (i + 1) + ": " + nombreCliente + " ---");
                    console.log("Horas alquiladas: " + horasAlquiler);
                    console.log("Subtotal: $" + costoTotal.toLocaleString("es-CO"));
                    console.log("Descuento (30%): $" + descuento.toLocaleString("es-CO"));
                    console.log("Estado: " + mensajeDescuento);
                    console.log("Total a pagar: $" + totalPagar.toLocaleString("es-CO"));
                    console.log("-----------------------------------\n");
                    i++;
                    registrarCliente();
                });
            });
        }
        else {
            console.log("\n=== RESUMEN DEL DIA ===");
            console.log("Clientes atendidos: " + cantidadClientes);
            console.log("Ingreso total: $" + acumuladorIngresos.toLocaleString("es-CO"));
            console.log("Clientes con descuento: " + contadorDescuentos);
            rl.close();
        }
    }
    registrarCliente();
});
//# sourceMappingURL=Ejercicio1_lavanderia.js.map