import {Router} from 'express';
import autorController from '../controllers/autorController.js';
// import authMiddleware from '../middlewares/authMiddleware.js';

const autorRoutes = Router();

autorRoutes.get('/', autorController.selecionar);
autorRoutes.post('/', autorController.criar);
autorRoutes.put('/:id', autorController.atualizar);
autorRoutes.delete('/:id', autorController.deletar);
autorRoutes.get('/:id', autorController.selecionarPorId);

export default autorRoutes;