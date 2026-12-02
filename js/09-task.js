/* 
9.- Escribe un programa que pida una frase y escriba las vocales que aparecen
Nota: Tener en cuenta la función length y substring o charAt (developer mozilla)
Ejemplo:

input: Hola mundo                                         Output: oauo
*/

const phrase = prompt('Ingresa una frase/palabra (5 caracteres como maximo)').toLowerCase();

if (phrase.length > 5) {
  console.log("La frase/palabra tiene que ser de 5 caracteres.");
} else {
  if (
    phrase.charAt(0) === "a" ||
    phrase.charAt(0) === "e" ||
    phrase.charAt(0) === "i" ||
    phrase.charAt(0) === "o" ||
    phrase.charAt(0) === "u"
  ) {
    console.log(phrase.charAt(0));
  }

  if (
    phrase.charAt(1) === "a" ||
    phrase.charAt(1) === "e" ||
    phrase.charAt(1) === "i" ||
    phrase.charAt(1) === "o" ||
    phrase.charAt(1) === "u"
  ) {
    console.log(phrase.charAt(1));
  }
  if (
    phrase.charAt(2) === "a" ||
    phrase.charAt(2) === "e" ||
    phrase.charAt(2) === "i" ||
    phrase.charAt(2) === "o" ||
    phrase.charAt(2) === "u"
  ) {
    console.log(phrase.charAt(2));
  }
  if (
    phrase.charAt(3) === "a" ||
    phrase.charAt(3) === "e" ||
    phrase.charAt(3) === "i" ||
    phrase.charAt(3) === "o" ||
    phrase.charAt(3) === "u"
  ) {
    console.log(phrase.charAt(3));
  }
  if (
    phrase.charAt(4) === "a" ||
    phrase.charAt(4) === "e" ||
    phrase.charAt(4) === "i" ||
    phrase.charAt(4) === "o" ||
    phrase.charAt(4) === "u"
  ) {
    console.log(phrase.charAt(4));
  }
}
