let dia= "viernes"

if (dia === "lunes") {
   console.log( "hoy es lunes");  
}else if (dia === "martes"){
    console.log("hoy es martes")
}else {
console.log("es otro dia");
}
 
// que pasa si la condicion entra en varias partes de la estructura if else if else
    let x= 10;
if (x > 5) {
    console.log("x es mayor que 5");
}   else if (x > 6) {
    console.log("x es mayor que 6");
}   else {
    console.log("x es menor o igual a 5");
}
// 
// bucle for manejado por el usuario, que se detiene cuando el valor de i es mayor a 30, y que incrementa i en 6 en cada iteración.
for (let i = prompt("Ingrese un número: "); i <= 30; i= i + 6) {
    console.log("El valor de i es: " + i);
}