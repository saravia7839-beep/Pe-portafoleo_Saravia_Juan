import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * REPRESENTACIÓN EN PAPEL DE LAS LLAMADAS PARA FACTORIAL(4):
 * factorial(4) -> 4 * factorial(3)
 *   factorial(3) -> 3 * factorial(2)
 *     factorial(2) -> 2 * factorial(1)
 *       factorial(1) -> 1 * factorial(0)
 *         factorial(0) -> 1 (Caso base)
 * Retorno en cascada: 1 * 1 = 1 -> 2 * 1 = 2 -> 3 * 2 = 6 -> 4 * 6 = 24 maneras.
 */

function calcularFactorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('La cantidad de paquetes debe ser un número entero mayor o igual a 0.');
  }

  // Caso base
  if (n === 0 || n === 1) {
    return 1;
  }

  // Llamada recursiva reduciendo n
  return n * calcularFactorial(n - 1);
}

console.log('--- Ejercicio 1: Factorial para Organizar Paquetes (San Miguel) ---');

try {
  const paquetes: number = parseInt(prompt('Ingrese la cantidad de paquetes enteros: '));
  const maneras: number = calcularFactorial(paquetes);
  console.log(`Existen ${maneras} maneras diferentes de organizar ${paquetes} paquetes.`);
} catch (error) {
  console.log(`Error: ${(error as Error).message}`);
}
