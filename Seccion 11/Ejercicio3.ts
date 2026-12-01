import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función con 'carrera' asignada por defecto a Ingeniería en Desarrollo de Software
function registrarEstudiante(
  nombre: string,
  carrera: string = 'Ingeniería en Desarrollo de Software'
): void {
  console.log(`Registro confirmado -> Estudiante: ${nombre} | Carrera: ${carrera}`);
}

console.log('--- Ejercicio 3: Registro de Nuevo Ingreso ---');

// Prueba 1: Usando la carrera por defecto (no se envía el segundo argumento)
const estudiante1: string = prompt('Ingrese el nombre del estudiante (carrera por defecto): ');
registrarEstudiante(estudiante1);

console.log('');

// Prueba 2: Proporcionando una carrera diferente
const estudiante2: string = prompt('Ingrese el nombre del segundo estudiante: ');
const otraCarrera: string = prompt('Ingrese la carrera seleccionada: ');
registrarEstudiante(estudiante2, otraCarrera);
