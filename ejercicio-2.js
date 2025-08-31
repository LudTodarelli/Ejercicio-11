// Ejercicio 2: Semáforo inteligente
// Consigna: Vamos a programar un semáforo. 
// Escribe un programa que le pida al usuario ingresar un color del semáforo: rojo, amarillo o verde.
//  Dependiendo del color ingresado, el programa debe imprimir un mensaje con la acción correspondiente:
//
// Rojo: "Alto, no puedes avanzar."
// •
// Amarillo: "Precaución, prepárate para avanzar."
// •
// Verde: "Avanza con seguridad." 
// Si el usuario ingresa un color inválido, el programa debe mostrar
// un mensaje: "Color no reconocido, ingresa rojo, amarillo o verde." Utiliza un switch para resolver este ejercicio.

let color = prompt("Ingrese un color del semáforo");

switch (color.toLowerCase) {
    case "rojo":
        document.write("Alto, no puedes avanzar");
        break;
case "amarillo":
        document.write("Precaución, prepárate para avanzar.");
        break;
case "verde":
        document.write("Avanza con seguridad.");
        break;
    default:
        document.write("Color no reconocido, ingresa rojo, amarillo o verde.");
        break;
}