//Fução tela de login
function fazerLogin() {
  event.preventDefault();

  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;

  let dados = JSON.parse(localStorage.getItem("usuarioCadastrado"));

  if (dados && dados.email === email && dados.senha === senha) {
    localStorage.setItem("usuarioLogado", dados.nome);

    window.location.href = "home.html";
  } else {
    alert("Usuário ou senha inválidos!");
  }
}

// Função tela de cadastro
function cadastrar(event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;
  let confirmarSenha = document.getElementById("confirmarSenha").value;

  if (senha !== confirmarSenha) {
    alert("As senhas não coincidem!");
    return;
  }

  const dadosemail = {
    nome: nome,
    email: email,
    senha: senha,
  };

  localStorage.setItem("usuarioCadastrado", JSON.stringify(dadosemail));

  alert("Cadastro realizado com sucesso!");

  window.location.href = "index.html";
}

// Busca usuário salvo
const usuario = localStorage.getItem("usuarioLogado");

const nomeUsuario = document.getElementById("nomeUsuario");
const btnLoginLogout = document.getElementById("btnLoginLogout");

if (usuario) {
  nomeUsuario.textContent = usuario;
  btnLoginLogout.textContent = "Sair";

  btnLoginLogout.addEventListener("click", function (event) {
    event.preventDefault();

    localStorage.removeItem("usuarioLogado");

    // Recarrega a página
    window.location.reload();
  });
} else {
  nomeUsuario.textContent = "Visitante";
  btnLoginLogout.textContent = "Entrar";
  btnLoginLogout.href = "index.html";
}
function logout() {
  localStorage.removeItem("usuarioLogado");
  window.location.reload();
}

// Exibe os dados do usuário no perfil
const dados = JSON.parse(localStorage.getItem("usuarioCadastrado"));

if (dados) {
  document.getElementById("nomeAssociado").textContent = dados.nome;
  document.getElementById("emailAssociado").textContent = dados.email;
}