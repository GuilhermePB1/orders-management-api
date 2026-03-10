const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController.js');
const { validateCreateOrder, validateUpdateOrder } = require('../middlewares/validation.js');
const { authenticateToken } = require('../middlewares/auth.js');

// Rotas de autenticação (não precisam de token)
router.post('/login', authController.login);
router.post('/register', authController.register); // Opcional - para criar usuários de teste

// Rotas protegidas (precisam de autenticação JWT)
router.post('/order', authenticateToken, validateCreateOrder, require('../controllers/orderController.js').create);
router.get('/order/list', authenticateToken, require('../controllers/orderController.js').getAll);
router.get('/order/:id', authenticateToken, require('../controllers/orderController.js').getById);
router.put('/order/:id', authenticateToken, validateUpdateOrder, require('../controllers/orderController.js').update);
router.delete('/order/:id', authenticateToken, require('../controllers/orderController.js').delete);

module.exports = router;