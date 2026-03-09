const express = require('express');
const config = require('./config/env.js');
const bodyParser = require('body-parser');
const cors = require('cors');

const UserRoutes = require('./routes/route.js');

// Import models and associations
require('./models/associations');

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.send({
        message: 'API is running',
        environment: config.environment
    });
});

app.use('/', UserRoutes);

// Middleware para métodos não permitidos
app.use((req, res) => {
    res.status(405).json({
        statusCode: 405,
        error: 'Method Not Allowed',
        message: `Método ${req.method} não é permitido para esta rota`
    });
});

module.exports = app;