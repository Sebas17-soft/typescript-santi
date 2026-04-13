"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline-sync");
let cantidadPersonas = parseInt(readline.question("Cuantas personas va a registrar? "));
let salarioMinimo = 1300000;
let contBeneficiarios60_80 = 0;
let contBeneficiariosMayor80 = 0;
let contNoAplica = 0;
let presupuestoTotal = 0;
for (let i = 1; i <= cantidadPersonas; i++) {
    console.log("\n--- PERSONA " + i + " ---");
    let nombre = readline.question("Nombre completo: ");
    let edad = parseInt(readline.question("Edad: "));
    let porcentaje = 0;
    let subsidio = 0;
    let categoria = "";
    if (edad >= 60 && edad <= 80) {
        porcentaje = 12;
        subsidio = salarioMinimo * 0.12;
        categoria = (edad > 80) ? "Adulto Mayor Senior" : "Adulto Mayor";
        contBeneficiarios60_80++;
        presupuestoTotal += subsidio;
        console.log("Edad: " + edad + " anos");
        console.log("Categoria: " + categoria);
        console.log("Subsidio (12%): $" + subsidio.toLocaleString("es-CO"));
    }
    else if (edad > 80) {
        porcentaje = 15;
        subsidio = salarioMinimo * 0.15;
        categoria = (edad > 80) ? "Adulto Mayor Senior" : "Adulto Mayor";
        contBeneficiariosMayor80++;
        presupuestoTotal += subsidio;
        console.log("Edad: " + edad + " anos");
        console.log("Categoria: " + categoria);
        console.log("Subsidio (15%): $" + subsidio.toLocaleString("es-CO"));
    }
    else {
        contNoAplica++;
        console.log("Edad: " + edad + " anos");
        console.log("No aplica al programa de subsidio.");
    }
}
let totalBeneficiarios = contBeneficiarios60_80 + contBeneficiariosMayor80;
console.log("\n=== INFORME ALCALDIA DE ARMENIA ===");
console.log("Total registrados: " + cantidadPersonas);
console.log("Beneficiarios (60-80 anos): " + contBeneficiarios60_80);
console.log("Beneficiarios (>80 anos): " + contBeneficiariosMayor80);
console.log("No aplican: " + contNoAplica);
console.log("Total beneficiarios: " + totalBeneficiarios);
console.log("PRESUPUESTO TOTAL: $" + presupuestoTotal.toLocaleString("es-CO"));
//# sourceMappingURL=Ejercicio3_alcaldias.js.map