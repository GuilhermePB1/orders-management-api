const express = require('express');
const config = require('./config/env.js');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes.js');

// Import models and associations
require('./models/associations');

// Sync database
const { sequelize } = require('./config/database');
(async () => {
  try {
    await sequelize.sync({ force: false });
    console.log('Database synced successfully.');
  } catch (error) {
    console.error('Error syncing database:', error);
  }
})();

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.send({
        message: 'Orders Management API - Autenticada com JWT',
        environment: config.environment,
        endpoints: {
            auth: {
                login: 'POST /auth/login',
                register: 'POST /auth/register (opcional)'
            },
            orders: {
                create: 'POST /auth/order',
                list: 'GET /auth/order/list',
                get: 'GET /auth/order/:id',
                update: 'PUT /auth/order/:id',
                delete: 'DELETE /auth/order/:id'
            }
        }
    });
});

// Rotas autenticadas
app.use('/auth', authRoutes);

// Middleware para métodos não permitidos
app.use((req, res) => {
    res.status(405).json({
        statusCode: 405,
        error: 'Method Not Allowed',
        message: `Método ${req.method} não é permitido para esta rota`
    });
});

module.exports = app;