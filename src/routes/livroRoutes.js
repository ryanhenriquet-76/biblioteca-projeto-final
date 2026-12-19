import {Router} from 'express';
import livroController from '../controllers/livroController.js';    

const livroRouter = Router();

livroRouter.get('/', livroController.selecionar);
livroRouter.get('/:id', livroController.selecionarPorId);
livroRouter.delete('/:id', livroController.deletar);
livroRouter.post('/', livroController.criar);
livroRouter.put('/:id', livroController.atualizar);

export default livroRouter;