import { btnCompartilhar } from "./compartilhar.js";
import createFooter from "./footer.js";
import createHeaderVisitante from "./header.js";

btnCompartilhar;

async function carregarHeader() {
  const cabecalho = document.getElementById("cabecalho");
  if (!cabecalho) return;
  const perfil = sessionStorage.getItem("perfilUsuario");
  try {
    if (perfil === "empreendedor") {
      const modulo = await import("./headerEmpreendedor.js");
      modulo.default();
    } else {
      createHeaderVisitante();
    }
  } catch (erro) {
    console.error("Erro ao carregar o header:", erro);
    createHeaderVisitante();
  }
}

carregarHeader();
createFooter();
