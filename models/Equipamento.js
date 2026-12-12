const mongoose = require('mongoose');

const EquipamentoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        required: true,
        enum: ['AUDIO', 'VIDEO', 'INFORMATICA']
    },
    quantidade_disponivel: {
        type: Number,
        required: true,
        min: 0
    },
    detalhes: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, {
    timestamps: {
        createdAt: 'data_criacao',
        updatedAt: 'data_atualizacao'
    }
});

// Índice de texto para pesquisa pelo nome
EquipamentoSchema.index({ nome: 'text' });

module.exports = mongoose.model('Equipamento', EquipamentoSchema);