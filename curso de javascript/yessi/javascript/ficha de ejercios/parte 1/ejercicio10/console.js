// El candado de la taquilla
const codigoSecreto = 7;
let intento = Number(prompt("Introduce un número del 1 al 10:"));

while (intento !== codigoSecreto) {
  if (intento > codigoSecreto) {
    intento = Number(prompt("No es correcto. El código es menor que " + intento + ". Inténtalo de nuevo:"));
  } else {
    intento = Number(prompt("No es correcto. El código es mayor que " + intento + ". Inténtalo de nuevo:"));
  }
}

alert("¡Clic! Candado abierto");