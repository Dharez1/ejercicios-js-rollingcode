/* 
10.- Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 
(sólo hay que comprobar si lo es por uno de los cuatro) Ejemplo: 

input: 20                     Output: El 20 es divisible por 2.
*/

const num = parseInt(prompt("Ingresa un numero"));

if (!isNaN(num)) {
  if (num % 2 === 0) {
    console.log(`El numero ${num} es divisible por 2.`);
  } else {
    if (num % 3 === 0) {
      console.log(`El numero ${num} es divisible por 3.`);
    } else {
      if (num % 5 === 0) {
        console.log(`El numero ${num} es divisible por 5.`);
      } else {
        if (num % 7 === 0) {
          console.log(`El numero ${num} es divisible por 7.`);
        } else {
          console.log("El numero no es divisible por 2, 3, 5 o 7.");
        }
      }
    }
  }
} else {
  console.log("Debes de ingresar un numero valido.");
}
