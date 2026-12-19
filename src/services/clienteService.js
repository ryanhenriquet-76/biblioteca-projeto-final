import clienteRepository from "../repositories/clienteRepository.js";

const clienteService = {
    recuperarClientes: async () => {
        try {
            const resultado = await clienteRepository.selecionar();
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao recuperar clientes: ' + error.message);
        }
    },
    recuperarClientePorId: async (clienteId) => {
        try {
            const resultado = await clienteRepository.selecionarPorId(clienteId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao recuperar cliente por ID: ' + error.message);
        }
    },
    removerCliente: async (clienteId) => {
        try {
            const resultado = await clienteRepository.deletar(clienteId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao remover cliente: ' + error.message);
        }
    },
    criarCliente: async (cliente) => {
        try {
            const resultado = await clienteRepository.criar(cliente.nome, cliente.cpf, cliente.email, cliente.telefone, cliente.endereco);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao criar cliente: ' + error.message);
        }
    },
    atualizarCliente: async (cliente) => {
        try {
            const resultado = await clienteRepository.atualizar(cliente.id, cliente.nome, cliente.cpf, cliente.email, cliente.telefone, cliente.endereco);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao atualizar cliente: ' + error.message);
        }
    }
}

export default clienteService;