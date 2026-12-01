import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * ANÁLISIS Y JUSTIFICACIÓN (Acceso fuera de rango):
 * - ¿Qué sucede al consultar departamentos[3]?: Devuelve `undefined` en tiempo de ejecución
 *   porque no existe ningún elemento en esa posición.
 * - Cantidad de elementos: El arreglo contiene 3 elementos.
 * - Índices válidos: 0 ("San Miguel"), 1 ("La Unión") y 2 ("Morazán").
 */

console.log('=== RETO 2: MODIFICACIÓN Y DETECCIÓN DE ERRORES ===\n');

// --- Bloque A: Actualización de precios ---
console.log('--- Bloque A: Actualización de precios escolares ---');
const preciosEscolares: number[] = [];
for (let i = 1; i <= 4; i++) {
  preciosEscolares.push(parseFloat(prompt(`Ingrese el precio del producto escolar ${i} ($): `)));
}

console.log('Arreglo original:', preciosEscolares);

const nuevoPrecioSegundo: number = parseFloat(prompt('Ingrese el nuevo precio para corregir el segundo producto ($): '));
preciosEscolares[1] = nuevoPrecioSegundo; // El segundo producto está en el índice 1

console.log('Arreglo actualizado:', preciosEscolares + '\n');

// --- Bloque B: Acceso fuera de rango ---
console.log('--- Bloque B: Acceso fuera de rango ---');
const departamentos: string[] = ['San Miguel', 'La Unión', 'Morazán'];

console.log('Consulta fuera de rango (departamentos[3]):', departamentos[3]); // undefined
console.log(`Acceso corregido - Último elemento (usando length): ${departamentos[departamentos.length - 1]}`);
console.log(`Total de elementos: ${departamentos.length} | Índices válidos: 0, 1 y 2.`);
