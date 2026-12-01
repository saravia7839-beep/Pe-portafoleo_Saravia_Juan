import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función con 'descuento' por defecto en 10 %
function calcularTotalConDescuento(precio: number, descuento: number = 10): number {
  const montoDescuento: number = precio * (descuento / 100);
  return precio - montoDescuento;
}

console.log('--- Ejercicio 2: Librería de San Miguel (Descuentos) ---');

// Prueba 1: Utilizando el descuento predeterminado (10 %)
const precio1: number = parseFloat(prompt('Ingrese el precio de la primera compra ($): '));
const total1: number = calcularTotalConDescuento(precio1);
console.log(`Total a pagar con descuento predeterminado (10 %): $${total1.toFixed(2)}\n`);

// Prueba 2: Proporcionando un porcentaje de descuento distinto
const precio2: number = parseFloat(prompt('Ingrese el precio de la segunda compra ($): '));
const porcentajeCustom: number = parseFloat(prompt('Ingrese el porcentaje de descuento especial (%): '));
const total2: number = calcularTotalConDescuento(precio2, porcentajeCustom);
console.log(`Total a pagar con descuento especial (${porcentajeCustom} %): $${total2.toFixed(2)}`);
