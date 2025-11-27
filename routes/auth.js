const express = require("express");
const router = express.Router();
const pool = require("../database/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "26a9b9d7a518e65290b0a8cc9cae3b52bb048b6a5c5a3b668ee5f1a4ea10f5ec8458c419dd82788a306f6113ac14fe31c0a753d371bf10e925b22bbdf0a49a55";

// Cadastro de Usuário
router.post("/register", async (req, res) => {
  const { nome, email, senha } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(senha, 8);
    await pool.query(
      "INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)",
      [nome, email, hashedPassword]
    );
    res.status(201).send({ message: "Usuário cadastrado com sucesso!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, senha } = req.body;
  try {
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    const user = result.rows[0];

    if (!user) return res.status(404).json({ error: "Usuário não encontrado." });

    const passwordIsValid = await bcrypt.compare(senha, user.senha);
    if (!passwordIsValid) return res.status(401).json({ error: "Senha inválida." });

    const token = jwt.sign({ id: user.id, isAdmin: user.is_admin }, SECRET_KEY, {
      expiresIn: 86400, // 24 horas
    });

    res.status(200).send({ auth: true, token: token, isAdmin: user.is_admin, nome: user.nome });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;