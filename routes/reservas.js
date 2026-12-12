
var express = require('express');
var router = express.Router();

const Equipamento = require('../models/Equipamento');
const { Participante, Espaco, Reserva } = require('../models');

// Exibir formulário de reserva
router.get('/:id', async function(req, res, next) {
    try {
        const equipamento = await Equipamento.findById(
            req.params.id,
            'nome categoria quantidade_disponivel'
        ).lean();

        if (!equipamento) {
            return res.status(404).send('Equipamento não encontrado.');
        }

        const espacos = await Espaco.findAll({
            attributes: ['id', 'nome'],
            raw: true
        });
        
        res.render('reservas/nova', {
            title: 'Reservar equipamento',
            equipamento: equipamento,
            espacos: espacos,
            indisponivel: equipamento.quantidade_disponivel === 0
        });

    } catch (erro) {
        next(erro);
    }
});

// Registrar reserva
router.post('/:id', async function(req, res, next) {
    try {
        const equipamento = await Equipamento.findById(
            req.params.id,
            'nome categoria quantidade_disponivel'
        ).lean();

        if (!equipamento) {
            return res.status(404).send('Equipamento não encontrado.');
        }

        const quantidade = Number(req.body.quantidade);
        const espacoId = Number(req.body.espaco_id);
        const { data_uso, periodo } = req.body;

        if (
            equipamento.quantidade_disponivel <= 0 ||
            !Number.isInteger(quantidade) ||
            quantidade < 1 ||
            quantidade > equipamento.quantidade_disponivel ||
            !['MANHA', 'TARDE', 'NOITE'].includes(periodo) ||
            !data_uso ||
            isNaN(Date.parse(data_uso)) ||
            !Number.isInteger(espacoId)
        ) {
            return res.status(400).send('Dados da reserva inválidos.');
        }

        const participante = await Participante.findOne({
            where: { email: 'ana.souza@email.com' }
        });

        if (!participante) {
            return res.status(400).send('Participante não encontrado.');
        }

        const espaco = await Espaco.findByPk(espacoId);

        if (!espaco) {
            return res.status(400).send('Espaço não encontrado.');
        }

        const reserva = await Reserva.create({
            data_uso: data_uso,
            periodo: periodo,
            quantidade: quantidade,
            status: 'PENDENTE',
            equipamento_mongodb_id: equipamento._id.toString(),
            participante_id: participante.id,
            espaco_id: espaco.id
        });

        res.redirect('/reservas/confirmacao/' + reserva.id);

    } catch (erro) {
        next(erro);
    }
});


// Exibir confirmação da reserva
router.get('/confirmacao/:id', async function(req, res, next) {
    try {
        const reserva = await Reserva.findByPk(req.params.id, {
            include: [
                {
                    model: Participante,
                    as: 'participante'
                },
                {
                    model: Espaco,
                    as: 'espaco'
                }
            ],
            raw: true,
            nest: true
        });

        if (!reserva) {
            return res.status(404).send('Reserva não encontrada.');
        }

        const equipamento = await Equipamento.findById(
            reserva.equipamento_mongodb_id,
            'nome categoria'
        ).lean();

        if (!equipamento) {
            return res.status(404).send('Equipamento não encontrado.');
        }

        res.render('reservas/confirmacao', {
            title: 'Reserva realizada',
            reserva: reserva,
            equipamento: equipamento
        });

    } catch (erro) {
        next(erro);
    }
});


// Gerenciamento de reservas
router.get('/', async function(req, res, next) {
    try {
        const reservas = await Reserva.findAll({
            include: [
                {
                    model: Participante,
                    as: 'participante'
                },
                {
                    model: Espaco,
                    as: 'espaco'
                }
            ],
            order: [['data_criacao', 'DESC']]
        });

        const espacos = await Espaco.findAll({
            include: [
                {
                    model: Reserva,
                    as: 'reservas',
                    attributes: ['id'],
                    required: false
                }
            ],
            order: [['nome', 'ASC']]
        });

        const espacosDados = espacos.map(espaco => ({
            nome: espaco.nome,
            totalReservas: espaco.reservas.length
        }));

        const reservasDados = [];

        for (const reserva of reservas) {
            const equipamento = await Equipamento.findById(
                reserva.equipamento_mongodb_id,
                'nome categoria'
            ).lean();

            reservasDados.push({
                ...reserva.toJSON(),
                equipamento: equipamento
            });
        }

        res.render('reservas/index', {
            title: 'Gerenciamento de Reservas',
            reservas: reservasDados,
            espacos: espacosDados
        });

    } catch (erro) {
        next(erro);
    }
});

// Alterar status da reserva
router.post('/status/:id', async function(req, res, next) {
    try {
        const status = req.body.status;

        const statusValidos = [
            'PENDENTE',
            'CONFIRMADA',
            'CANCELADA'
        ];

        if (!statusValidos.includes(status)) {
            return res.status(400).send('Status inválido.');
        }

        const reserva = await Reserva.findByPk(req.params.id);

        if (!reserva) {
            return res.status(404).send('Reserva não encontrada.');
        }

        await reserva.update({
            status: status
        });

        res.redirect('/reservas');

    } catch (erro) {
        next(erro);
    }
});

module.exports = router;
