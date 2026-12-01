/* 
10.- Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 
(sólo hay que comprobar si lo es por uno de los cuatro) Ejemplo: 

input: 20                     Output: El 20 es divisible por 2.
*/

/* 
11.- Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible
(hay que decir todos por los que es divisible)

Ejemplo: 

input: 20                  Output: El 20 es divisible por 2 y por 5.
input: 210                 Output: El 210 es divisible por 2, por 3, por 5 y por 7.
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
