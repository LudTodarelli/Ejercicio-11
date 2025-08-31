// Ejercicio 7: Calculadora simple
// Consigna: Crea un programa que le pida al usuario dos números y una operación matemática a realizar:
//  suma, resta, multiplicación o división. 
// Según la operación ingresada, el programa deberá calcular y mostrar el resultado. 
// Si el usuario ingresa una operación inválida, el programa debe mostrar un mensaje de error. 
// Usa switch para resolverlo.


let num1 = parseInt(prompt("Ingrese el primer número"));
let num2 = parseInt(prompt("Ingrese el segundo número"));
let operacion = prompt("Ingrese una operación matemática entre suma, resta, multiplicación y división")

switch (operacion) {
    case "suma":
        document.write(`El resultado de la suma es ${num1 + num2}`)
        break;
    case "resta":
        document.write(`El resultado de la resta es ${num1 - num2}`)
        break;
    case "multiplicación":
        document.write(`El resultado de la multiplicación es ${num1 * num2}`)
        break;
    case "división":
        document.write(`El resultado de la división es ${num1 / num2}`)
        break;
    default:
        document.write("La operación es inválida");
        break;
}