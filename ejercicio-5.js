// Ejercicio 5: Encuentra los números pares entre dos valores
// Consigna: Escribe un programa que le pida al usuario dos números enteros (inicio y fin). 
// El programa debe mostrar todos los números pares que se encuentran entre esos dos valores, 
// incluyendo los límites si son pares. 
// Utiliza un ciclo for para recorrer los números entre el inicio y el fin. 
// Si el número inicial es mayor que el final, el programa debe mostrar un mensaje indicando 
// que los valores son inválidos.



let num1 = parseInt(prompt("Ingrese el número de inicio"));

let num2 = parseInt(prompt("Ingrese el número final"));




if (num1 > num2) {
    document.write("Los números son inválidos");
} else {
    for (let i = num1; i <= num2; i++){
    if (i % 2 == 0) {
        document.write(`El número ${i} es par <br> `);
    }

}
   

} 

