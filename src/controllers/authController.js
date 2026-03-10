const jwt = require('jsonwebtoken');
const { User } = require('../models/associations');

// Controlador de Autenticação
class AuthController {
    // Método para fazer login
    static async login(req, res) {
        try {
            const { username, password } = req.body;

            // Validação básica
            if (!username || !password) {
                return res.status(400).json({
                    statusCode: 400,
                    error: 'Bad Request',
                    message: 'Username e password são obrigatórios'
                });
            }

            // Busca o usuário no banco
            const user = await User.findOne({ where: { username } });
            if (!user) {
                return res.status(401).json({
                    statusCode: 401,
                    error: 'Unauthorized',
                    message: 'Credenciais inválidas'
                });
            }

            // Verifica a senha
            const isPasswordValid = await user.checkPassword(password);
            if (!isPasswordValid) {
                return res.status(401).json({
                    statusCode: 401,
                    error: 'Unauthorized',
                    message: 'Credenciais inválidas'
                });
            }

            // Gera o JWT token
            const token = jwt.sign(
                {
                    userId: user.id,
                    username: user.username
                },
                process.env.JWT_SECRET || 'sua_chave_secreta_super_segura',
                {
                    expiresIn: '24h' // Token válido por 24 horas
                }
            );

            // Retorna o token
            res.status(200).json({
                message: 'Login realizado com sucesso',
                token: token,
                user: {
                    id: user.id,
                    username: user.username
                }
            });

        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                error: 'Internal Server Error',
                message: 'Erro interno do servidor'
            });
        }
    }

    // Método para registrar um novo usuário (opcional - para testes)
    static async register(req, res) {
        try {
            const { username, password } = req.body;

            // Validação básica
            if (!username || !password) {
                return res.status(400).json({
                    statusCode: 400,
                    error: 'Bad Request',
                    message: 'Username e password são obrigatórios'
                });
            }

            // Verifica se o usuário já existe
            const existingUser = await User.findOne({ where: { username } });
            if (existingUser) {
                return res.status(409).json({
                    statusCode: 409,
                    error: 'Conflict',
                    message: 'Usuário já existe'
                });
            }

            // Cria o usuário (a senha será criptografada automaticamente pelo hook)
            const user = await User.create({ username, password });

            res.status(201).json({
                message: 'Usuário criado com sucesso',
                user: {
                    id: user.id,
                    username: user.username
                }
            });

        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                error: 'Internal Server Error',
                message: 'Erro interno do servidor'
            });
        }
    }
}

module.exports = {
    login: AuthController.login,
    register: AuthController.register
};