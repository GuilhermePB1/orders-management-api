const jwt = require('jsonwebtoken');
const { User } = require('../models/associations');

// Middleware para verificar JWT token
const authenticateToken = async (req, res, next) => {
  try {
    // Extrai o token do header Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Token de autenticação não fornecido'
      });
    }

    // Verifica e decodifica o token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sua_chave_secreta_super_segura');

    // Busca o usuário no banco de dados
    const user = await User.findByPk(decoded.userId);
    if (!user) {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Usuário não encontrado'
      });
    }

    // Adiciona o usuário na requisição
    req.user = user;
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Token expirado. Faça login novamente.'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Token inválido'
      });
    }

    return res.status(500).json({
      statusCode: 500,
      error: 'Internal Server Error',
      message: 'Erro interno do servidor'
    });
  }
};

module.exports = { authenticateToken };