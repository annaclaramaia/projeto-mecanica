# 🔧 Projeto Mecânica

Sistema de gerenciamento de serviços para oficinas mecânicas, desenvolvido com Node.js e PostgreSQL. O sistema conta com autenticação de usuários, controle de acesso (Admin/Usuário) e um painel frontend para gerenciamento (CRUD) de serviços.

## 🚀 Tecnologias Utilizadas

* **Backend:** Node.js, Express
* **Banco de Dados:** PostgreSQL (lib `pg`)
* **Segurança:** JWT (JSON Web Token) e Bcryptjs (Criptografia de senhas)
* **Frontend:** HTML5, CSS3, JavaScript Puro (Vanilla JS)

## 📋 Funcionalidades

* **Autenticação:** Login e Cadastro de usuários com senhas criptografadas.
* **Controle de Acesso:**
    * **Usuários Comuns:** Podem visualizar a lista de serviços.
    * **Administradores:** Podem Cadastrar, Editar e Excluir serviços.
* **CRUD Completo:** Gerenciamento total dos serviços oferecidos.
* **Interface Web:** Painel interativo para uso do sistema.

## ⚙️ Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:
* [Node.js](https://nodejs.org/)
* [PostgreSQL](https://www.postgresql.org/)

## 🔧 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone [https://github.com/annaclaramaia/projeto-mecanica.git](https://github.com/annaclaramaia/projeto-mecanica.git)
cd projeto-mecanica