const Order = require('../models/orderModel.js');
const Item = require('../models/itemModel.js');

// Função helper para formatar respostas de erro padronizadas
const sendErrorResponse = (res, statusCode, message, error = null) => {
    const errorResponse = {
        statusCode,
        error: getErrorName(statusCode),
        message
    };

    if (error) {
        errorResponse.details = error.message || error;
    }

    return res.status(statusCode).json(errorResponse);
};

// Mapeamento de códigos de status para nomes de erro
const getErrorName = (statusCode) => {
    const errorNames = {
        400: 'Bad Request',
        404: 'Not Found',
        422: 'Unprocessable Entity',
        500: 'Internal Server Error'
    };
    return errorNames[statusCode] || 'Internal Server Error';
};

// Controlador para os Pedidos (Orders)
class OrderController {
    // Método para criar um novo pedido
    static async createOrder(req, res) {
        try {
            // agora usamos os nomes em português conforme os modelos
            const { numeroPedido, valorTotal, dataCriacao, items } = req.body;
            // Cria o pedido
            const order = await Order.create({ numeroPedido, valorTotal, dataCriacao });
            // Cria os itens associados ao pedido
            if (items && items.length > 0) {
                const itemPromises = items.map(item => {
                    // item já possui idItem/quantidadeItem/valorItem virtuais
                    return Item.create({ ...item, orderId: order.numeroPedido });
                });
                await Promise.all(itemPromises);
            }
            // Transforma a resposta para o formato especificado (em inglês)
            const responseOrder = {
                orderId: order.numeroPedido,
                value: parseFloat(order.valorTotal),
                creationDate: order.dataCriacao,
                items: items ? items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: parseInt(item.quantidadeItem),
                    price: parseFloat(item.valorItem)
                })) : []
            };
            res.set('Location', `/order/${responseOrder.orderId}`);
            res.status(201).json({ message: 'Pedido criado com sucesso', order: responseOrder });
        } catch (error) {
            sendErrorResponse(res, 500, 'Erro ao criar pedido', error);
        }
    }

    // Método para obter um pedido por ID
    static async getOrderById(req, res) {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id, { include: Item });
            if (!order) {
                return sendErrorResponse(res, 404, 'Pedido não encontrado');
            }
            // Transforma para o formato de saída (em inglês)
            const responseOrder = {
                orderId: order.numeroPedido,
                value: parseFloat(order.valorTotal),
                creationDate: order.dataCriacao,
                items: order.Items ? order.Items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: parseInt(item.quantidadeItem),
                    price: parseFloat(item.valorItem)
                })) : []
            };
            res.status(200).json(responseOrder);
        } catch (error) {
            sendErrorResponse(res, 500, 'Erro ao obter pedido', error);
        }
    }

    // Método para listar todos os pedidos
    static async getAllOrders(req, res) {
        try {
            const orders = await Order.findAll({ include: Item });
            // Transforma cada pedido para o formato de saída
            const responseOrders = orders.map(order => ({
                orderId: order.numeroPedido,
                value: parseFloat(order.valorTotal),
                creationDate: order.dataCriacao,
                items: order.Items ? order.Items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: parseInt(item.quantidadeItem),
                    price: parseFloat(item.valorItem)
                })) : []
            }));
            res.status(200).json(responseOrders);
        } catch (error) {
            sendErrorResponse(res, 500, 'Erro ao listar pedidos', error);
        }
    }

    // Método para atualizar um pedido
    static async updateOrder(req, res) {
        try {
            const { id } = req.params;
            const { valorTotal, items } = req.body;
            const order = await Order.findByPk(id);
            if (!order) {
                return sendErrorResponse(res, 404, 'Pedido não encontrado');
            }
            // Atualiza o valor do pedido
            order.valorTotal = valorTotal || order.valorTotal;
            await order.save();
            // Atualiza os itens associados ao pedido
            if (items && items.length > 0) {
                await Item.destroy({ where: { orderId: order.numeroPedido } });
                const itemPromises = items.map(item => {
                    return Item.create({ ...item, orderId: order.numeroPedido });
                });
                await Promise.all(itemPromises);
            }
            // Transforma a resposta
            const responseOrder = {
                orderId: order.numeroPedido,
                value: parseFloat(order.valorTotal),
                creationDate: order.dataCriacao,
                items: items ? items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: parseInt(item.quantidadeItem),
                    price: parseFloat(item.valorItem)
                })) : []
            };
            res.status(204).send(); // No Content - atualização bem-sucedida
        } catch (error) {
            sendErrorResponse(res, 500, 'Erro ao atualizar pedido', error);
        }
    }

    // Método para deletar um pedido
    static async deleteOrder(req, res) {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id);
            if (!order) {
                return sendErrorResponse(res, 404, 'Pedido não encontrado');
            }
            await Item.destroy({ where: { orderId: order.numeroPedido } });
            await order.destroy();
            res.status(204).send(); // No Content - exclusão bem-sucedida
        } catch (error) {
            sendErrorResponse(res, 500, 'Erro ao deletar pedido', error);
        }
    }
}

module.exports = {
    create: OrderController.createOrder,
    getById: OrderController.getOrderById,
    getAll: OrderController.getAllOrders,
    update: OrderController.updateOrder,
    delete: OrderController.deleteOrder
};