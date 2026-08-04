// controllers/livroController.js
// Aqui fica a lógica de cada operação (CRUD). As rotas apenas chamam essas funções.

const Livro = require("../models/Livro");

// GET /livros -> lista todos os registros
async function listarLivros(req, res) {
  try {
    const livros = await Livro.find();
    return res.status(200).json(livros);
  } catch (erro) {
    return res.status(500).json({ mensagem: "Erro interno ao buscar livros.", erro: erro.message });
  }
}

// GET /livros/:id -> busca um único registro pelo id
async function buscarLivroPorId(req, res) {
  try {
    const livro = await Livro.findById(req.params.id);

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado." });
    }

    return res.status(200).json(livro);
  } catch (erro) {
    // erro comum aqui: id em formato inválido para o MongoDB
    return res.status(400).json({ mensagem: "ID inválido.", erro: erro.message });
  }
}

// POST /livros -> cria um novo registro
async function criarLivro(req, res) {
  try {
    const { titulo, autor, anoPublicacao, genero } = req.body;

    // Validação manual extra (além da validação do Schema),
    // garantindo que campos obrigatórios não sejam vazios/nulos
    if (!titulo || !autor || !anoPublicacao || !genero) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios: titulo, autor, anoPublicacao, genero.",
      });
    }

    const novoLivro = await Livro.create({ titulo, autor, anoPublicacao, genero });
    return res.status(201).json(novoLivro); // 201 = recurso criado com sucesso
  } catch (erro) {
    // erro de validação do Mongoose (ex: tipo errado, campo faltando)
    if (erro.name === "ValidationError") {
      return res.status(400).json({ mensagem: "Dados inválidos.", erro: erro.message });
    }
    return res.status(500).json({ mensagem: "Erro interno ao criar livro.", erro: erro.message });
  }
}

// PUT /livros/:id -> atualiza um registro existente
async function atualizarLivro(req, res) {
  try {
    const { titulo, autor, anoPublicacao, genero } = req.body;

    if (!titulo || !autor || !anoPublicacao || !genero) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios: titulo, autor, anoPublicacao, genero.",
      });
    }

    const livroAtualizado = await Livro.findByIdAndUpdate(
      req.params.id,
      { titulo, autor, anoPublicacao, genero },
      { new: true, runValidators: true } // "new" retorna o doc já atualizado; "runValidators" aplica as regras do Schema
    );

    if (!livroAtualizado) {
      return res.status(404).json({ mensagem: "Livro não encontrado." });
    }

    return res.status(200).json(livroAtualizado);
  } catch (erro) {
    if (erro.name === "ValidationError") {
      return res.status(400).json({ mensagem: "Dados inválidos.", erro: erro.message });
    }
    return res.status(400).json({ mensagem: "Erro ao atualizar livro.", erro: erro.message });
  }
}

// DELETE /livros/:id -> remove um registro
async function removerLivro(req, res) {
  try {
    const livroRemovido = await Livro.findOneAndDelete({ _id: req.params.id });

    if (!livroRemovido) {
      return res.status(404).json({ mensagem: "Livro não encontrado." });
    }

    return res.status(200).json({ mensagem: "Livro removido com sucesso.", livro: livroRemovido });
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido.", erro: erro.message });
  }
}

module.exports = {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  removerLivro,
};
