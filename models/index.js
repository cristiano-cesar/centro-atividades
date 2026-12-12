const Participante = require('./Participante');
const Espaco = require('./Espaco');
const Reserva = require('./Reserva');

Participante.hasMany(Reserva, {
    foreignKey: {
        name: 'participante_id',
        allowNull: false
    },
    as: 'reservas'
});

Reserva.belongsTo(Participante, {
    foreignKey: {
        name: 'participante_id',
        allowNull: false
    },
    as: 'participante'
});

Espaco.hasMany(Reserva, {
    foreignKey: {
        name: 'espaco_id',
        allowNull: false
    },
    as: 'reservas'
});

Reserva.belongsTo(Espaco, {
    foreignKey: {
        name: 'espaco_id',
        allowNull: false
    },
    as: 'espaco'
});

module.exports = { Participante, Espaco, Reserva }