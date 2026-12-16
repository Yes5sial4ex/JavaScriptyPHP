// Crear la funcion
function saludar(nombre) {
    return "¡Hola, " + nombre + "!";
}

// llamar a la funcion
console.log(saludar("Maria"));
console.log(saludar("Paco"));
console.log(saludar("Sandra"));
console.log(saludar("Saleh"));
console.log(saludar("Cristian"));
console.log(saludar());
console.log(saludar());
console.log(saludar());
console.log(saludar());

// Mostrar mensaje
function mostrarMensaje() {
    console.log("Este es mi primer mensaje en una funcion");
}
// Llamar a la funcion
mostrarMensaje();


// multiplicar por 2
function doblarNumero(numero) {
    return numero * 2;
}
// Llamar a la funcion
console.log(doblarNumero(5));
console.log("final de funcion")
// cuadrado de un numero
function calcularCuadrado(numero) {
    return numero * numero;
}
// Llamar a la funcion
console.log(calcularCuadrado(4));
console.log("final de funcion");

//sumar dos numeros
function sumar(num1, num2) {
    return num1 + num2;
}   
// Llamar a la funcion
console.log(sumar(3, 5));
console.log(sumar(10, 20));
console.log(sumar(7, 8));
console.log("final de funcion");
// multiplicar dos numeros
function multiplicar(num1, num2) {
    return num1 * num2;
}
// Llamar a la funcion
console.log(multiplicar(3, 5));
console.log(multiplicar(10, 20));
console.log(multiplicar(7, 8)); 
console.log("final de funcion");
 // Presentar Persona
function presentarPersona(nombre, edad) {
    return "Hola, mi nombre es " + nombre + " y tengo " + edad + " años.";
}   
// Llamar a la funcion
console.log(presentarPersona("Maria", 25));
console.log(presentarPersona("Paco", 30));
console.log(presentarPersona("Sandra", 28));
console.log(presentarPersona("Saleh", 35));
console.log(presentarPersona("Cristian", 22));
console.log("final de funcion");

// Calcular el area de un rectangulo
function calcularAreaRectangulo(base, altura) {
    return base * altura;
}   
// Llamar a la funcion
console.log(calcularAreaRectangulo(3, 5));
console.log("final de funcion");

//funcion anonima que reciba 2 numeros y devuelva su multiplicacion
let multiplicarAnonima = function(num1, num2) {
    return num1 * num2;
}

// Llamar a la funcion
console.log(multiplicarAnonima(3, 5));
console.log("final de funcion");

// funcion flecha recibe un numero y devuelve verdadero si es mayor que 10, de lo contrario devuelve falso
let esMayorQueDiez = (numero) => {
    return numero > 10;
}   
// Llamar a la funcion
console.log(esMayorQueDiez(5));
console.log(esMayorQueDiez(15));
console.log(esMayorQueDiez(10));
console.log("final de funcion");

// Funcion anonima cantidad en euros a dolares suponiendo que 1€ = 1.1$
let convertirEurosADolares = function(euros) {
    return euros * 1.1;
}
// Llamar a la funcion
console.log(convertirEurosADolares(10));
console.log("final de funcion");

// Funcion flecha recibe cadena de texto y la devuelve en mayusculas
let convertirAMayusculas = (texto) => {
    return texto.toUpperCase();
}
// Llamar a la funcion
console.log(convertirAMayusculas("hola, soy una cadena de texto"));
console.log("final de funcion");

// variable global acceder atraves de una funcion
let numero= prompt("introduce un numero:")
function doblarNumero(){
    
       return numero * 2;

}
    console.log(numero);
    