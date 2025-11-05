    let dados1 = JSON.parse(localStorage.getItem('dados1')) || [];

    let nome = document.getElementById('nome');
    let telefone = document.getElementById('telefone');
    let email = document.getElementById('email');



document.getElementById('formLead').addEventListener('submit', e => {
    e.preventDefault();

    const lead = {
        nome: nome.value,
        telefone: telefone.value,
        email: email.value,
        
    }

    dados1.push(lead);
    localStorage.setItem('dados1', JSON.stringify(dados1));
    atualizarTabela();

});

function atualizarTabela(){
    const tbody = document.querySelector('#tabela1 tbody');
    tbody.innerHTML = "";

    dados1.forEach((lead) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${lead.nome}</td>
            <td>${lead.telefone}</td>
            <td>${lead.email}</td>
            
        `;
        tbody.appendChild(linha);
    });
}
document.getElementById('formLead').addEventListener('submit', e => {
    e.preventDefault();

    const lead = {
        nome: nome.value,
        telefone: telefone.value,
        email: email.value,
       
    };

    if (indiceEdicao === null) {
        // Novo produto
        dados.push(lead);
    } else {
        // Atualização de produto existente
        dados1[indiceEdicao] = lead;
        indiceEdicao = null;
        document.querySelector('#formLead button[type="submit"]').textContent = "Cadastrar Lead";
    }

    localStorage.setItem('dados1', JSON.stringify(dados1));
    atualizarTabela();
    e.target.reset(); // limpa o formulário
    });
    window.onload = atualizarTabela;
