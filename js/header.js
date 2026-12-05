export default function createHeader() {
  const header = document.getElementById("cabecalho");
  const isSubpage = window.location.pathname.includes("/pages/");
  const root = isSubpage ? ".." : ".";
  header.innerHTML = `<div class="container-cabecalho">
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
            <li><a href="${root}/pages/login.html">Login</a></li>
            <li>
              <button type="button" id="btn-pesquisa-header" class="btn-icone" aria-label="Pesquisar">
                <img src="${root}/assets/icons/lupa.svg" alt="" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </nav>
      </div>`;

  const btnPesquisaHeader = document.getElementById("btn-pesquisa-header");
  if (btnPesquisaHeader) {
    btnPesquisaHeader.addEventListener("click", () => {
      const inputPesquisa = document.getElementById("buscar-produtos");
      if (inputPesquisa) {
        inputPesquisa.focus();
      } else {
        window.location.href = `${root}/pages/catalogo.html?focarBusca=true`;
      }
    });
  }
  let ultimaPosicaoScroll = 0;

  window.addEventListener("scroll", () => {
    if (window.innerWidth > 768) {
      header.classList.remove("esconder");
      return;
    }

    const posicaoAtual =
      window.pageYOffset || document.documentElement.scrollTop;

    if (posicaoAtual <= 0) {
      header.classList.remove("esconder");
      return;
    }

    if (posicaoAtual > ultimaPosicaoScroll) {
      header.classList.add("esconder");
    } else {
      header.classList.remove("esconder");
    }
    ultimaPosicaoScroll = posicaoAtual;
  });
}
