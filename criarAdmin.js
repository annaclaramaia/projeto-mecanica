const pool = require("./database/database");
const bcrypt = require("bcryptjs");

async function criarAdmin() {
  try {
    // 1. Criptografar a senha "123456"
    const senhaCriptografada = await bcrypt.hash("123456", 8);

    // 2. Inserir no banco
    await pool.query(
      "INSERT INTO usuarios (nome, email, senha, is_admin) VALUES ($1, $2, $3, $4)",
      ["Admin", "admin@teste.com", senhaCriptografada, true]
    );

    console.log("✅ Usuário Admin criado com sucesso!");
    console.log("📧 Email: admin@teste.com");
    console.log("🔑 Senha: 123456");
  } catch (err) {
    console.error("❌ Erro ao criar admin:", err.message);
  } finally {
    // Fechar conexão
    pool.end();
  }
}

criarAdmin();