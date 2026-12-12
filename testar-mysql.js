require('dotenv').config();
const sequelize = require('./config/database');

async function testarConexao() {
    try {
        await sequelize.authenticate();

        console.log('================================');
        console.log('MySQL conectado com sucesso!');
        console.log('Banco:', sequelize.config.database);
        console.log('================================');

    } catch (erro) {
        console.error('Erro na conexão MySQL:', erro.message);
    } finally {
        await sequelize.close();
    }
}

testarConexao();