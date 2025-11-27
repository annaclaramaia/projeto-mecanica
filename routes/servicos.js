const express = require("express");
const router = express.Router();
const pool = require("../database/database");
const { verificarToken, verificarAdmin } = require("../middleware/auth");

// LISTAR (Público ou Protegido? Deixei protegido para usuarios logados)
router.get("/", verificarToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM servicos ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// OBTER UM SERVIÇO
router.get("/:id", verificarToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM servicos WHERE id = $1", [id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CADASTRAR (Apenas Admin)
router.post("/", [verificarToken, verificarAdmin], async (req, res) => {
  const { nome, descricao, preco } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO servicos (nome, descricao, preco) VALUES ($1, $2, $3) RETURNING *",
      [nome, descricao, preco]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// EDITAR (Apenas Admin)
router.put("/:id", [verificarToken, verificarAdmin], async (req, res) => {
  const { id } = req.params;
  const { nome, descricao, preco } = req.body;
  try {
    const result = await pool.query(
      "UPDATE servicos SET nome = $1, descricao = $2, preco = $3 WHERE id = $4 RETURNING *",
      [nome, descricao, preco, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// EXCLUIR (Apenas Admin)
router.delete("/:id", [verificarToken, verificarAdmin], async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM servicos WHERE id = $1", [id]);
    res.json({ message: "Serviço excluído com sucesso." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;