import {Router} from 'express';
import clienteController from '../controllers/clienteController.js';

const clienteRoutes = Router();

clienteRoutes.get('/', clienteController.selecionar);
clienteRoutes.post('/', clienteController.criar);
clienteRoutes.put('/:id', clienteController.atualizar);
clienteRoutes.delete('/:id', clienteController.deletar);
clienteRoutes.get('/:id', clienteController.selecionarPorId);

export default clienteRoutes;