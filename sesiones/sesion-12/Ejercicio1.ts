import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función con parámetro rest tipado (...calificaciones: number[])
function sumarCalificaciones(...calificaciones: number[]): number {
  let suma: number = 0;
  for (const nota of calificaciones) {
    suma += nota;
  }
  return suma;
}

console.log('--- Ejercicio 1: Total de Calificaciones Acumuladas ---');

// Prueba 1: Con 2 calificaciones
console.log('Prueba 1 (2 notas):');
const p1_n1: number = parseFloat(prompt('  Nota 1: '));
const p1_n2: number = parseFloat(prompt('  Nota 2: '));
console.log(`  Suma total: ${sumarCalificaciones(p1_n1, p1_n2)}\n`);

// Prueba 2: Con 3 calificaciones
console.log('Prueba 2 (3 notas):');
const p2_n1: number = parseFloat(prompt('  Nota 1: '));
const p2_n2: number = parseFloat(prompt('  Nota 2: '));
const p2_n3: number = parseFloat(prompt('  Nota 3: '));
console.log(`  Suma total: ${sumarCalificaciones(p2_n1, p2_n2, p2_n3)}\n`);

// Prueba 3: Con 4 calificaciones
console.log('Prueba 3 (4 notas):');
const p3_n1: number = parseFloat(prompt('  Nota 1: '));
const p3_n2: number = parseFloat(prompt('  Nota 2: '));
const p3_n3: number = parseFloat(prompt('  Nota 3: '));
const p3_n4: number = parseFloat(prompt('  Nota 4: '));
console.log(`  Suma total: ${sumarCalificaciones(p3_n1, p3_n2, p3_n3, p3_n4)}`);
