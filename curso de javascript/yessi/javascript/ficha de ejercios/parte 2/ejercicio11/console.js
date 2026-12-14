// El cajero automático
let saldo = 1000;
let opcion = 0;
let mensaje = "";

while (opcion !== 4) {
  opcion = Number(prompt(
    mensaje + "\n\n" +
    "¿Qué operación quieres realizar?\n" +
    "1. Consultar saldo\n" +
    "2. Retirar dinero\n" +
    "3. Ingresar dinero\n" +
    "4. Salir"
  ));

  if (opcion === 1) {
    mensaje = "Saldo actual: " + saldo + " €";
  } else if (opcion === 2) {
    let cantidad = Number(prompt("Cantidad a retirar:"));
    if (cantidad <= saldo) {
      saldo = saldo - cantidad;
      mensaje = "Has retirado " + cantidad + " €\n" + "Saldo actual: " + saldo + " €";
    } else {
      mensaje = "Saldo insuficiente";
    }
  } else if (opcion === 3) {
    let cantidad = Number(prompt("Cantidad a ingresar:"));
    saldo = saldo + cantidad;
    mensaje = "Has ingresado " + cantidad + " €\n" + "Saldo actual: " + saldo + " €";
  } else if (opcion === 4) {
    console.log("Gracias por usar nuestro cajero");
  } else {
    mensaje = "Opción no válida";
  }
}