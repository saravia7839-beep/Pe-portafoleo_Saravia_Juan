import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función genérica <T> que retorna un nuevo arreglo invertido sin mutar el original
function invertirColeccion<T>(coleccion: readonly T[]): T[] {
  // [...coleccion] crea una copia superficial antes de aplicar .reverse()
  return [...coleccion].reverse();
}

console.log('--- Ejercicio 2: Tienda Galo Usulután (Auditoría de Despacho) ---');

// 1. Prueba con identificadores de despacho alfanuméricos (string[])
const codigosDespacho: string[] = [];
console.log('Ingrese 3 códigos de despacho en orden cronológico:');
codigosDespacho.push(prompt('  Código 1: '));
codigosDespacho.push(prompt('  Código 2: '));
codigosDespacho.push(prompt('  Código 3: '));

const codigosInvertidos: string[] = invertirColeccion(codigosDespacho);
console.log('  Arreglo original (intacto):', codigosDespacho);
console.log('  Arreglo invertido (auditoría):', codigosInvertidos + '\n');

// 2. Prueba con montos de factura en dólares (number[])
const montosFactura: number[] = [];
console.log('Ingrese 3 montos de factura ($):');
montosFactura.push(parseFloat(prompt('  Monto 1 ($): ')));
montosFactura.push(parseFloat(prompt('  Monto 2 ($): ')));
montosFactura.push(parseFloat(prompt('  Monto 3 ($): ')));

const montosInvertidos: number[] = invertirColeccion(montosFactura);
console.log('  Arreglo original (intacto):', montosFactura);
console.log('  Arreglo invertido (auditoría):', montosInvertidos);
