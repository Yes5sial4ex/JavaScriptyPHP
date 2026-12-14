
// cambiad el valor inicial por -3 y decidme cuantas vueltas da el bucle
for (let i = -3; i <= 5; i= i + 1) {
    console.log("Hola, esta es la vuelta número: " + i);
}
console.log("El bucle ha terminado");
// cambiad el incremento a: 1= 1+2. decidme cuantas vueltas da el bucle
for (let i = 1; i <= 5; i= i + 2) {
    console.log("Hola, esta es la vuelta número: " + i);
}
console.log("El bucle ha terminado");
// cambiad el valor final a : i <= -5. decidme que pasa. ¿cuantas vueltas da el bucle?
for (let i = -3; i <= -5; i= i + 1) {
    console.log("Hola, esta es la vuelta número: " + i);
}
console.log("El bucle ha terminado");
// bucle for manejado por el usuario, que se detiene cuando el valor de i es mayor a 30, y que incrementa i en 6 en cada iteración.
let numeroUsuario = Number(prompt("Ingrese un número menor a 30: "));
for (let i = numeroUsuario; i <= 30; i= i + 6) {
    console.log("Hola , el valor de i es: " + i);
}
//bucle for que me diga en que vuelta del bucle estoy y el valor de el numero introducido
let numero = Number(prompt("Ingrese un número entre 90 y 100: "));
for (let i = 0; i <= 100; i= i + 6) {
    console.log("Hola, esta es la vuelta número: " + i + " y el valor de el numero introducido es: " + i + 6);
}
