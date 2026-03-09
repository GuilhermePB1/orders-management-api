const Order = require('./orderModel');
const Item = require('./itemModel');

// Define associations
Order.hasMany(Item, { foreignKey: 'orderId' });
Item.belongsTo(Order, { foreignKey: 'orderId' });

module.exports = { Order, Item };