
import { empreendedores } from "./dados.js";

const formularioLogin = document.getElementById("formulario-login");
const inputSenha = document.getElementById("senha");
const btnMostrarSenha = document.getElementById("btn-mostrar-senha");
const iconeSenha = document.getElementById("icone-senha");

btnMostrarSenha.addEventListener("click", () => {
  const estaOculta = inputSenha.type === "password";

  if (estaOculta) {
    inputSenha.type = "text";
    iconeSenha.src = "../assets/icons/olho-fechado.png";
    iconeSenha.alt = "Ocultar senha";
    btnMostrarSenha.setAttribute("aria-label", "Ocultar senha");
  } else {
    inputSenha.type = "password";
    iconeSenha.src = "../assets/icons/olho-aberto.png";
    iconeSenha.alt = "Mostrar senha";
    btnMostrarSenha.setAttribute("aria-label", "Mostrar senha");
  }
});

formularioLogin.addEventListener("submit", (event) => {
  event.preventDefault();
  
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  const empreendedor = empreendedores.find(
    (item) => item.email === usuario && item.senha === senha
  );

  if (empreendedor) {
    sessionStorage.setItem("perfilUsuario", "empreendedor");
    sessionStorage.setItem("usuarioLogado", usuario);
    sessionStorage.setItem("empreendedorLogado", empreendedor.id);

    window.location.href = "../index.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
});