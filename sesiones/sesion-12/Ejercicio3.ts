import promptSync from 'prompt-sync';

const prompt = promptSync();

// Parámetro normal (nombre) seguido de parámetro rest (...telefonos: string[])
function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
  console.log(`\nEstudiante: ${nombre}`);
  console.log('Números telefónicos registrados:');
  telefonos.forEach((telefono, indice) => {
    console.log(`  ${indice + 1}. ${telefono}`);
  });
}

console.log('--- Ejercicio 3: Registro de Números Telefónicos ---');

// Prueba 1: Estudiante con 1 número
const est1: string = prompt('\nNombre del estudiante 1: ');
const tel1_1: string = prompt('  Teléfono 1: ');
registrarTelefonos(est1, tel1_1);

// Prueba 2: Estudiante con 2 números
const est2: string = prompt('\nNombre del estudiante 2: ');
const tel2_1: string = prompt('  Teléfono 1: ');
const tel2_2: string = prompt('  Teléfono 2: ');
registrarTelefonos(est2, tel2_1, tel2_2);

// Prueba 3: Estudiante con 3 números
const est3: string = prompt('\nNombre del estudiante 3: ');
const tel3_1: string = prompt('  Teléfono 1: ');
const tel3_2: string = prompt('  Teléfono 2: ');
const tel3_3: string = prompt('  Teléfono 3: ');
registrarTelefonos(est3, tel3_1, tel3_2, tel3_3);
