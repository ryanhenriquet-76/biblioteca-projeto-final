import editoraService from '../services/editoraService.js';
import editora from '../models/editora.js';

const editoraController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await editoraService.recuperarEditoras();

            res.status(200).json({
                mensagem: 'Editoras recuperadas com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                mensagem: 'Erro ao recuperar editoras',
                erro: error.message
            });
        }
    },

    selecionarPorId: async (req, res) => {
        const editoraId = Number(req.params.id);

        try {
            const editora = await editoraService.recuperarEditoraPorId(editoraId);

            if (!editora) {
                return res.status(404).json({
                    mensagem: 'Editora não encontrada'
                });
            }
            res.status(200).json({
                mensagem: 'Editora recuperada com sucesso',
                data: editora
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                mensagem: 'Erro ao recuperar editora',
                erro: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const editoraId = Number(req.params.id);
        
        try {
            const livrosCount = await editoraService.contarLivrosDaEditora(editoraId);

            if (livrosCount > 0) {
                return res.status(400).json({
                    mensagem: 'Não é possível deletar a editora, existem livros associados a ela.'
                });
            }

            const resultado = await editoraService.removerEditora(editoraId);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Editora não encontrada'
                });
            }
            res.status(200).json({
                mensagem: 'Editora deletada com sucesso'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                mensagem: 'Erro ao deletar editora',
                erro: error.message
            });
        }
    },

    criar: async (req, res) => {
        const { nome, cnpj, telefone, cidade } = req.body;

        try {
            if (!nome || !nome.trim()) {
                return res.status(400).json({
                    mensagem: 'O campo nome é obrigatório.'
                });
            }

            const cnpjlimpo = cnpj ? String(cnpj).replace(/\D/g, '') : null;
            const editora = new editora(nome, cnpjlimpo, telefone, cidade);
            const resultado = await editoraService.criarEditora(editora);

            res.status(201).json({
                mensagem: 'Editora criada com sucesso',
                data: {
                    id: resultado.insertId,
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                mensagem: 'Erro ao criar editora',
                erro: error.message
            });
        }
    },

    atualizar: async (req, res) => {
        const editoraId = Number(req.params.id);
        const { nome, cnpj, telefone, cidade } = req.body;

        try {
            if (!nome?.trim()) {
                return res.status(400).json({
                    mensagem: 'O campo nome é obrigatório.'
                });
            }

            const cnpjlimpo = cnpj ? String(cnpj).replace(/\D/g, '') : null;
            const editora = new editora(nome, cnpjlimpo, telefone, cidade, editoraId);
            const resultado = await editoraService.atualizarEditora(editora);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Editora não encontrada'
                });
            }

            res.status(200).json({
                message: 'Editora atualizada com sucesso'
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao atualizar editora',
                error: error.message
            });
        }
    }
}

export default editoraController;