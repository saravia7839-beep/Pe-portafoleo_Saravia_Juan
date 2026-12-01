import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * SEGUIMIENTO MANUAL Y PREDICCIÓN PARA N = 5:
 * ahorroAcumulado(5) -> 5 + ahorroAcumulado(4)
 *   ahorroAcumulado(4) -> 4 + ahorroAcumulado(3)
 *     ahorroAcumulado(3) -> 3 + ahorroAcumulado(2)
 *       ahorroAcumulado(2) -> 2 + ahorroAcumulado(1)
 *         ahorroAcumulado(1) -> 1 + ahorroAcumulado(0)
 *           ahorroAcumulado(0) -> 0 (Caso base: 0 días = $0 ahorrados)
 * Predicción del resultado: 5 + 4 + 3 + 2 + 1 + 0 = $15.
 */

function calcularAhorroAcumulado(dias: number): number {
  if (dias < 0 || !Number.isInteger(dias)) {
    throw new Error('La cantidad de días no puede ser negativa y debe ser entera.');
  }

  // Caso base: si transcurren 0 días, el ahorro acumulado es $0
  if (dias === 0) {
    return 0;
  }

  // Llamada recursiva reduciendo la cantidad de días
  return dias + calcularAhorroAcumulado(dias - 1);
}

console.log('--- Ejercicio 2: Reto de Ahorro Acumulado ---');

try {
  const dias: number = parseInt(prompt('Ingrese la cantidad de días del reto (N): '));
  const totalAhorrado: number = calcularAhorroAcumulado(dias);
  console.log(`Al finalizar ${dias} días, habrá ahorrado un total de $${totalAhorrado}.`);
} catch (error) {
  console.log(`Error: ${(error as Error).message}`);
}
