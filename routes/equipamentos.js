var express = require('express');
var router = express.Router();

const Equipamento = require('../models/Equipamento');

// Exibir detalhes de um equipamento
router.get('/:id', async function(req, res, next) {
    try {
        const equipamento = await Equipamento.findById(
            req.params.id
        ).lean();

        if (!equipamento) {
            return res.status(404).render('error', {
                message: 'Equipamento não encontrado.',
                error: {}
            });
        }

        res.render('equipamentos/detalhes', {
            title: 'Detalhes do equipamento',
            equipamento: equipamento
        });

    } catch (erro) {
        next(erro);
    }
});

// Exibir formulário para alterar quantidade
router.get('/alterar/:id', async function(req, res, next) {
    try {
        const equipamento = await Equipamento.findById(
            req.params.id
        ).lean();

        if (!equipamento) {
            return res.status(404).render('error', {
                message: 'Equipamento não encontrado.',
                error: {}
            });
        }

        res.render('equipamentos/alterar', {
            title: 'Alterar quantidade',
            equipamento: equipamento
        });

    } catch (erro) {
        next(erro);
    }
});

// Atualizar quantidade disponível
router.post('/alterar/:id', async function(req, res, next) {
    try {
        const quantidade = Number(req.body.quantidade_disponivel);

        if (!Number.isInteger(quantidade) || quantidade < 0) {
            return res.status(400).send(
                'Informe uma quantidade inteira igual ou superior a zero.'
            );
        }

        const equipamento = await Equipamento.findByIdAndUpdate(
            req.params.id,
            { $set: { quantidade_disponivel: quantidade } },
            { new: true, runValidators: true }
        );

        if (!equipamento) {
            return res.status(404).send('Equipamento não encontrado.');
        }

        res.redirect('/equipamentos/' + equipamento._id);

    } catch (erro) {
        next(erro);
    }
});

module.exports = router;