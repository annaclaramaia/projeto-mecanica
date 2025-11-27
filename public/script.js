const API_URL = "http://localhost:3000";

function verificarAuth() {
    const token = localStorage.getItem('token');
    if (!token) window.location.href = 'index.html';
}

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

async function listarServicos() {
    const token = localStorage.getItem('token');
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    
    const res = await fetch(`${API_URL}/servicos`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const servicos = await res.json();
    const lista = document.getElementById('listaServicos');
    lista.innerHTML = '';

    servicos.forEach(s => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${s.nome}</strong> - R$ ${s.preco} <br>
            <small>${s.descricao}</small>
        `;
        
        if (isAdmin) {
            li.innerHTML += `
                <br>
                <button onclick="editar('${s.id}', '${s.nome}', '${s.descricao}', '${s.preco}')" class="btn-edit">Editar</button>
                <button onclick="excluir('${s.id}')" class="btn-delete">Excluir</button>
            `;
        }
        lista.appendChild(li);
    });
}

async function salvarServico() {
    const id = document.getElementById('servicoId').value;
    const nome = document.getElementById('nome').value;
    const descricao = document.getElementById('descricao').value;
    const preco = document.getElementById('preco').value;
    const token = localStorage.getItem('token');

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/servicos/${id}` : `${API_URL}/servicos`;

    const res = await fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ nome, descricao, preco })
    });

    if (res.ok) {
        alert('Salvo com sucesso!');
        limparForm();
        listarServicos();
    } else {
        alert('Erro ao salvar.');
    }
}

function editar(id, nome, descricao, preco) {
    document.getElementById('servicoId').value = id;
    document.getElementById('nome').value = nome;
    document.getElementById('descricao').value = descricao;
    document.getElementById('preco').value = preco;
}

async function excluir(id) {
    if (!confirm('Tem certeza?')) return;
    
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/servicos/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    listarServicos();
}

function limparForm() {
    document.getElementById('servicoId').value = '';
    document.getElementById('nome').value = '';
    document.getElementById('descricao').value = '';
    document.getElementById('preco').value = '';
}