import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * PREDICCIÓN ANTES DE EJECUTAR:
 * La variable que contiene el precio original NO cambiará después de llamar a la función,
 * porque los datos primitivos (como number) se pasan por valor (se envía una copia).
 */

function duplicarPrecio(precio: number): void {
  precio = precio * 2;
  console.log(`  [Dentro de la función] Precio duplicado localmente: $${precio.toFixed(2)}`);
}

console.log('--- Ejercicio 1: ¿Cambió realmente el precio? ---');

const precioOriginal: number = parseFloat(prompt('Ingrese el precio original del producto ($): '));

console.log(`Antes de llamar a la función -> precioOriginal: $${precioOriginal.toFixed(2)}`);
duplicarPrecio(precioOriginal);
console.log(`Después de llamar a la función -> precioOriginal: $${precioOriginal.toFixed(2)}`);

console.log('\nExplicación:');
console.log('El valor original se mantuvo intacto porque en TypeScript/JavaScript los números');
console.log('se pasan por valor: la función recibe una copia independiente en memoria.');
