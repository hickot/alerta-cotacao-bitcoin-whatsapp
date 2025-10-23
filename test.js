// Data inicial
const inicio = new Date('2025-10-23 03:19:57');

// Data final (agora)
const fim = new Date();
console.log('fim: ',fim);

// Calcula diferença em milissegundos
const diffMs = fim - inicio; // ou fim.getTime() - inicio.getTime()

// Converte
const diffSegundos = diffMs / 1000;
const diffMinutos = diffSegundos / 60;
const diffHoras = diffMinutos / 60;

console.log('🕓 Diferença em ms:', diffMs);
console.log('🕓 Diferença em segundos:', diffSegundos.toFixed(2));
console.log('🕓 Diferença em minutos:', diffMinutos.toFixed(2));
console.log('🕓 Diferença em horas:', diffHoras.toFixed(2));
