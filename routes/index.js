var express = require('express');
var router = express.Router();
const Equipamento = require('../models/Equipamento');
const popularBancos = require('../popular-bancos');

// Página principal
router.get('/', async function(req, res, next) {
    try {
        const equipamentos = await Equipamento.find(
            {},
            'nome categoria quantidade_disponivel'
        )
        .sort({ nome: 1 })
        .limit(6)
        .lean();

        res.render('index', {
            title: 'Equipamentos disponíveis',
            equipamentos: equipamentos,
            povoamentoConcluido: req.query.povoamento === 'concluido',
            povoamentoExistente: req.query.povoamento === 'existente'
        });

    } catch (erro) {
        next(erro);
    }
});

// Pesquisa de equipamentos
router.get('/buscar', async function(req, res, next) {
    try {
        const nome = (req.query.nome || '').trim();

        if (!nome) {
            return res.redirect('/');
        }

        const equipamentos = await Equipamento.find(
            { $text: { $search: nome } },
            'nome categoria quantidade_disponivel'
        )
        .sort({ nome: 1 })
        .limit(6)
        .lean();

        res.render('index', {
            title: `Resultados da pesquisa: ${nome}`,
            equipamentos: equipamentos,
            pesquisaRealizada: true,
            termoPesquisa: nome
        });

    } catch (erro) {
        next(erro);
    }
});

// Dashboard de equipamentos
router.get('/dashboard', async function(req, res, next) {
    try {
        const [
            total,
            indisponiveis,
            baixaDisponibilidade,
            altaDisponibilidade,
            audio,
            video,
            informatica
        ] = await Promise.all([
            Equipamento.countDocuments(),

            Equipamento.countDocuments({
                quantidade_disponivel: 0
            }),

            Equipamento.countDocuments({
                quantidade_disponivel: {
                    $gt: 0,
                    $lt: 3
                }
            }),

            Equipamento.countDocuments({
                quantidade_disponivel: {
                    $gte: 3
                }
            }),

            Equipamento.countDocuments({
                categoria: 'AUDIO'
            }),

            Equipamento.countDocuments({
                categoria: 'VIDEO'
            }),

            Equipamento.countDocuments({
                categoria: 'INFORMATICA'
            })
        ]);

        res.render('dashboard', {
            title: 'Dashboard de Equipamentos',
            total,
            indisponiveis,
            baixaDisponibilidade,
            altaDisponibilidade,
            audio,
            video,
            informatica
        });

    } catch (erro) {
        next(erro);
    }
});


// Executar povoamento dos bancos pelo menu
router.get('/popular', async function(req, res, next) {
    try {
        const resultado = await popularBancos();

        if (resultado.jaPovoado) {
            return res.redirect('/?povoamento=existente');
        }

        res.redirect('/?povoamento=concluido');

    } catch (erro) {
        next(erro);
    }
});

module.exports = router;