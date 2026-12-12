const {
    Participante,
    Espaco,
    Reserva
} = require('./models');

const Equipamento = require('./models/Equipamento');

console.log('Modelos carregados:');
console.log('Participante:', Participante.name);
console.log('Espaco:', Espaco.name);
console.log('Reserva:', Reserva.name);
console.log('Equipamento:', Equipamento.modelName);