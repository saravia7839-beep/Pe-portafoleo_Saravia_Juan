import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * ÁRBOL DE LLAMADAS PARA FIBONACCI EN POSICIÓN 4:
 *                  fib(4)
 *                 /      \
 *            fib(3)      fib(2)
 *           /     \      /    \
 *       fib(2)  fib(1) fib(1) fib(0)
 *       /    \     |      |      |
 *   fib(1) fib(0)  1      1      0
 *     |      |
 *     1      0
 * Resultado en posición 4: 3 (Secuencia: 0, 1, 1, 2, 3)
 */

function fibonacci(posicion: number): number {
  if (posicion < 0 || !Number.isInteger(posicion)) {
    throw new Error('La posición no puede ser negativa.');
  }

  // Casos base para las primeras posiciones
  if (posicion === 0) return 0;
  if (posicion === 1) return 1;

  // Llamadas recursivas
  return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

console.log('--- Ejercicio 3: Sucesión de Fibonacci ---');

try {
  const cantidadTerminos: number = parseInt(
    prompt('Ingrese cuántos términos pequeños desea mostrar (N): ')
  );

  if (cantidadTerminos < 0 || !Number.isInteger(cantidadTerminos)) {
    throw new Error('Debe ingresar una cantidad entera no negativa.');
  }

  const secuencia: number[] = [];
  for (let i = 0; i < cantidadTerminos; i++) {
    secuencia.push(fibonacci(i));
  }

  console.log(`Los primeros ${cantidadTerminos} términos son: ${secuencia.join(', ')}`);
} catch (error) {
  console.log(`Error: ${(error as Error).message}`);
}
