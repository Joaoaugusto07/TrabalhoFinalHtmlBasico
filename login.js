
const btnLogin = document.getElementById('btnLogin');
const btnFechar = document.getElementById('btnFechar');
const login = document.getElementById('login');

btnLogin.onclick = function (){
    login.showModal();
}

btnFechar.onclick = function(){
    login.close();
}

let dadosUsuario = [
    {nome: "joao", email: "joao@user.com", senha: "123"},
    {nome: "afonso", email: "afonso@user.com", senha: "1234"},
    {nome: "danilo", email: "danilo@user.com", senha: "12345"},
     {nome: "user", email: "user@user.com", senha: "123456"}
];

const formLogin = document.querySelector('#login form');

formLogin.addEventListener('submit', e => {
    e.preventDefault();

    let msgErro = document.querySelector('.erro');
    if (msgErro) {
        login.removeChild(nsgErro);
    }

    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;

    dadosUsuario.forEach( usuario => {
        if (email === usuario.email && senha == usuario.senha) {
            sessionStorage.setItem('UsuarioLogado', "true");
            sessionStorage.setItem('nomeUsuario', usuario.nome);

            window.location.href = "./admin/estoque.html";
        }
    });

    let UsuarioLogado = sessionStorage.getItem('usuarioLogado');

    if (!usuarioLogado) {
        const erro = document.createElement('p');
        erro.classList.add('erro');
        erro.textContent = "Login ou senha Invalido";
        login.insertBefore(erro, login.firstChild);
        this.reset();
    }

})