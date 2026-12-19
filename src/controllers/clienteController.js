import clienteService from "../services/clienteService.js";
import Cliente from "../models/cliente.js";

const clienteController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await clienteService.recuperarClientes();

            res.status(200).json({
                message: 'Clientes recuperados com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao recuperar clientes',
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const clienteId = Number(req.params.id);

        try {
            const cliente = await clienteService.recuperarClientePorId(clienteId);

            if (!cliente) {
                return res.status(404).json({
                    message: 'Cliente não encontrado'
                });
            }

            res.status(200).json({
                message: 'Cliente recuperado com sucesso',
                data: cliente
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao recuperar cliente',
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const clienteId = Number(req.params.id);

        try {
            const resultado = await clienteService.removerCliente(clienteId);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Cliente não encontrado'
                });
            }

            res.status(200).json({
                message: 'Cliente removido com sucesso'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao remover cliente',
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, cpf, email, telefone, endereco } = req.body;

        try {
            if (!nome?.trim() || !cpf?.trim()) {
                return res.status(400).json({
                    message: 'Nome e CPF são obrigatórios'
                });
            }

            const cliente = new Cliente(nome, cpf, email, telefone, endereco);
            const resultado = await clienteService.criarCliente(cliente);

            res.status(201).json({
                message: 'Cliente criado com sucesso',
                data: {
                    id: resultado.insertId
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao criar cliente',
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const clienteId = Number(req.params.id);
        const { nome, cpf, email, telefone, endereco } = req.body;

        try {
            if (!nome?.trim() || !cpf?.trim()) {
                return res.status(400).json({
                    message: 'Nome e CPF são obrigatórios'
                });
            }

            const cliente = new Cliente(nome, cpf, email, telefone, endereco, clienteId);
            const resultado = await clienteService.atualizarCliente(cliente);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Cliente não encontrado'
                });
            }

            res.status(200).json({
                message: 'Cliente atualizado com sucesso'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao atualizar cliente',
                error: error.message
            });
        }
    }
};

export default clienteController;