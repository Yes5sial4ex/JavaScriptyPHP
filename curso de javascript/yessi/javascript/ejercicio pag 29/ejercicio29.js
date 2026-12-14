// bucle for que imprima del 1 al 10
for (let i = 1; i <= 10; i++) {
    console.log("Hola, esta es la vuelta número: " + i);
}       
console.log("El bucle ha terminado");

//bucle while: dame un numero y dime su tabla de multiplicara hasta el 10
let b = Number(prompt("Ingrese un número para ver su tabla de multiplicar: "));
while (b <= 10 ) {
    console.log(b + " x " + b + " = " + (b * b));
    b++;
}
console.log("La tabla de multiplicar ha terminado"); 
// bucle do while: imprime de 5 a 15
let a = 5;
do {
    console.log("Hola, esta es la vuelta número: " + a);
    a++;
}while (a <= 15);
console.log("El bucle ha terminado");

// bucle for: suma del 1 hasta el 50 y dame el resultado
let suma = 0;
for (let i = 1; i <= 50; i++) {
    suma += i;
}
console.log("La suma del 1 al 50 es: " + suma); 


// bucle while: dame un numero y te dare los primeros 7 numeros pares
let numero1 = Number(prompt("Ingrese un número para ver los primeros 7 números pares: "));
let contador = 0;
let i = numero1; 
console.log("Los primeros 7 números pares son: ");
while (contador < 7) {
    
    if (i % 2 === 0) {
        console.log(i);
        contador++;
    }       
    i++;            
}

// bucle do while: dame una contraseña correcta
let contraseñaCorrecta = "1234";
let contraseñaIngresada;
do {
    contraseñaIngresada = prompt("Ingrese la contraseña: ");
    if (contraseñaIngresada !== contraseñaCorrecta) {
        console.log("Contraseña incorrecta. Intente nuevamente.");
    }
} while (contraseñaIngresada !== contraseñaCorrecta);
console.log("Contraseña correcta. Acceso concedido.");