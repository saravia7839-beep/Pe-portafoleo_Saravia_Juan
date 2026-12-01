import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * EXPLICACIÓN DEL FUNCIONAMIENTO:
 * - Parte enviada a la siguiente llamada: Se envía la subcadena desde el índice 1
 *   en adelante mediante `cadena.slice(1)` (es decir, toda la cadena excepto su primer carácter).
 * - Por qué termina el proceso: Porque en cada llamada la cadena se acorta en un carácter
 *   hasta quedar completamente vacía (`""`), momento en el que se alcanza el caso base
 *   y la función retorna 0 deteniendo la recursión.
 */

function contarCaracteres(cadena: string): number {
  // Caso base: cadena vacía retorna 0
  if (cadena === '') {
    return 0;
  }

  // Suma 1 por el carácter actual y envía el resto de la cadena (sin el primero)
  return 1 + contarCaracteres(cadena.slice(1));
}

console.log('--- Ejercicio 4: Contador Recursivo de Caracteres (Biblioteca) ---');

// Prueba obligatoria con "UNIVO2026"
const codigoFijo: string = 'UNIVO2026';
console.log(`Prueba con código "${codigoFijo}": ${contarCaracteres(codigoFijo)} caracteres.\n`);

// Prueba interactiva ingresada por teclado
const codigoUsuario: string = prompt('Ingrese otro código textual para contar sus caracteres: ');
console.log(`El código "${codigoUsuario}" contiene ${contarCaracteres(codigoUsuario)} caracteres.`);
