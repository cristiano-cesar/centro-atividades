const mongoose = require('mongoose');
require('dotenv').config();

async function conectarMongoDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB conectado com sucesso!');
    } catch (erro) {
        console.error('Erro ao conectar MongoDB:', erro.message);
        throw erro;
    }
}

module.exports = conectarMongoDB;