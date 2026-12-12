


const {
    Participante,
    Espaco,
    Reserva
} = require('./models');

const Equipamento = require('./models/Equipamento');

async function popularBancos() {
    try {
        // Verificar se os bancos já possuem registros
        const totalParticipantes = await Participante.count();
        const totalEspacos = await Espaco.count();
        const totalReservas = await Reserva.count();
        const totalEquipamentos = await Equipamento.countDocuments();

        if (
            totalParticipantes > 0 ||
            totalEspacos > 0 ||
            totalReservas > 0 ||
            totalEquipamentos > 0
        ) {
            return { jaPovoado: true };
        }
        


        // 1. Cadastrar participantes
        const participantes = await Participante.bulkCreate([
            {
                nome: 'Ana Souza',
                email: 'ana.souza@email.com',
                telefone: '21999990001'
            },
            {
                nome: 'Carlos Oliveira',
                email: 'carlos.oliveira@email.com',
                telefone: '21999990002'
            },
            {
                nome: 'Mariana Santos',
                email: 'mariana.santos@email.com',
                telefone: '21999990003'
            }
        ]);

        // 2. Cadastrar espaços
        const espacos = await Espaco.bulkCreate([
            {
                nome: 'Auditório',
                localizacao: 'Bloco A',
                capacidade_pessoas: 100
            },
            {
                nome: 'Laboratório de Informática',
                localizacao: 'Bloco B',
                capacidade_pessoas: 30
            },
            {
                nome: 'Sala de Reuniões',
                localizacao: 'Bloco C',
                capacidade_pessoas: 15
            }
        ]);

        // 3. Cadastrar equipamentos no MongoDB
        const equipamentos = await Equipamento.insertMany([
            {
                nome: 'Microfone sem fio',
                categoria: 'AUDIO',
                quantidade_disponivel: 5,
                detalhes: {
                    marca: 'Shure',
                    conexao: 'Sem fio'
                }
            },
            {
                nome: 'Caixa de som amplificada',
                categoria: 'AUDIO',
                quantidade_disponivel: 2,
                detalhes: {
                    potencia: '500W',
                    conexao: 'Bluetooth'
                }
            },
            {
                nome: 'Mesa de som',
                categoria: 'AUDIO',
                quantidade_disponivel: 0,
                detalhes: {
                    canais: 12,
                    entradas: 'XLR e P10'
                }
            },
            {
                nome: 'Projetor multimídia',
                categoria: 'VIDEO',
                quantidade_disponivel: 4,
                detalhes: {
                    resolucao: 'Full HD',
                    brilho: '4000 lúmens'
                }
            },
            {
                nome: 'Televisor Smart',
                categoria: 'VIDEO',
                quantidade_disponivel: 1,
                detalhes: {
                    tamanho: '55 polegadas',
                    resolucao: '4K'
                }
            },
            {
                nome: 'Câmera digital',
                categoria: 'VIDEO',
                quantidade_disponivel: 0,
                detalhes: {
                    resolucao: '24 MP',
                    armazenamento: 'SD'
                }
            },
            {
                nome: 'Notebook',
                categoria: 'INFORMATICA',
                quantidade_disponivel: 10,
                detalhes: {
                    memoria: '16 GB',
                    armazenamento: '512 GB SSD'
                }
            },
            {
                nome: 'Computador desktop',
                categoria: 'INFORMATICA',
                quantidade_disponivel: 2,
                detalhes: {
                    memoria: '8 GB',
                    armazenamento: '1 TB HD'
                }
            },
            {
                nome: 'Impressora multifuncional',
                categoria: 'INFORMATICA',
                quantidade_disponivel: 1,
                detalhes: {
                    tecnologia: 'Laser',
                    conexao: 'Wi-Fi'
                }
            },
            {
                nome: 'Tablet',
                categoria: 'INFORMATICA',
                quantidade_disponivel: 0,
                detalhes: {
                    tela: '10 polegadas',
                    armazenamento: '128 GB'
                }
            }
        ]);

        // 4. Criar três reservas
        await Reserva.bulkCreate([
            {
                data_uso: '2027-01-15',
                periodo: 'MANHA',
                quantidade: 1,
                status: 'PENDENTE',
                equipamento_mongodb_id: equipamentos[0]._id.toString(),
                participante_id: participantes[0].id,
                espaco_id: espacos[0].id
            },
            {
                data_uso: '2027-01-16',
                periodo: 'TARDE',
                quantidade: 1,
                status: 'CONFIRMADA',
                equipamento_mongodb_id: equipamentos[3]._id.toString(),
                participante_id: participantes[1].id,
                espaco_id: espacos[1].id
            },
            {
                data_uso: '2027-01-17',
                periodo: 'NOITE',
                quantidade: 1,
                status: 'CANCELADA',
                equipamento_mongodb_id: equipamentos[6]._id.toString(),
                participante_id: participantes[2].id,
                espaco_id: espacos[2].id
            }
        ]);

        console.log('Povoamento concluído com sucesso!');
        console.log('3 participantes cadastrados.');
        console.log('3 espaços cadastrados.');
        console.log('10 equipamentos cadastrados.');
        console.log('3 reservas cadastradas.');

        return { jaPovoado: false };

    } catch (erro) {
        console.error('Erro durante o povoamento:', erro);
        throw erro;
    }

}

module.exports = popularBancos;
