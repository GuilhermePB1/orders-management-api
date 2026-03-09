const Joi = require('joi');

// Esquema de validação para itens
const itemSchema = Joi.object({
    idItem: Joi.alternatives().try(
        Joi.string().required(),
        Joi.number().integer().required()
    ).messages({
        'any.required': 'idItem é obrigatório',
        'alternatives.match': 'idItem deve ser uma string ou número inteiro'
    }),
    quantidadeItem: Joi.number().integer().min(1).required().messages({
        'number.base': 'quantidadeItem deve ser um número',
        'number.integer': 'quantidadeItem deve ser um número inteiro',
        'number.min': 'quantidadeItem deve ser pelo menos 1',
        'any.required': 'quantidadeItem é obrigatório'
    }),
    valorItem: Joi.number().positive().required().messages({
        'number.base': 'valorItem deve ser um número',
        'number.positive': 'valorItem deve ser um valor positivo',
        'any.required': 'valorItem é obrigatório'
    })
});

// Esquema de validação para criação de pedido
const createOrderSchema = Joi.object({
    numeroPedido: Joi.string().required().messages({
        'string.base': 'numeroPedido deve ser uma string',
        'any.required': 'numeroPedido é obrigatório'
    }),
    valorTotal: Joi.number().positive().required().messages({
        'number.base': 'valorTotal deve ser um número',
        'number.positive': 'valorTotal deve ser um valor positivo',
        'any.required': 'valorTotal é obrigatório'
    }),
    dataCriacao: Joi.date().iso().required().messages({
        'date.base': 'dataCriacao deve ser uma data válida',
        'date.format': 'dataCriacao deve estar no formato ISO',
        'any.required': 'dataCriacao é obrigatória'
    }),
    items: Joi.array().items(itemSchema).min(1).required().messages({
        'array.base': 'items deve ser um array',
        'array.min': 'items deve conter pelo menos 1 item',
        'any.required': 'items é obrigatório'
    })
});

// Esquema de validação para atualização de pedido
const updateOrderSchema = Joi.object({
    valorTotal: Joi.number().positive().messages({
        'number.base': 'valorTotal deve ser um número',
        'number.positive': 'valorTotal deve ser um valor positivo'
    }),
    items: Joi.array().items(itemSchema).min(1).messages({
        'array.base': 'items deve ser um array',
        'array.min': 'items deve conter pelo menos 1 item'
    })
}).or('valorTotal', 'items').messages({
    'object.missing': 'Pelo menos um campo (valorTotal ou items) deve ser fornecido'
});

// Middleware de validação
const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));
            return res.status(400).json({
                statusCode: 400,
                error: 'Bad Request',
                message: 'Dados de entrada inválidos',
                details: errors
            });
        }
        next();
    };
};

module.exports = {
    validateCreateOrder: validate(createOrderSchema),
    validateUpdateOrder: validate(updateOrderSchema)
};