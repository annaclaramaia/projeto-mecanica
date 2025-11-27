const jwt = require("jsonwebtoken");
const SECRET_KEY = "26a9b9d7a518e65290b0a8cc9cae3b52bb048b6a5c5a3b668ee5f1a4ea10f5ec8458c419dd82788a306f6113ac14fe31c0a753d371bf10e925b22bbdf0a49a55"; // Em produção, use variáveis de ambiente

exports.verificarToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ error: "Nenhum token fornecido." });

  jwt.verify(token.split(" ")[1], SECRET_KEY, (err, decoded) => {
    if (err) return res.status(500).json({ error: "Falha ao autenticar token." });
    req.userId = decoded.id;
    req.isAdmin = decoded.isAdmin;
    next();
  });
};

exports.verificarAdmin = (req, res, next) => {
  if (!req.isAdmin) {
    return res.status(403).json({ error: "Acesso negado. Apenas administradores." });
  }
  next();
};