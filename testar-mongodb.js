require('dotenv').config();
const mongoose = require('mongoose');

async function testarConexao() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('================================');
        console.log('MongoDB conectado com sucesso!');
        console.log('Banco:', mongoose.connection.name);
        console.log('Host:', mongoose.connection.host);
        console.log('================================');

        await mongoose.disconnect();
    } catch (erro) {
        console.error('Erro na conexão:', erro.message);
        process.exitCode = 1;
    }
}

testarConexao();