import { empreendedores } from "./dados.js";

const idLogado = Number(sessionStorage.getItem("empreendedorLogado"));

const empreendedor = empreendedores.find((item) => item.id === idLogado);

if (!empreendedor) {
  alert("Não foi possível localizar sua conta.");
  window.location.href = "../pages/login.html";
} else {
  document.getElementById("nome").value = empreendedor.nome || "";
  document.getElementById("nome-loja").value = empreendedor.nomeLoja || "";
  document.getElementById("email").value = empreendedor.email || "";
  document.getElementById("telefone").value = empreendedor.contato || "";
  document.getElementById("nascimento").value = empreendedor.nascimento || "";
  document.getElementById("cidade").value = empreendedor.cidade || "";
  document.getElementById("estado").value = empreendedor.estado || "SP";
  document.getElementById("sobre").value = empreendedor.descricao || "";

  const fotoPerfil = document.getElementById("foto-perfil");

  if (empreendedor.foto) {
    fotoPerfil.src = `../${empreendedor.foto}`;
  }

  const statusVerificado = document.querySelector(".status-verificado");
  const iconeCoroa = document.querySelector(".icone-coroa");

  if (empreendedor.vip) {
    statusVerificado.textContent = "Perfil verificado";
    iconeCoroa.hidden = false;
  } else {
    statusVerificado.textContent = "Perfil não verificado";
    iconeCoroa.hidden = true;
    statusVerificado.style.backgroundColor = "#ccc";
  }
}

const selecionarFoto = document.getElementById("selecionar-foto");
const fotoPerfil = document.getElementById("foto-perfil");

selecionarFoto.addEventListener("change", () => {
  const arquivo = selecionarFoto.files[0];

  if (!arquivo) return;

  if (!arquivo.type.startsWith("image/")) {
    alert("Selecione uma imagem válida.");
    selecionarFoto.value = "";
    return;
  }

  fotoPerfil.src = URL.createObjectURL(arquivo);
});
