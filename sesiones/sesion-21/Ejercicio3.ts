import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * EXPLICACIÓN DE LEGIBILIDAD:
 * La sintaxis `string[]` resulta más limpia, directa y fácil de leer en el código diario
 * que `Array<string>`, además de ser el estándar más utilizado en proyectos de TypeScript
 * (reservando `Array<T>` para tipos complejos o genéricos anidados).
 */

console.log('=== RETO 3: TIPOS Y SINTAXIS ===\n');

// --- Bloque A: Asistencia semanal ---
console.log('--- Bloque A: Asistencia semanal (Lunes a Viernes) ---');
const diasSemana: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const asistencia: boolean[] = [];

for (const dia of diasSemana) {
  const resp: string = prompt(`¿Asistió el ${dia}? (s/n): `);
  asistencia.push(resp.trim().toLowerCase() === 's');
}

console.log('Registro completo:', asistencia);
console.log(`Asistencia Lunes: ${asistencia[0]} | Miércoles: ${asistencia[2]} | Viernes: ${asistencia[4]}`);
console.log(`Cantidad de días registrados: ${asistencia.length}\n`);

// --- Bloque B: Dos formas de declarar ---
console.log('--- Bloque B: Dos formas de declarar arreglos ---');
const muni1: string = prompt('Ingrese el municipio 1: ');
const muni2: string = prompt('Ingrese el municipio 2: ');
const muni3: string = prompt('Ingrese el municipio 3: ');

const municipiosCorchetes: string[] = [muni1, muni2, muni3];
const municipiosGenerico: Array<string> = [muni1, muni2, muni3];

console.log(`Segundo municipio con string[]: ${municipiosCorchetes[1]}`);
console.log(`Segundo municipio con Array<string>: ${municipiosGenerico[1]}`);
