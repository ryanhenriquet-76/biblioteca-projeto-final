import 'dotenv/config';
import express from 'express';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import autorRoutes from './routes/autorRoutes.js';
import editoraRoutes from './routes/editoraRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import livroRoutes from './routes/livroRoutes.js';

const port = 3000;

const app = express();
	
app.use(express.json());
app.use('/users', userRoutes);
app.use('/auth', authRoutes);   
app.use('/autor', autorRoutes);
app.use('/editoras', editoraRoutes);
app.use('/cliente', clienteRoutes);
app.use('/livro', livroRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
