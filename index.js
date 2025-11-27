const express = require("express");
const app = express();
const PORT = 3000;

// Importar rotas
const servicoRoutes = require("./routes/servicos");
const authRoutes = require("./routes/auth");

// Middleware para ler JSON
app.use(express.json());

// Servir arquivos estáticos (Frontend)
app.use(express.static("public"));

// Definir rotas da API
app.use("/auth", authRoutes);
app.use("/servicos", servicoRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🌍 Acesse o frontend em http://localhost:${PORT}`);
});