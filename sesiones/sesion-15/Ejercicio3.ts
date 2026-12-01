import promptSync from 'prompt-sync';

const prompt = promptSync();

// Función genérica identidad<T>
function identidad<T>(valor: T): T {
  return valor;
}

console.log('--- Ejercicio 3: Sistema de Registro Académico UNIVO ---');

// 1. Prueba con cadena (string) - DUI de estudiante
const duiEntrada: string = prompt('Ingrese el DUI del estudiante (ej. 01234567-8): ');
const duiExplicito: string = identidad<string>(duiEntrada); // Invocación explícita <string>
const duiInferido = identidad(duiEntrada);                  // Invocación inferida
console.log(`  DUI -> Explícito: ${duiExplicito} | Inferido: ${duiInferido} (Tipo: ${typeof duiInferido})\n`);

// 2. Prueba con número (number) - Código de carnet numérico
const carnetEntrada: number = parseInt(prompt('Ingrese el código numérico de carnet: '));
const carnetExplicito: number = identidad<number>(carnetEntrada); // Invocación explícita <number>
const carnetInferido = identidad(carnetEntrada);                  // Invocación inferida
console.log(`  Carnet -> Explícito: ${carnetExplicito} | Inferido: ${carnetInferido} (Tipo: ${typeof carnetInferido})\n`);

// 3. Prueba con booleano (boolean) - Estado de solvencia
const solvenciaTexto: string = prompt('¿El estudiante está solvente? (s/n): ');
const estaSolvente: boolean = solvenciaTexto.toLowerCase() === 's';
const solvenciaExplicita: boolean = identidad<boolean>(estaSolvente); // Invocación explícita <boolean>
const solvenciaInferida = identidad(estaSolvente);                    // Invocación inferida
console.log(`  Solvencia -> Explícita: ${solvenciaExplicita} | Inferida: ${solvenciaInferida} (Tipo: ${typeof solvenciaInferida})`);
