import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * Calcula el promedio de una cantidad variable de notas.
 * Decisión documentada: Si no se recibe ninguna nota (notas.length === 0),
 * la función retorna 0 para evitar una división entre cero (que produciría NaN).
 */
function calcularPromedio(...notas: number[]): number {
  if (notas.length === 0) {
    return 0;
  }

  let suma: number = 0;
  for (const nota of notas) {
    suma += nota;
  }

  return suma / notas.length;
}

console.log('--- Ejercicio 2: Promedio de Notas ---');

// Prueba 1: Grupo con 3 evaluaciones
console.log('Estudiante 1 (3 evaluaciones):');
const n1: number = parseFloat(prompt('  Evaluación 1: '));
const n2: number = parseFloat(prompt('  Evaluación 2: '));
const n3: number = parseFloat(prompt('  Evaluación 3: '));
console.log(`  Promedio obtenido: ${calcularPromedio(n1, n2, n3).toFixed(2)}\n`);

// Prueba 2: Grupo con 2 evaluaciones
console.log('Estudiante 2 (2 evaluaciones):');
const e1: number = parseFloat(prompt('  Evaluación 1: '));
const e2: number = parseFloat(prompt('  Evaluación 2: '));
console.log(`  Promedio obtenido: ${calcularPromedio(e1, e2).toFixed(2)}\n`);

// Prueba 3: Sin ninguna nota registrada (evita división entre cero)
console.log('Estudiante 3 (0 evaluaciones enviadas):');
console.log(`  Promedio obtenido: ${calcularPromedio().toFixed(2)}`);
