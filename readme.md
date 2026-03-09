# Orders Management API

API REST para gerenciamento completo de pedidos, desenvolvida em Node.js com Express e Sequelize. Este projeto foi criado com base nas especificações técnicas de uma vaga de estágio, implementando todas as funcionalidades obrigatórias e algumas melhorias adicionais.

## 📋 Sobre o Projeto

Sistema completo para gestão de pedidos com relacionamento de itens, validação de dados, tratamento adequado de erros HTTP e persistência em banco de dados MySQL. A API segue as melhores práticas REST e inclui mapeamento correto entre dados de entrada (português) e armazenamento (inglês).

## 🚀 Funcionalidades

### ✅ Requisitos Obrigatórios (CRUD Completo)
- **Criar pedido** - POST `/order`
- **Listar pedidos** - GET `/order/list`
- **Obter pedido específico** - GET `/order/:id`
- **Atualizar pedido** - PUT `/order/:id`
- **Deletar pedido** - DELETE `/order/:id`

### ✅ Melhorias Implementadas
- **Validação robusta** de entrada com Joi
- **Status HTTP adequados** (201, 204, 400, 404, 405, 500)
- **Headers REST apropriados** (Location, Content-Type)
- **Respostas de erro padronizadas**
- **Relacionamento Order ↔ Items**
- **Sincronização automática do banco**

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Sequelize** - ORM para MySQL
- **MySQL** - Banco de dados
- **Joi** - Validação de dados
- **Dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Controle de acesso cross-origin

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- MySQL Server
- npm ou yarn

### Passos para execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SEU_USERNAME/orders-management-api.git
   cd orders-management-api
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure o banco de dados:**
   - Crie um banco MySQL chamado `jitterbitpedidos`
   - Configure as variáveis de ambiente:
   
   Copie o arquivo `.env.example` para `.env` e atualize com suas credenciais:
   ```bash
   cp .env.example .env
   ```
   
   Edite o arquivo `.env` com suas configurações:
   ```env
   NODE_ENV=development
   PORT=3000
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   MYSQL_DATABASE=jitterbitpedidos
   MYSQL_USER=seu_usuario
   MYSQL_PASSWORD=sua_senha
   ```

4. **Execute a aplicação:**
   ```bash
   npm start
   ```

A API estará disponível em `http://localhost:3000`

## 🔧 Scripts Disponíveis

- `npm start` - Inicia a aplicação em produção
- `npm run dev` - Inicia a aplicação em desenvolvimento

## � Variáveis de Ambiente

As variáveis de ambiente são definidas no arquivo `.env`. Um exemplo está disponível em `.env.example`. Para configurar:

```bash
cp .env.example .env
```

### Variáveis Disponíveis

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `NODE_ENV` | Ambiente de execução | `development` |
| `PORT` | Porta do servidor | `3000` |
| `MYSQL_HOST` | Host do MySQL | `localhost` |
| `MYSQL_PORT` | Porta do MySQL | `3306` |
| `MYSQL_DATABASE` | Nome do banco de dados | `jitterbitpedidos` |
| `MYSQL_USER` | Usuário do MySQL | `root` |
| `MYSQL_PASSWORD` | Senha do MySQL | - |

> **⚠️ Importante:** O arquivo `.env` contém credenciais sensíveis e nunca deve ser commitado no repositório. Está configurado no `.gitignore` para proteção.

## �📚 Documentação da API

### Endpoints

#### Criar Pedido
```http
POST /order
Content-Type: application/json

{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

**Resposta (201 Created):**
```json
{
  "message": "Pedido criado com sucesso",
  "order": {
    "orderId": "v10089015vdb-01",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
}
```

#### Listar Todos os Pedidos
```http
GET /order/list
```

#### Obter Pedido Específico
```http
GET /order/{numeroPedido}
```

#### Atualizar Pedido
```http
PUT /order/{numeroPedido}
Content-Type: application/json

{
  "valorTotal": 15000,
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 2,
      "valorItem": 7500
    }
  ]
}
```

#### Deletar Pedido
```http
DELETE /order/{numeroPedido}
```

### Códigos de Status HTTP

- `200` - OK (GET bem-sucedido)
- `201` - Created (POST bem-sucedido)
- `204` - No Content (PUT/DELETE bem-sucedidos)
- `400` - Bad Request (dados inválidos)
- `404` - Not Found (pedido não encontrado)
- `405` - Method Not Allowed (método não suportado)
- `500` - Internal Server Error (erro interno)

## 📁 Estrutura do Projeto

```
orders-management-api/
├── src/
│   ├── config/
│   │   ├── database.js      # Configuração do Sequelize
│   │   └── env.js          # Variáveis de ambiente
│   ├── controllers/
│   │   └── orderController.js  # Lógica dos endpoints
│   ├── middlewares/
│   │   └── validation.js   # Validação de entrada
│   ├── models/
│   │   ├── associations.js # Relacionamentos do Sequelize
│   │   ├── orderModel.js   # Modelo Order
│   │   └── itemModel.js    # Modelo Item
│   ├── routes/
│   │   └── route.js        # Definição das rotas
│   ├── app.js              # Configuração do Express
│   └── server.js           # Inicialização do servidor
├── .env                    # Variáveis de ambiente
├── package.json
├── README.md
└── especificações.md       # Documento original das especificações
```

## 🔍 Validação de Dados

A API inclui validação completa dos dados de entrada:

### Campos Obrigatórios (POST)
- `numeroPedido`: string não vazia
- `valorTotal`: número positivo
- `dataCriacao`: data no formato ISO
- `items`: array com pelo menos 1 item

### Validação de Itens
- `idItem`: string ou número inteiro
- `quantidadeItem`: inteiro ≥ 1
- `valorItem`: número positivo

## 🧪 Testando a API

### Exemplo com cURL

```bash
# Criar pedido
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [{"idItem": "2434", "quantidadeItem": 1, "valorItem": 1000}]
  }'

# Listar pedidos
curl -X GET http://localhost:3000/order/list

# Obter pedido específico
curl -X GET http://localhost:3000/order/v10089015vdb-01
```

## 🤝 Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e de avaliação técnica.

## 👨‍💻 Autor

**Guilherme Porto Barbieri**

Desenvolvido como parte do processo seletivo para vaga de estágio na Jitterbit.

---

⭐ **Este projeto implementa todos os requisitos obrigatórios das especificações técnicas fornecidas para a vaga de estágio, além de incluir melhorias significativas nas melhores práticas de desenvolvimento de APIs REST.**