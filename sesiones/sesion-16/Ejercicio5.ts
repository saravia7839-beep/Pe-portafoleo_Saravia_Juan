import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * INVESTIGACIÓN Y JUSTIFICACIÓN PARA COPIAR EL ARREGLO EN TYPESCRIPT:
 * Se utiliza el método `.map()` (o el operador spread `[...precios]`).
 * Justificación: `.map()` es nativo de ES5/ES6+, totalmente compatible con cualquier
 * versión de TypeScript, conserva el tipado `number[]` automáticamente y crea un
 * nuevo arreglo en memoria sin tocar ni mutar el original.
 */

// Alternativa A: Modifica directamente el arreglo recibido (Efecto secundario)
function aumentarConEfectoSecundario(precios: number[]): void {
  for (let i = 0; i < precios.length; i++) {
    precios[i] = Number((precios[i] + 0.25).toFixed(2));
  }
}

// Alternativa B: Función segura / pura (Conserva el arreglo original intacto)
function aumentarDeFormaSegura(precios: readonly number[]): number[] {
  return precios.map((precio) => Number((precio + 0.25).toFixed(2)));
}

console.log('--- Ejercicio 5: Función Segura vs. Efecto Secundario (+$0.25) ---');

const listaPrecios: number[] = [];
listaPrecios.push(parseFloat(prompt('Ingrese el precio 1 ($): ')));
listaPrecios.push(parseFloat(prompt('Ingrese el precio 2 ($): ')));
listaPrecios.push(parseFloat(prompt('Ingrese el precio 3 ($): ')));

console.log('\n1. Lista original inicial:', listaPrecios);

// Prueba Alternativa B (Segura)
const preciosNuevosSeguros: number[] = aumentarDeFormaSegura(listaPrecios);
console.log('2. Resultado Alternativa B (Segura):', preciosNuevosSeguros);
console.log('   Lista original tras Alternativa B (intacta):', listaPrecios);

// Prueba Alternativa A (Con efecto secundario)
aumentarConEfectoSecundario(listaPrecios);
console.log('3. Lista original tras Alternativa A (mutada):', listaPrecios);

console.log('\n--- Análisis Final ---');
console.log('• Produce efecto secundario: Alternativa A (altera los datos originales directamente).');
console.log('• Conserva datos originales: Alternativa B (devuelve una copia transformada).');
console.log('• Cuándo usar Alternativa A: Cuando necesitas actualizar un catálogo definitivo en');
console.log('  memoria y ahorrar espacio sin conservar precios antiguos.');
console.log('• Cuándo usar Alternativa B: Para simulaciones, reportes o cotizaciones donde debes');
console.log('  mostrar precios proyectados sin dañar la base de datos original.');
