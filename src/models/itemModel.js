const db = require('../config/database.js');
const { DataTypes } = db.Sequelize;

// Tabela do Banco de Dados para os Itens do Pedido
const Item = db.sequelize.define('Item', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  orderId: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Orders',
      key: 'orderId'
    }
  },
  idItem: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'productId'
  },
  quantidadeItem: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'quantity'
  },
  valorItem: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'price'
  }
}, {
  tableName: 'Items',
  timestamps: false
});

Item.sync({ force: false });

module.exports = Item;