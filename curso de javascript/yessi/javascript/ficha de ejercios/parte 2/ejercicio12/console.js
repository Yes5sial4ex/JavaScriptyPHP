// Hacer equipos iguales de alumnos, si es posible. En caso de que no sea posible, indicar que es un número primo.
let alumnos = Number(prompt("Número de alumnos de la clase:"));

if (alumnos > 1) {
  let esPrimo = true;
  let tamaños = "";

  for (let i = 2; i < alumnos; i++) {
    if (alumnos % i === 0) {
      esPrimo = false;
      tamaños = tamaños + i + " ";
    }
  }

  if (esPrimo) {
    console.log("Imposible hacer equipos iguales: es un número primo");
  } else {
    console.log("Se pueden hacer equipos iguales");
    console.log("Tamaños posibles: " + tamaños);
  }
} else {
  console.log("El número debe ser mayor que 1");
}
// Reto
let desde = Number(prompt("Primer número:"));
let hasta = Number(prompt("Segundo número:"));
let primos = "";

for (let n = desde; n <= hasta; n++) {
  if (n > 1) {
    let esPrimo = true;

    for (let i = 2; i < n; i++) {
      if (n % i === 0) {
        esPrimo = false;
      }
    }

    if (esPrimo) {
      primos = primos + n + " ";
    }
  }
}

console.log("Primos entre " + desde + " y " + hasta + ": " + primos);