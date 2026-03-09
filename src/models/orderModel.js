const db = require('../config/database.js');
const { DataTypes } = db.Sequelize;

// Tabela do Banco de Dados para os Pedidos(Orders)
const Order = db.sequelize.define('Order', {
  numeroPedido: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
    field: 'orderId'
  },
  valorTotal: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'value'
  },
  dataCriacao: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'creationDate'
  }
}, {
  tableName: 'Orders',
  timestamps: false
});

// Sincroniza o modelo com o banco de dados
Order.sync({ force: false });

module.exports = Order;