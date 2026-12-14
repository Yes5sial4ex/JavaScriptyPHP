// Ejercicio 25: Escribe un programa que pida al usuario un número y determine si es positivo, negativo o cero.
let numero = prompt("dame un numero");
if (numero > 0) {
    console.log("El numero es positivo");
} else if (numero < 0) {
    console.log("El numero es negativo");
} else {
    console.log("El numero es cero");
}
//Ejercicio 2: ¿En qué estación del año está el mes que ingresaste?
let mes =(prompt("dame un mes (1-12)"));
if (mes >= 1 && mes <= 3) {
    console.log("Invierno");
} else if (mes >= 4 && mes <= 6) {
    console.log("Primavera");
} else if (mes >= 7 && mes <= 9) {
    console.log("Verano");
} else if (mes >= 10 && mes <= 12) {
    console.log("Otoño");
} else {
    console.log("Mes no válido");
}
//Ejercicio 3: ¿Qué día de la semana es?
let dia = prompt("dame un dia de la semana (1-7)");
if (dia == 1) {
    console.log("Lunes");
} else if (dia == 2) {
    console.log("Martes");
} else if (dia == 3) {
    console.log("Miércoles");
} else if (dia == 4) {
    console.log("Jueves");
} else if (dia == 5) {
    console.log("Viernes");
} else if (dia == 6) {
    console.log("Sábado");
} else if (dia == 7) {
    console.log("Domingo");
} else {
    console.log("Día no válido");
}
//Ejercicio 4: pide un numero y determine la calificación.
let calificacion = prompt("dame una calificación (0-100)");
if (calificacion >= 90 && calificacion <= 100) {
    console.log("Excelente");
} else if (calificacion >= 80 && calificacion < 90) {
    console.log("Muy Bien");
} else if (calificacion >= 70 && calificacion < 80) {
    console.log("Bien");
} else if (calificacion >= 60 && calificacion < 70) {
    console.log("Suficiente");
} else if (calificacion >= 0 && calificacion < 60) {
    console.log("Insuficiente");
} else {
    console.log("Calificación no válida");
}
// Ejercicio 5: dime la edad y determina el tipo de boleto.
let edad = prompt("dame tu edad");
if (edad < 12) {
    console.log("Boleto infantil");
} else if (edad >= 12 && edad <= 60) {
    console.log("Boleto general");
} else {
    console.log("Boleto para adulto mayor");
}