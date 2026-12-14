//Taquilla de Cine
let precio = parseInt(prompt("Precio de una entrada en euros:"));

for (let i = 1; i <= 10; i++) {
  let total = precio * i;
  console.log(i + " entrada(s) cuestan: " + total + " €");
}
