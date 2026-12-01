import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función reutilizable que recibe el nombre del participante
function mostrarBienvenida(nombreParticipante: string): void {
  console.log('===============================================');
  console.log('   ¡BIENVENIDO/A AL EVENTO UNIVERSITARIO!      ');
  console.log('===============================================');
  console.log(`Participante: ${nombreParticipante}`);
  console.log('Muchas gracias por asistir y formar parte de esta actividad.\n');
}

// Solicitar tres nombres diferentes y llamar a la función tres veces
const participante1: string = prompt('Ingrese el nombre del primer participante: ');
const participante2: string = prompt('Ingrese el nombre del segundo participante: ');
const participante3: string = prompt('Ingrese el nombre del tercer participante: ');

console.log(''); // Salto de línea estético

mostrarBienvenida(participante1);
mostrarBienvenida(participante2);
mostrarBienvenida(participante3);
