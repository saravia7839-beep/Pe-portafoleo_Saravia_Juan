import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * PREDICCIÓN ANTES DE EJECUTAR:
 * - En Calificaciones: al acceder al índice [2] obtendremos la tercera calificación ingresada,
 *   y `.length` devolverá 5.
 * - En Equipo de trabajo: `[0]` devolverá el primer nombre, `[equipo.length - 1]` devolverá
 *   el cuarto nombre (índice 3), y `.length` devolverá 4.
 *
 * PREGUNTA DE ANÁLISIS:
 * ¿Por qué la tercera posición utiliza el índice 2?
 * Porque en TypeScript/JavaScript los arreglos utilizan indexación basada en cero (zero-based indexing),
 * donde el primer elemento ocupa el índice 0 (desplazamiento 0 desde el inicio), el segundo el
 * índice 1 y el tercero el índice 2.
 */

console.log('=== RETO 1: DECLARACIÓN Y ACCESO ===\n');

// --- Bloque A: Calificaciones ---
console.log('--- Bloque A: Calificaciones ---');
const calificaciones: number[] = [];
for (let i = 1; i <= 5; i++) {
  calificaciones.push(parseFloat(prompt(`Ingrese la calificación ${i}: `)));
}

console.log('Arreglo completo:', calificaciones);
console.log(`Tercera calificación (índice 2): ${calificaciones[2]}`);
console.log(`Cantidad almacenada: ${calificaciones.length}\n`);

// --- Bloque B: Equipo de trabajo ---
console.log('--- Bloque B: Equipo de trabajo ---');
const equipo: string[] = [];
for (let i = 1; i <= 4; i++) {
  equipo.push(prompt(`Ingrese el nombre del integrante ${i}: `));
}

console.log(`Primer integrante: ${equipo[0]}`);
console.log(`Último integrante (usando length): ${equipo[equipo.length - 1]}`);
console.log(`Cantidad de integrantes: ${equipo.length}`);
