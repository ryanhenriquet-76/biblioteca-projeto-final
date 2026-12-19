import livroService from "../services/livroService.js";
import Livro from "../models/livro.js";

const livroController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await livroService.recuperarLivros();

            res.status(200).json({
                message: 'Livros recuperados com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao recuperar livros',
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const livroId = Number(req.params.id);

        try {
            const livro = await livroService.recuperarLivroPorId(livroId);

            if (!livro) {
                return res.status(404).json({
                    message: 'Livro não encontrado'
                });
            }

            res.status(200).json({
                message: 'Livro recuperado com sucesso',
                data: livro
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao recuperar livro',
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const livroId = Number(req.params.id);

        try {
            const resultado = await livroService.removerLivro(livroId);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Livro não encontrado'
                });
            }

            res.status(200).json({
                message: 'Livro removido com sucesso'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao remover livro',
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id } = req.body;

        try {
            if (!titulo?.trim() || !autor_id || !editora_id) {
                return res.status(400).json({
                    message: 'Título, autor_id e editora_id são obrigatórios'
                });
            }

            const livro = new Livro(titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id);
            const resultado = await livroService.criarLivro(livro);

            res.status(201).json({
                message: 'Livro criado com sucesso',
                data: {
                    id: resultado.insertId
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao criar livro',
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const livroId = Number(req.params.id);
        const { titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id } = req.body;

        try {
            if (!titulo?.trim() || !autor_id || !editora_id) {
                return res.status(400).json({
                    message: 'Título, autor_id e editora_id são obrigatórios'
                });
            }

            const livro = new Livro(titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id, livroId);
            const resultado = await livroService.atualizarLivro(livro);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Livro não encontrado'
                });
            }

            res.status(200).json({
                message: 'Livro atualizado com sucesso'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro ao atualizar livro',
                error: error.message
            });
        }
    }
};

export default livroController;