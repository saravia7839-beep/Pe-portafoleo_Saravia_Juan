import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función con 'nombre' obligatorio y 'apellido' opcional (?)
function saludarEstudiante(nombre: string, apellido?: string): string {
  if (apellido && apellido.trim() !== '') {
    return `¡Bienvenido/a a la plataforma académica, ${nombre} ${apellido}!`;
  }
  return `¡Bienvenido/a a la plataforma académica, ${nombre}!`;
}

console.log('--- Ejercicio 1: Saludo para Estudiantes ---');

// Prueba 1: Estudiante con nombre y apellido conocido
const nombre1: string = prompt('Ingrese el nombre del primer estudiante: ');
const apellido1: string = prompt('Ingrese el apellido del primer estudiante: ');
console.log(saludarEstudiante(nombre1, apellido1) + '\n');

// Prueba 2: Estudiante del que solo se tiene el nombre (sin enviar apellido)
const nombre2: string = prompt('Ingrese únicamente el nombre del segundo estudiante: ');
console.log(saludarEstudiante(nombre2));
