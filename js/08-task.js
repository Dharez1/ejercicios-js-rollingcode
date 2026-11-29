/* 
8.- Escribe un programa que pida un número y diga si es divisible por 2
Ejemplo: 

input: 10                         Output: El 10 es divisible por 2.

input: 15                         Output: El 15 no es divisible por 2.           
*/

const num = parseInt(prompt("Ingresa un numero."));

if (!isNaN(num)) {
  if (num % 2 === 0) {
    console.log(`El numero ${num} es divisible por 2 🎉`);
  } else {
    console.log(`El numero ${num} no es divisible por 2 🙈`);
  }
} else {
  console.log("Debes de ingresar un numero valido.");
}
