import pool from '../configs/Database.js';

const autorRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, nacionalidade, data_nascimento FROM autores ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (autorId) => {
        const sql = 'SELECT id, nome, nacionalidade, data_nascimento FROM autores WHERE id = ?;';
        const rows = await pool.execute(sql, [autorId]);
        return rows[0];
    },
    deletar: async (autorId) => {
        const sql = 'DELETE FROM autores WHERE id = ?;';
        const resultado = await pool.execute(sql, [autorId]);
        return resultado[0];
    },
    criar: async (nome, nacionalidade, data_nascimento) => {
        console.log(nome, nacionalidade, data_nascimento);
        
        const sql = 'INSERT INTO autores (nome, nacionalidade, data_nascimento) VALUES (?, ?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), nacionalidade.trim(), data_nascimento]);
        return resultado[0];
    },
    atualizar: async (autorId, nome, nacionalidade, data_nascimento) => {
        const sql = 'UPDATE autores SET nome = ?, nacionalidade = ?, data_nascimento = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), nacionalidade.trim(), data_nascimento, autorId]);
        return resultado[0];
    }
}

export default autorRepository;