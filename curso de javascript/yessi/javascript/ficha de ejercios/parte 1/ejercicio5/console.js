// Boletin de notas
let nota = Number(prompt("Ingrese la nota del alumno: "));
if (nota > 10) {
    console.log("Nota no válida")
} else if (nota >= 9) {
    console.log("Sobresaliente");
} else if (nota >= 7) {
    console.log("Notable");
} else if (nota >= 5) {
    console.log("Aprobado");
} else if (nota >= 0) {
    console.log("Suspenso");
} else  {
    console.log("Nota no válida");
}