// Bocadillos vendidos
const dias = Number(prompt("¿Cuántos días se van a analizar?"));

let total = 0;
let pares = 0;
let impares = 0;
let maxVentas = -Infinity;
let minVentas = Infinity;
let mejorDia = 0;
let peorDia = 0;

for (let dia = 1; dia <= dias; dia++) {
	const ventas = Number(prompt(`Día ${dia}:`));
	total += ventas;

	if (ventas % 2 === 0) {
		pares++;
	} else {
		impares++;
	}

	if (ventas > maxVentas) {
		maxVentas = ventas;
		mejorDia = dia;
	}

	if (ventas < minVentas) {
		minVentas = ventas;
		peorDia = dia;
	}
}

console.log(`Total vendidos: ${total}`);
console.log(`Media diaria: ${dias > 0 ? total / dias : 0}`);
console.log(`Días con ventas pares: ${pares}`);
console.log(`Días con ventas impares: ${impares}`);
console.log(`Mejor día: día ${mejorDia} (${maxVentas} bocadillos)`);
console.log(`Peor día: día ${peorDia} (${minVentas} bocadillos)`);