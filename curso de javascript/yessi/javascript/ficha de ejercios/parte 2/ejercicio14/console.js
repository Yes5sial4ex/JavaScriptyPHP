// Caja fuerte hotel
const codigoSecreto = 42;
const maxIntentos = 5;
let abierta = false;
let mensaje = "";

for (let intento = 1; intento <= maxIntentos && abierta === false; intento++) {
  const codigo = Number(prompt(
    mensaje + "\n\nIntroduce el código (intento " + intento + " de " + maxIntentos + "):"
  ));

  if (codigo >= 1 && codigo <= 100) {
    if (codigo > codigoSecreto) {
      mensaje = "El código es más pequeño.";
    } else if (codigo < codigoSecreto) {
      mensaje = "El código es más grande.";
    } else {
      alert("¡Caja fuerte abierta en " + intento + " intentos!");
      abierta = true;
    }
  } else {
    mensaje = "Error: introduce un número entre 1 y 100.";
    intento = intento - 1; // este intento no cuenta
  }
}

if (abierta === false) {
  alert("Caja fuerte bloqueada. Llame a recepción.");
}