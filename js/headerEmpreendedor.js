import { empreendedores } from "./dados.js";

export default function createHeaderEmpreendedor() {
  const headerEmpreendedor = document.getElementById("cabecalho");
  const isSubpage = window.location.pathname.includes("/pages/");
  const root = isSubpage ? ".." : ".";
  const idLogado = Number(sessionStorage.getItem("empreendedorLogado"));
  const empreendedor = empreendedores.find((item) => item.id === idLogado);
  const caminhoLimpo = empreendedor?.foto
    ? empreendedor.foto.replace(/^\.\.\//, "")
    : "assets/img/perfil-padrao.png";
  const fotoPerfil = `${root}/${caminhoLimpo}`;
  headerEmpreendedor.innerHTML = `<div class="container-cabecalho">
        <div class="logo">
          <a href="${root}/index.html">
            <img src="${root}/assets/icons/logo.svg" alt="logo" />
          </a>
        </div>
        <nav class="navegacao">
          <ul>
            <li><a href="${root}/index.html">Início</a></li>
            <li><a href="${root}/pages/catalogo.html">Catálogo</a></li>
            <li><a href="${root}/pages/parceiros.html">Parceiros</a></li>
            <li><a href="${root}/pages/loja.html?id=${idLogado}">Meus produtos</a></li>
            <li>
              <button type="button" id="btnSair" class="btn-sair">Sair</button>
            </li>
            <li>
              <a href="${root}/pages/loja.html?id=${idLogado}" class="perfil-logado">
                <img src="${fotoPerfil}" alt="Foto de perfil">
              </a>
            </li>
          </ul>
        </nav>
      </div>`;
  const btnSair = document.getElementById("btnSair");
  if (btnSair) {
    btnSair.addEventListener("click", () => {
      sessionStorage.removeItem("perfilUsuario");
      sessionStorage.removeItem("usuarioLogado");
      sessionStorage.removeItem("empreendedorLogado");
      window.location.href = `${root}/index.html`;
    });
  }
  let ultimaPosicaoScroll = 0;

  window.addEventListener("scroll", () => {
    if (window.innerWidth > 768) {
      headerEmpreendedor.classList.remove("esconder");
      return;
    }

    const posicaoAtual =
      window.pageYOffset || document.documentElement.scrollTop;

    if (posicaoAtual <= 0) {
      headerEmpreendedor.classList.remove("esconder");
      return;
    }

    if (posicaoAtual > ultimaPosicaoScroll) {
      headerEmpreendedor.classList.add("esconder");
    } else {
      headerEmpreendedor.classList.remove("esconder");
    }
    ultimaPosicaoScroll = posicaoAtual;
  });
}
