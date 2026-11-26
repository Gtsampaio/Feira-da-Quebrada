
import { empreendedores } from "./dados.js";

const formularioLogin = document.getElementById("formulario-login");

formularioLogin.addEventListener("submit", (event) => {
  event.preventDefault();
  
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  const usuarios = [
    {
      usuario: "anasouza@gmail.com",
      senha: "anasouza123",
      empreendedorId: 1,
    },
  ];

  const credenciais = usuarios.find(
    (item) => item.usuario === usuario && item.senha === senha
  );

  if (credenciais) {
    const empreendedor = empreendedores.find(
      (item) => item.id === credenciais.empreendedorId
    );

    if (!empreendedor) {
      alert("Empreendedor não encontrado!");
      return;
    }

    sessionStorage.setItem("perfilUsuario", "empreendedor");
    sessionStorage.setItem("usuarioLogado", usuario);
    sessionStorage.setItem("empreendedorLogado", empreendedor.id);

    window.location.href = "../index.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
});
