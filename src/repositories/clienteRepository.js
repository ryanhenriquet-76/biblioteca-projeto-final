import pool from "../configs/Database.js";

const clienteRepository = {
  selecionar: async () => {
    const sql = "SELECT id, nome, email FROM clientes ORDER BY id DESC;";
    const rows = await pool.execute(sql);
    return rows[0];
  },
  selecionarPorId: async (clienteId) => {
    const sql = "SELECT id, nome, email FROM clientes WHERE id = ?;";
    const rows = await pool.execute(sql, [clienteId]);
    return rows[0];
  },
  deletar: async (clienteId) => {
    const sql = "DELETE FROM clientes WHERE id = ?;";
    const resultado = await pool.execute(sql, [clienteId]);
    return resultado[0];
  },
  criar: async (nome, cpf, email, telefone, endereco) => {
    const sql = "INSERT INTO clientes (nome, cpf, email, telefone, endereco) VALUES (?, ?, ?, ?, ?);";
    const resultado = await pool.execute(sql, [nome.trim(), cpf.trim(), email ?? null,  telefone ?? null, endereco ?? null]);
    return resultado[0];
  },
    atualizar: async (clienteId, nome, cpf, email, telefone, endereco) => {
    const sql = "UPDATE clientes SET nome = ?, cpf = ?, email = ?, telefone = ?, endereco = ? WHERE id = ?;";
    const resultado = await pool.execute(sql, [nome.trim(), cpf.trim(), email ?? null,  telefone ?? null, endereco ?? null, clienteId]);
    return resultado[0];
  } 
};

export default clienteRepository;