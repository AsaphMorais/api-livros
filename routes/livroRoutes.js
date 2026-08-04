// routes/livroRoutes.js
// Define os endpoints da API e liga cada um à função correspondente do controller.

const express = require("express");
const router = express.Router();

const {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  removerLivro,
} = require("../controllers/livroController");

router.get("/", listarLivros);          // GET    /livros
router.get("/:id", buscarLivroPorId);   // GET    /livros/:id
router.post("/", criarLivro);           // POST   /livros
router.put("/:id", atualizarLivro);     // PUT    /livros/:id
router.delete("/:id", removerLivro);    // DELETE /livros/:id

module.exports = router;
