import pool from '../configs/Database.js';

const editoraRepository = {
    selecionar: async () => {
        const sql = 'SELECT * FROM editoras ORDER BY nome;';
        const [rows] = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (editoraId) => {
        const sql = 'SELECT * FROM editoras WHERE id = ?;';
        const [rows] = await pool.execute(sql, [editoraId]);
        return rows[0][0];
    },
    deletar: async (editoraId) => {
        const sql = 'DELETE FROM editoras WHERE id = ?;'; 
        const [resultado] = await pool.execute(sql, [editoraId]);
        return resultado[0];
    },
    criar: async (nome, cnpj, telefone, cidade) => {
        const sql = 'INSERT INTO editoras (nome, cnpj, telefone, cidade) VALUES (?, ?, ?, ?);';
        const [resultado] = await pool.execute(sql, [nome.trim(), cnpj || null, telefone || null, cidade || null]);
        return resultado[0];
    },
    atualizar: async (editoraId, nome, cnpj, telefone, cidade) => {
        const sql = 'UPDATE editoras SET nome = ?, cnpj = ?, telefone = ?, cidade = ? WHERE id = ?;';
        const [resultado] = await pool.execute(sql, [nome.trim(), cnpj || null, telefone || null, cidade || null, editoraId]);
        return resultado[0];
    }

}
export default editoraRepository;