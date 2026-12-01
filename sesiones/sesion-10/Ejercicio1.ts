


import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función tradicional que recibe largo y ancho como números y retorna el área
function calcularAreaRectangulo(largo: number, ancho: number): number {
  return largo * ancho;
}

console.log('--- Cálculo de Área para Piso Cerámico (San Miguel) ---');

// Primer espacio
const largo1: number = parseFloat(prompt('Ingrese el largo del primer espacio (m): '));
const ancho1: number = parseFloat(prompt('Ingrese el ancho del primer espacio (m): '));
const area1: number = calcularAreaRectangulo(largo1, ancho1);
console.log(`El área del primer espacio (${largo1}m x ${ancho1}m) es de ${area1} m².\n`);

// Segundo espacio
const largo2: number = parseFloat(prompt('Ingrese el largo del segundo espacio (m): '));
const ancho2: number = parseFloat(prompt('Ingrese el ancho del segundo espacio (m): '));
const area2: number = calcularAreaRectangulo(largo2, ancho2);
console.log(`El área del segundo espacio (${largo2}m x ${ancho2}m) es de ${area2} m².`);
