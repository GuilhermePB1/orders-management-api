const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController.js');
const { validateCreateOrder, validateUpdateOrder } = require('../middlewares/validation.js');

//Criar novo pedido
router.post('/order', validateCreateOrder, orderController.create);

//Listar todos os pedidos
router.get('/order/list', orderController.getAll);

//Obter dados do pedido
router.get('/order/:id', orderController.getById);

//Atualizar pedido
router.put('/order/:id', validateUpdateOrder, orderController.update);

//Deletar pedido
router.delete('/order/:id', orderController.delete);

module.exports = router;