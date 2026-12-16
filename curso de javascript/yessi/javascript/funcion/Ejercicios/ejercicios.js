// // calcular el importe total de una compra con descuento
// // pide al usuario el precio del producto, la cantidad
// // si el precio es mayor a 50, aplica un descuento del 10%
// // muestra el total a pagar al usuario
// // el resultado debe ser en euros


// function calcularTotal(precio, unidades) {
//     let total = precio * unidades;
//     if (total > 50) {
//         total = total - (total * 0.1);
//     }

//     return total;
// }

// // llamar
// let precio = prompt("¿Cuánto cuesta el producto?");
// let unidades = prompt("¿Cuántos quieres?");
// let total = calcularTotal(precio, unidades);
// console.log(calcularTotal(precio, unidades));
// alert("El total a pagar es: " + total + " €");
// console.log("fin del programa");

// // maquina de entradas comprueba la edad del cliente
// // pide al usuario su edad
// // si es mayor o igual a 18, permite la entrada
// // si es menor, deniega la entrada

// function comprobarEdad(edad) {
//     if (edad >= 18) {
//         return("entrada permitida");
//     } else {
//         return("entrada denegada");
//     }
// }
// // llamar
// let edad = prompt("¿Cuál es tu edad?");
// alert(comprobarEdad(edad));
// console.log("fin del programa");

// // calculadora de propinas
// // precio comida
// // numero de personas
// // porcentaje de propina
// // calcula el total a pagar por persona
// let precioComida = prompt("¿Cuánto cuesta la comida?");
// let personas = prompt("¿Cuántas personas van a compartir la cuenta?");
// let porcentaje = prompt("¿Qué porcentaje de propina quieres dejar?");
// function calcularPropina(precioComida, personas, porcentaje) {   
//     let total = precioComida * porcentaje / 100;
//     return total / personas;
// }   
// // llamar

// alert("El total a pagar por persona es: " + calcularPropina(precioComida, personas, porcentaje) + " €");
// console.log("fin del programa");

// // control de temperatura
// // pide al usuario la temperatura
// // si es mayor a 25, muestra "Hace calor"
// // si es menor a 18, muestra "Hace frío"
// // si está entre 18 y 25, muestra "Temperatura agradable"
// function comprobarTemperatura(temperatura) {
//     if (temperatura > 25) {
//         return("Hace calor");
//     } else if (temperatura < 18) {
//         return("Hace frío");
//     } else {
//         return("Temperatura agradable");
//     }
// }
// // llamar
// let temperatura = prompt("¿Cuál es la temperatura?");
// alert(comprobarTemperatura(temperatura));
// console.log("fin del programa");

// dias faltan para ahorrar
// cuanto dinero quieres ahorrar
// cuanto tienes ahorrado actualmente
// Cuanto dinero ahorras cada dia
// function diasParaAhorrar(dineroDeseado, dineroActual, ahorroDiario) {
//     if (dineroDeseado <= dineroActual) {
//         return ("Puedes comprarlo")
//     }
//     let dias = (dineroDeseado - dineroActual) / ahorroDiario;
//     return dias
// }
// // llamar
// let dineroDeseado = prompt("¿Cuánto cuesta?");
// let dineroActual = prompt("¿Cuánto dinero tienes ahorrado?");
// let ahorroDiario = prompt("¿Cuánto dinero puedes ahorrar cada día?");
// alert("Te faltan " + diasParaAhorrar(dineroDeseado, dineroActual, ahorroDiario) + " días para ahorrar " + dineroDeseado + " €");
// console.log("fin del programa");

// operacion sencilla cajero
//saldo inicial
// cantidad a retirar
// ¿hay suficiente dinero en la cuenta?
// si hay suficiente, resta el importe
// si no hay suficiente, muestra saldo insuficiente
// cajero automatico

// let saldo = 500;

// // comprueba si hay saldo suficiente y, si lo hay, resta el importe
// function retirarDinero(saldo, cantidad) {
//     if (cantidad <= saldo) {
//         saldo = saldo - cantidad;
//         console.log("Has retirado " + cantidad + " €. Tu saldo actual es: " + saldo + " €"); 
//     } else {
//         console.log("Saldo insuficiente. Tu saldo actual es: " + saldo + " €"); 
//     }

// }

// // llamar
// let cantidad = Number(prompt("¿Cuanto dinero quieres retirar?"));
// retirarDinero(saldo, cantidad);
// console.log("fin del programa");

// cuenta atras evento
// desde que numero empieza la cuenta regresiva
// funcion bucle for
// muestra todos los numeros hasta llegar a 0
// muestra el evento a comenzado
// function cuentaRegresiva (){
//     for (; cuentaAtras>0; cuentaAtras--) {
//         console.log(cuentaAtras)
//     }
// }
// // llamar
// let cuentaAtras= prompt("¿Desde que número quieres iniciar?")
// console.log(cuentaRegresiva())
// alert("El evento a comenzado")
// console.log("fin de programa")

// control de inventario
// cuantas unidades hay
// cuantas se venden
// mas ventas que existencias, error
// sino unidades restantes
function inventario(inicialmente, venden) {
    console.log(inicialmente, venden)
    if (inicialmente >= venden) {
        let total = inicialmente - venden
        return "Te quedan: " + total + " unidades"
    } else {
        return ("error. No tienes suficientes unidades")

    }
}
// llamar
let inicialmente = Number(prompt("¿Cuantas unidades tienes?"))
let venden = Number(prompt("¿Cuantas unidades se venden?"))
alert(inventario(inicialmente, venden))


// encuesta de satisfaccion
// opinion clientes
// cuantos participan
// bucle valoracion
// funcion calcula media valoracion
// mostrar valoracion media del restaurante
// function verValoracion(participantes) {
//     let suma = 0;
//     for (let i = 1; i <= participantes; i++) {
//         let nota = Number(prompt("Cliente" + i + ": Valora el restaurante del 1 al 5"))
//         suma = suma + nota
//     }
//     return suma
// }
// function calcularMedia(suma, participantes) {

//     return suma / participantes;

// }
// // llamar
// let participantes = Number(prompt("¿Cuantos clientes participan en la encuesta?"))
// let totalNota = verValoracion(participantes);
// let media = calcularMedia(totalNota, participantes)

// console.log("La valoración media del restaurante es:" + media);

// adivina el numero
// del 1 al 10
// bucle while repetir si no acierta
// numero mayor, "El numero secreto es menor"
//numero menor, "El numero secreto es mayor"
// igual "Felicidades ese es el numero"
const numeroSecreto = 10;

function adivinar(numeroSecreto) {
    let numeroUsuario = prompt("intenta adivinar un numero del 1 al 10")
    while (numeroUsuario !== numeroSecreto) {
        if (numeroUsuario > numeroSecreto) {
            alert("El número secreto es menor");
        } else if (numeroUsuario < numeroSecreto) {
            alert("El número secreto es mayor");
        }
        numeroUsuario = Number(prompt("Intentalo de nuevo (del 1 al 10): "));
    }
}

// llamar
console.log(adivinar(numeroSecreto))
alert("felicidades ese es el numero")

// gestion cafeteria
// gestion de pedidos
// mostrar cafe, te, zumo, bocadillo con sus respectivos precios, finalizar pedido
// bucle while, mantener menu activo
// que producto quiere el cliente
// calcular precio productos
// acumula importe de todos los productos
// añadir tantos productos como quiera el cliente
// muestra el importe total
// Función 1: devuelve el precio según el producto elegido
// function calcularPrecio(opcion) {
//     if (opcion === 1) {
//         return 1.50; // Café
//     } else if (opcion === 2) {
//         return 1.20; // Té
//     } else if (opcion === 3) {
//         return 2.00; // Zumo
//     } else if (opcion === 4) {
//         return 3.50; // Bocadillo
//     } else {
//         return 0;
//     }
// }

// // Función 2: mantiene el menú activo y acumula el total del pedido
// function gestionarPedido() {
//     let importeTotal = 0;
//     let opcion = 0;

//     // bucle while, mantener menu activo hasta pulsar 5
//     while (opcion !== 5) {
//         opcion = Number(prompt(
//             "--- MENÚ CAFETERÍA ---\n" +
//             "1. Café - 1.50€\n" +
//             "2. Té - 1.20€\n" +
//             "3. Zumo - 2.00€\n" +
//             "4. Bocadillo - 3.50€\n" +
//             "5. Finalizar pedido\n\n" +
//             "¿Qué producto quieres?"
//         ));

//         if (opcion >= 1 && opcion <= 4) {
//             let precio = calcularPrecio(opcion);
//             importeTotal = importeTotal + precio;
//             alert("Producto añadido. Total acumulado: " + importeTotal + "€");
//         } else if (opcion !== 5) {
//             alert("Opción no válida, elige del 1 al 5.");
//         }
//     }

//     alert("Pedido finalizado. El importe total es: " + importeTotal + "€");
// }

// // llamar
// console.log(gestionarPedido());


// nomina de trabajadores

// mas de 40 horas, las adicionales un 50% mas
// function pagarExtra(horasTrabajadas, precioHora) {
//     if (horasTrabajadas > 40) {
//         let horasExtras = horasTrabajadas - 40;
//         return horasExtras * precioHora * 1.5;
//     }
//     return 0;
// }

// // mensaje con las horas extra y lo que cobra por ellas
// function mensajeExtra(nombre, horasTrabajadas, precioHora) {
//     if (horasTrabajadas > 40) {
//         let horasExtras = horasTrabajadas - 40;
//         let cobroExtra = pagarExtra(horasTrabajadas, precioHora);
//         return nombre + " ha hecho " + horasExtras + " horas extra y cobra " + cobroExtra + " € por ellas.";
//     }
//     return nombre + " no ha hecho horas extra.";
// }

// // calcula el salario de un trabajador
// function pagarTrabajador(horasTrabajadas, precioHora) {
//     let horasNormales = horasTrabajadas;
//     if (horasTrabajadas > 40) {
//         horasNormales = 40;
//     }
//     return horasNormales * precioHora + pagarExtra(horasTrabajadas, precioHora);
// }

// let numeroTrabajadores = Number(prompt("¿Cuantos trabajadores tienes?"));
// let total = 0;

// for (let i = 1; i <= numeroTrabajadores; i++) {
//     let nombre = prompt("Dime el nombre del trabajador " + i);
//     let horasTrabajadas = Number(prompt("¿Cuantas horas trabaja " + nombre + "?"));
//     let precioHora = Number(prompt("¿A cuanto cobra la hora " + nombre + "?"));

//     let salario = pagarTrabajador(horasTrabajadas, precioHora);
//     console.log(mensajeExtra(nombre, horasTrabajadas, precioHora));
//     console.log(nombre + " cobra " + salario + " €");
//     total = total + salario;
// }

// console.log("Gasto total en salarios: " + total + " €");
// gestor de gastos mensuales

// gestor de gastos mensuales (3 funciones)

// let dineroDisponible = 100;
// let totalGastado = 0;
// let conceptos = [];
// let importes = [];

// // 1. añade un gasto (con advertencia si supera el dinero restante)
// function anadirGasto() {
//     let concepto = prompt("¿En que has gastado?");
//     let importe = Number(prompt("¿Cuanto ha costado " + concepto + "?"));
//     let restante = dineroDisponible - totalGastado;

//     if (importe > restante) {
//         alert("ADVERTENCIA: " + concepto + " (" + importe + " €) supera tu dinero restante (" + restante + " €). Gasto no añadido.");
//         return;
//     }

//     conceptos.push(concepto);
//     importes.push(importe);
//     totalGastado = totalGastado + importe;
//     alert("Gasto añadido: " + concepto + " - " + importe + " €");
// }

// // 2. muestra el resumen final de gastos
// function mostrarResumen() {
//     let texto = "RESUMEN DE GASTOS\n";
//     for (let i = 0; i < conceptos.length; i++) {
//         texto = texto + "- " + conceptos[i] + ": " + importes[i] + " €\n";
//     }
//     texto = texto + "\nTotal gastado: " + totalGastado + " €";
//     texto = texto + "\nDinero restante: " + (dineroDisponible - totalGastado) + " €";
//     alert(texto);
// }

// // 3. programa principal: pregunta el dinero y muestra el menú

// let opcion = 0;

// while (opcion !== 4) {
//     opcion = Number(prompt(
//         "GESTOR DE GASTOS\n" +
//         "1. Añadir un gasto\n" +
//         "2. Consultar dinero restante\n" +
//         "3. Consultar total gastado\n" +
//         "4. Salir"
//     ));

//     if (opcion === 1) {
//         anadirGasto();
//     } else if (opcion === 2) {
//         alert("Dinero restante: " + (dineroDisponible - totalGastado) + " €");
//     } else if (opcion === 3) {
//         alert("Total gastado: " + totalGastado + " €");
//     } else if (opcion === 4) {
//         mostrarResumen();
//     } else {
//         alert("Opcion no valida");
//     }
// }
// sistema de reservas de un hotel

// devuelve el nombre del tipo de habitacion
// function obtenerNombreHabitacion(tipoHabitacion) {
//     if (tipoHabitacion === 1) {
//         return "Individual";
//     } else if (tipoHabitacion === 2) {
//         return "Doble";
//     }
//     return "Suite";
// }

// // devuelve el precio por noche del tipo de habitacion
// function obtenerPrecioNoche(tipoHabitacion) {
//     if (tipoHabitacion === 1) {
//         return 50;
//     } else if (tipoHabitacion === 2) {
//         return 80;
//     }
//     return 150;
// }

// // calcula el descuento (10% si la estancia pasa de 5 noches)
// function calcularDescuento(subtotal, noches) {
//     if (noches > 5) {
//         return subtotal * 0.1;
//     }
//     return 0;
// }

// // calcula el precio final de una reserva
// function calcularPrecio(noches, tipoHabitacion) {
//     let subtotal = noches * obtenerPrecioNoche(tipoHabitacion);
//     return subtotal - calcularDescuento(subtotal, noches);
// }

// let numeroReservas = Number(prompt("¿Cuantas reservas quieres registrar?"));
// let facturacionTotal = 0;

// for (let i = 1; i <= numeroReservas; i++) {
//     let nombre = prompt("Nombre del cliente de la reserva " + i);
//     let noches = Number(prompt("¿Cuantas noches se queda " + nombre + "?"));

//     let tipoHabitacion = 0;
//     while (tipoHabitacion < 1 || tipoHabitacion > 3) {
//         tipoHabitacion = Number(prompt(
//             "Tipo de habitacion de " + nombre + ":\n" +
//             "1. Individual (50 €/noche)\n" +
//             "2. Doble (80 €/noche)\n" +
//             "3. Suite (150 €/noche)"
//         ));
//     }

//     let precioNoche = obtenerPrecioNoche(tipoHabitacion);
//     let subtotal = noches * precioNoche;
//     let descuento = calcularDescuento(subtotal, noches);
//     let precio = calcularPrecio(noches, tipoHabitacion);

//     console.log("----- RESERVA " + i + " -----");
//     console.log("Cliente: " + nombre);
//     console.log("Habitacion: " + obtenerNombreHabitacion(tipoHabitacion) + " (" + precioNoche + " €/noche)");
//     console.log("Noches: " + noches);
//     console.log("Subtotal: " + subtotal + " €");
//     if (descuento > 0) {
//         console.log("Descuento 10% (mas de 5 noches): -" + descuento + " €");
//     } else {
//         console.log("Descuento: ninguno (5 noches o menos)");
//     }
//     console.log("PRECIO FINAL: " + precio + " €");

//     facturacionTotal = facturacionTotal + precio;
// }

// console.log("==========================");
// console.log("Reservas realizadas: " + numeroReservas);
// console.log("Facturacion total del hotel: " + facturacionTotal + " €");