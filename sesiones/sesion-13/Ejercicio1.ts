import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función genérica <T> que recibe un arreglo T[] y devuelve el primer elemento (T | undefined)
function obtenerPrimerElemento<T>(coleccion: T[]): T | undefined {
  return coleccion[0];
}

console.log('--- Ejercicio 1: Banco Agrícola San Miguel (Colas de Espera) ---');

// 1. Cola de nombres de usuarios (string[])
const colaNombres: string[] = [];
console.log('Ingrese 3 nombres para la cola de atención:');
colaNombres.push(prompt('  Usuario 1: '));
colaNombres.push(prompt('  Usuario 2: '));
colaNombres.push(prompt('  Usuario 3: '));

// TypeScript infiere automáticamente que primerUsuario es de tipo string | undefined
const primerUsuario = obtenerPrimerElemento(colaNombres);
console.log(`Primer usuario en atención: ${primerUsuario} (Tipo: ${typeof primerUsuario})\n`);

// 2. Cola de números correlativos de tickets (number[])
const colaTickets: number[] = [];
console.log('Ingrese 3 números correlativos de tickets:');
colaTickets.push(parseInt(prompt('  Ticket 1: ')));
colaTickets.push(parseInt(prompt('  Ticket 2: ')));
colaTickets.push(parseInt(prompt('  Ticket 3: ')));

// TypeScript infiere automáticamente que primerTicket es de tipo number | undefined
const primerTicket = obtenerPrimerElemento(colaTickets);
console.log(`Primer ticket asignado: ${primerTicket} (Tipo: ${typeof primerTicket})`);
