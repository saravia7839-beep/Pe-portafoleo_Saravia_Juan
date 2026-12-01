import promptSync from 'prompt-sync';

const prompt = promptSync();

/**
 * PREDICCIÓN ANTES DE EJECUTAR:
 * El arreglo 'presentes' tendrá CUATRO (4) elementos después de ejecutar la función,
 * porque los arreglos son objetos y se pasan por referencia (ambas variables apuntan
 * al mismo espacio en memoria). Es un comportamiento DIFERENTE al del Ejercicio 1.
 */

const presentes: string[] = ['Ana', 'Carlos', 'Mario'];

function agregarEstudiante(lista: string[], nuevoEstudiante: string): void {
  lista.push(nuevoEstudiante);
}

console.log('--- Ejercicio 2: Lista de Estudiantes Presentes ---');
console.log('Arreglo antes de la función:', presentes, `(Total: ${presentes.length})`);

const nombreNuevo: string = prompt('Ingrese el nombre del nuevo estudiante presente: ');
agregarEstudiante(presentes, nombreNuevo);

console.log('Arreglo después de la función:', presentes, `(Total: ${presentes.length})`);

console.log('\nConclusión:');
console.log('El comportamiento es DIFERENTE al ejercicio anterior: al pasar un arreglo, se');
console.log('comparte la referencia en memoria, por lo que .push() modifica el arreglo original.');
