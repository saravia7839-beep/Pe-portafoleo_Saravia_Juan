import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función flecha que recibe un número y retorna un valor booleano (true si es par)
const esNumeroPar = (numero: number): boolean => {
  return numero % 2 === 0;
};

console.log('--- Verificación de Números Pares (Equipos) ---');

// Primera prueba
const num1: number = parseInt(prompt('Ingrese el primer número de lista: '));
if (esNumeroPar(num1)) {
  console.log(`El número ${num1} es PAR (Equipo A).\n`);
} else {
  console.log(`El número ${num1} es IMPAR (Equipo B).\n`);
}

// Segunda prueba
const num2: number = parseInt(prompt('Ingrese el segundo número de lista: '));
if (esNumeroPar(num2)) {
  console.log(`El número ${num2} es PAR (Equipo A).`);
} else {
  console.log(`El número ${num2} es IMPAR (Equipo B).`);
}
