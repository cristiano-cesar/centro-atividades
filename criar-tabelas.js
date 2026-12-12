const sequelize = require('./config/database');
const { Participante, Espaco, Reserva } = require('./models');

async function criarTabelas() {
    try {
        await sequelize.authenticate();

        console.log('Conexão MySQL estabelecida.');

        await sequelize.sync();

        console.log('Tabelas criadas com sucesso!');
        console.log('Participante');
        console.log('Espaco');
        console.log('Reserva');

    } catch (erro) {
        console.error('Erro ao criar tabelas:', erro);
    } finally {
        await sequelize.close();
    }
}

criarTabelas();