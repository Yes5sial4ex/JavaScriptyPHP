// calcular el importe total de una compra con descuento
// pide al usuario el precio del producto, la cantidad
// si el precio es mayor a 50, aplica un descuento del 10%
// muestra el total a pagar al usuario
// el resultado debe ser en euros


function calcularTotal(precio, unidades) {
    let total = precio * unidades;
    if (total > 50) {
        total = total - (total * 0.1);
    }

    return total;
}

// llamar
let precio = prompt("¿Cuánto cuesta el producto?");
let unidades = prompt("¿Cuántos quieres?");
let total = calcularTotal(precio, unidades);
console.log(calcularTotal(precio, unidades));
alert("El total a pagar es: " + total + " €");
console.log("fin del programa");

// maquina de entradas comprueba la edad del cliente
// pide al usuario su edad
// si es mayor o igual a 18, permite la entrada
// si es menor, deniega la entrada

function comprobarEdad(edad) {
    if (edad >= 18) {
        return("entrada permitida");
    } else {
        return("entrada denegada");
    }
}
// llamar
let edad = prompt("¿Cuál es tu edad?");
alert(comprobarEdad(edad));
console.log("fin del programa");

// calculadora de propinas
// precio comida
// numero de personas
// porcentaje de propina
// calcula el total a pagar por persona
let precioComida = prompt("¿Cuánto cuesta la comida?");
let personas = prompt("¿Cuántas personas van a compartir la cuenta?");
let porcentaje = prompt("¿Qué porcentaje de propina quieres dejar?");
function calcularPropina(precioComida, personas, porcentaje) {   
    let total = precioComida * porcentaje / 100;
    return total / personas;
}   
// llamar

alert("El total a pagar por persona es: " + calcularPropina(precioComida, personas, porcentaje) + " €");
console.log("fin del programa");

// control de temperatura
// pide al usuario la temperatura
// si es mayor a 25, muestra "Hace calor"
// si es menor a 18, muestra "Hace frío"
// si está entre 18 y 25, muestra "Temperatura agradable"
function comprobarTemperatura(temperatura) {
    if (temperatura > 25) {
        return("Hace calor");
    } else if (temperatura < 18) {
        return("Hace frío");
    } else {
        return("Temperatura agradable");
    }
}
// llamar
let temperatura = prompt("¿Cuál es la temperatura?");
alert(comprobarTemperatura(temperatura));
console.log("fin del programa");

// dias faltan para ahorrar
// cuanto dinero quieres ahorrar
// cuanto tienes ahorrado actualmente
// Cuanto dinero ahorras cada dia
function diasParaAhorrar(dineroDeseado, dineroActual, ahorroDiario) {
    let dias = (dineroDeseado - dineroActual) / ahorroDiario;
    return dias;
}   
// llamar
let dineroDeseado = prompt("¿Cuánto cuesta?");
let dineroActual = prompt("¿Cuánto dinero tienes ahorrado?");
let ahorroDiario = prompt("¿Cuánto dinero puedes ahorrar cada día?");
alert("Te faltan " + diasParaAhorrar(dineroDeseado, dineroActual, ahorroDiario) + " días para ahorrar " + dineroDeseado + " €");
console.log("fin del programa");

// operacion sencilla cajero
//saldo inicial
// cantidad a retirar
// ¿hay suficiente dinero en la cuenta?
// si hay suficiente, resta el importe
// si no hay suficiente, muestra saldo insuficiente
function retirarDinero(saldo, cantidad) {
    if (cantidad <= saldo) {
        saldo = saldo - cantidad;
        return("Has retirado " + cantidad + " €. Tu saldo actual es: " + saldo + " €");
    } else {
        return("Saldo insuficiente. Tu saldo actual es: " + saldo + " €");
    }
}
// llamar
let saldo = prompt("¿Cuál es tu saldo?");
let cantidad = prompt("¿Cuánto dinero quieres retirar?");
alert(retirarDinero(saldo, cantidad));
console.log("fin del programa");

// cuenta atras evento
// desde que numero empieza la cuenta regresiva
//funcion bucle for
// muestra todos los numeros hasta llegar a 0
// muestra el evento a comenzado
function cuentaRegresiva (){
    for (; cuentaAtras>0; cuentaAtras--) {
        console.log(cuentaAtras)
    }
}
// llamar
let cuentaAtras= prompt("¿Desde que número quieres iniciar?")
console.log(cuentaRegresiva())
alert("El evento a comenzado")
console.log("fin de programa")

// control de inventario
// 