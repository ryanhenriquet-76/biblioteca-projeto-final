import pool from '../configs/Database.js';

const livroRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id FROM livros ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (livroId) => {
        const sql = 'SELECT id, titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id FROM livros WHERE id = ?;';
        const rows = await pool.execute(sql, [livroId]);
        return rows[0];
    },
    deletar: async (livroId) => {
        const sql = 'DELETE FROM livros WHERE id = ?;';
        const resultado = await pool.execute(sql, [livroId]);
        return resultado[0];
    },
    criar: async (titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id) => {
        const sql = 'INSERT INTO livros (titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id) VALUES (?, ?, ?, ?, ?, ?, ?);';
        const resultado = await pool.execute(sql, [titulo.trim(), isbn ?? null, ano_publicacao ?? null, genero ?? null, quantidade ?? 1, autor_id, editora_id]);
        return resultado[0];
    },
    atualizar: async (livroId, titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id) => {
        const sql = 'UPDATE livros SET titulo = ?, isbn = ?, ano_publicacao = ?, genero = ?, quantidade = ?, autor_id = ?, editora_id = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [titulo.trim(), isbn ?? null, ano_publicacao ?? null, genero ?? null, quantidade ?? 1, autor_id, editora_id, livroId]);
        return resultado[0];
    }
}

export default livroRepository;