import editoraRepository from '../repositories/editoraRepositories.js';

const editoraService = {
    recuperarEditoras: async () => {
        try {
            const resultado = await editoraRepository.selecionar();
            return resultado;
        } catch (error) {
            console.log(error);
            
            throw new Error('Erro ao recuperar editoras: ' + error.message);
        }
    },

    recuperarEditoraPorId: async (editoraId) => {
        try {
            const resultado = await editoraRepository.selecionarPorId(editoraId);
            return resultado;
        } catch (error) {
            throw new Error('Erro ao recuperar editora: ' + error.message);
        }
    },

    contarLivrosDaEditora: async (editoraId) => {
        try {
            const resultado = await livroRepository.contarDaEditora(editoraId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao contar livros da editora: ' + error.message);
        }

    },

    removerEditora: async (editoraId) => {
        try{
            const resultado = await editoraRepository.deletar(editoraId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao remover editora: ' + error.message);
        }
    },

    criarEditora: async (editora) => {
        try{
            const resultado = await editoraRepository.criar(editora.nome, editora.cnpj,editora.telefone,editora.cidade);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao criar editora: ' + error.message);
        }
    },

    atualizarEditora: async (editora) => {
        try {
            const resultado = await editoraRepository.atualizar(editora.id, editora.nome, editora.cnpj, editora.telefone, editora.cidade);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao atualizar editora: ' + error.message);
        }
    }
}

export default editoraService;