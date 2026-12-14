// Ruta del cartero
let lastPortal = Number(prompt("Ingrese el último portal de la calle: "));
console.log("el último portal de la calle es: " + lastPortal);
for (let i = 2; i <= lastPortal; i = i + 2) {
    console.log("Portal " + i);
}