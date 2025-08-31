// Ejercicio 6: La tabla de multiplicar
// Consigna: Crea un programa que le pida al usuario un número y 
// luego imprima su tabla de multiplicar desde el 1 hasta el 10. Usa un ciclo for.


let num = parseInt(prompt("Ingrese un número"));
let tabla = 1
let resultado

for (let i = 1; i <= 10; i++){
    document.write(`${i}`);
    if (num * i)
    document.write(`El número ${num} multiplicado por ${i} es igual a ${num * i} <br>`);
           }


