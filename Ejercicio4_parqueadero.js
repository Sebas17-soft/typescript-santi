"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline-sync");
let opcionMenu = 0;
let contMotos = 0;
let contCarros = 0;
let contCamionetas = 0;
let ingresoTotal = 0;
let sumaHoras = 0;
let totalVehiculos = 0;
while (opcionMenu !== 2) {
    console.log("\n====== PARQUIFACIL ======");
    console.log("1. Registrar vehiculo");
    console.log("2. Cerrar jornada");
    opcionMenu = parseInt(readline.question("Seleccione una opcion: "));
    if (opcionMenu === 1) {
        let tipoVehiculo = parseInt(readline.question("Tipo (1=Moto, 2=Carro, 3=Camioneta): "));
        let horasPermanencia = parseFloat(readline.question("Horas de permanencia: "));
        let tarifaHora = 0;
        let tipoTexto = "";
        if (tipoVehiculo === 1) {
            tarifaHora = 2000;
            tipoTexto = "Moto";
            contMotos++;
        }
        else if (tipoVehiculo === 2) {
            tarifaHora = 4000;
            tipoTexto = "Carro";
            contCarros++;
        }
        else if (tipoVehiculo === 3) {
            tarifaHora = 6000;
            tipoTexto = "Camioneta/SUV";
            contCamionetas++;
        }
        else {
            console.log("Tipo de vehiculo no valido");
            continue;
        }
        let costoTotal = tarifaHora * horasPermanencia;
        let descuento = 0;
        if (horasPermanencia > 8) {
            descuento = costoTotal * 0.20;
        }
        let totalPagar = costoTotal - descuento;
        let tipoTarifa = (horasPermanencia > 8)
            ? "TARIFA DIA COMPLETO (20% desc.)"
            : "TARIFA POR HORAS";
        ingresoTotal += totalPagar;
        sumaHoras += horasPermanencia;
        totalVehiculos++;
        console.log("\n--- VEHICULO REGISTRADO ---");
        console.log("Tipo: " + tipoTexto);
        console.log("Horas: " + horasPermanencia);
        console.log("Subtotal: $" + costoTotal.toLocaleString("es-CO"));
        console.log("Descuento: $" + descuento.toLocaleString("es-CO"));
        console.log("Tarifa aplicada: " + tipoTarifa);
        console.log("Total a pagar: $" + totalPagar.toLocaleString("es-CO"));
    }
    else if (opcionMenu === 2) {
        let promedioHoras = totalVehiculos > 0
            ? (sumaHoras / totalVehiculos).toFixed(2)
            : 0;
        console.log("\n=== CIERRE DE JORNADA ===");
        console.log("Motos: " + contMotos);
        console.log("Carros: " + contCarros);
        console.log("Camionetas: " + contCamionetas);
        console.log("Total vehiculos: " + totalVehiculos);
        console.log("Ingreso total: $" + ingresoTotal.toLocaleString("es-CO"));
        console.log("Promedio permanencia: " + promedioHoras + " horas");
    }
    else {
        console.log("Opcion no valida");
    }
}
//# sourceMappingURL=Ejercicio4_parqueadero.js.map