const Order = require('./orderModel');
const Item = require('./itemModel');
const User = require('./userModel');

// Define associations
Order.hasMany(Item, { foreignKey: 'orderId' });
Item.belongsTo(Order, { foreignKey: 'orderId' });

module.exports = { Order, Item, User };