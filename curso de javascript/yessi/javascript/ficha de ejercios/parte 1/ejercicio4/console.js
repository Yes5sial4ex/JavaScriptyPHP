// ¿Qué temperatura hace?
let temperatura = Number(prompt("Ingrese la temperatura en grados Celsius: "));
if (temperatura < 0) {
    console.log("¡Atencion! Posible hielo en la calzada");
} else if (temperatura === 0) {
    console.log("Punto de congelación. Conduzca con precaución");
} else {
    console.log("Temperatura sobre cero. Carretera sin hielo");
}
console.log("fin del programa");