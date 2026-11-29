/* 
7.- Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.
Ejemplo: 

input: 15 , 3, 9                                 Output: El 15 es el número más grande
*/

const num1 = parseInt(prompt("Ingresa el primer numero."));
const num2 = parseInt(prompt("Ingresa el segundo numero."));
const num3 = parseInt(prompt("Ingresa el tercer numero."));

if (!isNaN(num1) && !isNaN(num2) && !isNaN(num3)) {
  if (num1 > num2 && num1 > num3) {
    console.log(`El numero ${num1} es mayor que ${num2} y ${num3}`);
  } else {
    if (num2 > num1 && num2 > num3) {
      console.log(`El numero ${num2} es mayor que ${num1} y ${num3}`);
    } else {
      /*
         Se agrega un ultimo condicional para verficar el tercer numero 
         y de paso vereficar si los 3 numeros son iguales. Sino era utilizar un else
        PREGUNTAR SI ESTA BIEN.      
      */
      if (num3 > num1 && num3 > num2) {
        console.log(`El numero ${num3} es mayor que ${num1} y ${num2}`);
      } else {
        console.log("Los tres numeros son iguales.");
      }
    }
  }
} else {
  console.log("Debes de ingresar numeros validos.");
}
