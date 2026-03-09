const config = require('./env.js');
const { Sequelize } = require('sequelize');
const mysql = require('mysql2');


const sequelize = new Sequelize(
    config.mysql.database,
    config.mysql.user,
    config.mysql.password,
    {
        host: config.mysql.host,
        port: config.mysql.port,
        dialect: 'mysql',
        dialectModule: mysql,
        logging: false,
        pool: {
            max: 5,
            min: 0,
            acquire: 10000,
            idle: 30000
        }
    }
);

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
})();

module.exports = {Sequelize, sequelize};