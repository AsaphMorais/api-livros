// server.js
// Ponto de entrada da aplicação: conecta ao MongoDB e sobe o servidor Express.

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const livroRoutes = require("./routes/livroRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/api-livros";

// Middleware para o Express entender JSON no corpo das requisições (req.body)
app.use(express.json());

// Rota de teste simples, só pra confirmar que a API está no ar
app.get("/", (req, res) => {
  res.status(200).json({ mensagem: "API de Livros no ar!" });
});

// Todas as rotas de /livros ficam registradas aqui
app.use("/livros", livroRoutes);

// Middleware "coringa" para rota não encontrada (404)
app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada." });
});

// Middleware de tratamento de erros genérico (500)
// eslint-disable-next-line no-unused-vars
app.use((erro, req, res, next) => {
  console.error(erro.stack);
  res.status(500).json({ mensagem: "Erro interno do servidor.", erro: erro.message });
});

// Conecta ao MongoDB e só sobe o servidor se a conexão der certo
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Conectado ao MongoDB com sucesso.");
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((erro) => {
    console.error("Erro ao conectar ao MongoDB:", erro.message);
    process.exit(1);
  });
