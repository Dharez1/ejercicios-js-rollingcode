/* 
6- Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.
Ejemplo: 

input: 15 , 3                                  Output: El 15 es el número más grande
*/

const numeroMayor = () => {
  const numero1 = parseInt(prompt("Ingrese el primero numero"));
  const numero2 = parseInt(prompt("Ingrese el segundo numero"));

  if (!isNaN(numero1) && !isNaN(numero2)) {
    if (numero1 > numero2) {
      console.log(`El numero ${numero1} es mayor que ${numero2}`);
    } else {
      console.log(`El numero ${numero2} es mayor que ${numero1}`);
    }
  } else {
    console.log("Debes de ingresar un numero valido.");
  }
};
