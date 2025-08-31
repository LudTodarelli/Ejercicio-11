// Ejercicio 4: ¿Es par o impar?
// Consigna: Los números pueden ser pares o impares. 
// Escribe un programa que le pida al usuario un número y determine si es par o impar.
//  Muestra un mensaje explicativo indicando qué significa cada caso.


let numero = parseInt(prompt("Ingrese un número"));

if (numero % 2 == 0) {
    document.write("El número es par");
} else {
    document.write("El número es impar");
}