# API de Livros

API RESTful desenvolvida em **Node.js**, utilizando **Express** e **MongoDB** (via **Mongoose**) para gerenciamento de um catálogo de livros.

## Recurso: Livro

Cada livro possui os seguintes campos:

| Campo           | Tipo   | Obrigatório |
|-----------------|--------|-------------|
| titulo          | String | Sim         |
| autor           | String | Sim         |
| anoPublicacao   | Number | Sim         |
| genero          | String | Sim         |

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada)
- [MongoDB](https://www.mongodb.com/try/download/community) instalado localmente **ou** uma conta gratuita no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## Como configurar e rodar localmente

### 1. Instalar as dependências

Na pasta do projeto, rode:

```bash
npm install
```

### 2. Configurar as variáveis de ambiente

Copie o arquivo `.env.example` e renomeie para `.env`:

```bash
cp .env.example .env
```

Depois, edite o `.env` com a sua string de conexão do MongoDB (o arquivo já vem com um exemplo para MongoDB local e outro para MongoDB Atlas).

### 3. Iniciar o servidor

```bash
npm start
```

Se tudo estiver certo, você verá no terminal:

```
Conectado ao MongoDB com sucesso.
Servidor rodando em http://localhost:3000
```

> Dica: durante o desenvolvimento, use `npm run dev` (requer o pacote `nodemon`, já incluso nas dependências) para o servidor reiniciar sozinho a cada alteração de código.

## Endpoints disponíveis

Base URL: `http://localhost:3000/livros`

| Método | Rota          | Descrição                          |
|--------|---------------|-------------------------------------|
| GET    | /livros       | Lista todos os livros               |
| GET    | /livros/:id   | Busca um livro específico pelo ID   |
| POST   | /livros       | Cria um novo livro                  |
| PUT    | /livros/:id   | Atualiza um livro existente         |
| DELETE | /livros/:id   | Remove um livro                     |

## Exemplos de uso (curl)

### Criar um livro (POST)

```bash
curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo": "O Hobbit", "autor": "J.R.R. Tolkien", "anoPublicacao": 1937, "genero": "Fantasia"}'
```

### Listar todos os livros (GET)

```bash
curl http://localhost:3000/livros
```

### Buscar um livro pelo ID (GET)

```bash
curl http://localhost:3000/livros/SEU_ID_AQUI
```

### Atualizar um livro (PUT)

```bash
curl -X PUT http://localhost:3000/livros/SEU_ID_AQUI \
  -H "Content-Type: application/json" \
  -d '{"titulo": "O Hobbit", "autor": "J.R.R. Tolkien", "anoPublicacao": 1937, "genero": "Aventura"}'
```

### Remover um livro (DELETE)

```bash
curl -X DELETE http://localhost:3000/livros/SEU_ID_AQUI
```

## Testando com Postman

1. Importe a URL base `http://localhost:3000/livros`.
2. Para POST e PUT, vá na aba **Body > raw > JSON** e envie um objeto como no exemplo do curl acima.
3. Para GET/DELETE de um item específico, use `http://localhost:3000/livros/{{id}}`, substituindo `{{id}}` pelo `_id` retornado ao criar o livro.

## Tratamento de erros e códigos de status

| Código | Situação                                            |
|--------|------------------------------------------------------|
| 200    | Requisição bem-sucedida (GET, PUT, DELETE)            |
| 201    | Recurso criado com sucesso (POST)                     |
| 400    | Requisição inválida (campos faltando, ID malformado)  |
| 404    | Recurso não encontrado                                |
| 500    | Erro interno do servidor                              |

## Estrutura do projeto

```
api-livros/
├── controllers/
│   └── livroController.js   # Lógica de negócio (CRUD)
├── models/
│   └── Livro.js              # Schema/Model do Mongoose
├── routes/
│   └── livroRoutes.js        # Definição dos endpoints
├── server.js                 # Ponto de entrada da aplicação
├── package.json
├── .env.example
└── README.md
```
