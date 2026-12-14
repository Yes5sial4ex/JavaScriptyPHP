// carnet de conducir
let edadConductor = Number(prompt("Ingrese su edad: "));
if (edadConductor >= 18) {
    console.log("Puedes sacarte el carnet de conducir");
} else {
    console.log("Todavía no puedes. Te faltan " + (18 - edadConductor) + " años");
}
console.log("fin del programa");