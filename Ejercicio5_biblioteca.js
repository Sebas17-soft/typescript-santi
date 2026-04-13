"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline-sync");
let cantidadUsuarios = parseInt(readline.question("Cuantos usuarios realizan devolucion hoy? "));
let multaDiaria = 1500;
let multaAdicional = 10000;
let totalMultas = 0;
let totalLibros = 0;
let librosConRetraso = 0;
let librosPuntuales = 0;
for (let i = 1; i <= cantidadUsuarios; i++) {
    console.log("\n--- USUARIO " + i + " ---");
    let nombreUsuario = readline.question("Nombre: ");
    let cantidadLibros = parseInt(readline.question("Cantidad de libros (maximo 3): "));
    while (cantidadLibros < 1 || cantidadLibros > 3) {
        cantidadLibros = parseInt(readline.question("Error. Ingrese entre 1 y 3 libros: "));
    }
    let multaUsuario = 0;
    for (let j = 1; j <= cantidadLibros; j++) {
        console.log("\nLibro " + j);
        let diasPrestamo = parseInt(readline.question("Dias que tuvo el libro: "));
        let diasRetraso = 0;
        let multaLibro = 0;
        if (diasPrestamo > 7) {
            diasRetraso = diasPrestamo - 7;
        }
        if (diasRetraso === 0) {
            multaLibro = 0;
            librosPuntuales++;
        }
        else if (diasRetraso <= 15) {
            multaLibro = diasRetraso * multaDiaria;
            librosConRetraso++;
        }
        else {
            multaLibro = (diasRetraso * multaDiaria) + multaAdicional;
            librosConRetraso++;
        }
        console.log("Dias prestamo: " + diasPrestamo);
        console.log("Dias retraso: " + diasRetraso);
        console.log("Multa libro: $" + multaLibro.toLocaleString("es-CO"));
        multaUsuario += multaLibro;
        totalLibros++;
    }
    let estadoUsuario = (multaUsuario === 0)
        ? "PUNTUAL"
        : "CON RETRASO";
    console.log("\nLibros devueltos: " + cantidadLibros);
    console.log("Multa total usuario: $" + multaUsuario.toLocaleString("es-CO"));
    console.log("Estado: " + estadoUsuario);
    totalMultas += multaUsuario;
}
console.log("\n=== RESUMEN BIBLIOTECH ===");
console.log("Usuarios atendidos: " + cantidadUsuarios);
console.log("Total libros: " + totalLibros);
console.log("Libros puntuales: " + librosPuntuales);
console.log("Libros con retraso: " + librosConRetraso);
console.log("MULTAS RECAUDADAS: $" + totalMultas.toLocaleString("es-CO"));
//# sourceMappingURL=Ejercicio5_biblioteca.js.map