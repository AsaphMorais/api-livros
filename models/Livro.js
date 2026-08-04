// models/Livro.js
// Define o "formato" que todo documento de Livro deve ter no MongoDB,
// incluindo as regras de validação exigidas na atividade.

const mongoose = require("mongoose");

const livroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "O campo 'titulo' é obrigatório."],
      trim: true, // remove espaços em branco extras no início/fim
    },
    autor: {
      type: String,
      required: [true, "O campo 'autor' é obrigatório."],
      trim: true,
    },
    anoPublicacao: {
      type: Number,
      required: [true, "O campo 'anoPublicacao' é obrigatório."],
      min: [0, "O ano de publicação não pode ser negativo."],
    },
    genero: {
      type: String,
      required: [true, "O campo 'genero' é obrigatório."],
      trim: true,
    },
  },
  {
    timestamps: true, // adiciona createdAt e updatedAt automaticamente
  }
);

// mongoose.model() compila o Schema em um Model utilizável
// (ex: Livro.find(), Livro.create(), etc.)
module.exports = mongoose.model("Livro", livroSchema);
