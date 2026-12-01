import { produtos, empreendedores } from "./dados.js";

const produtosPorPagina = 8;
const grade = document.querySelector("#produtos-grid");
const busca = document.querySelector("#buscar-produtos");
const formularioBusca = document.querySelector("#form-busca");
const filtros = document.querySelectorAll(".filtro");
const paginacao = document.querySelector("#paginacao");
const numerosPaginas = document.querySelector("#paginas-numeros");
const anterior = document.querySelector("#pagina-anterior");
const proxima = document.querySelector("#pagina-proxima");
const mensagemVazia = document.querySelector("#mensagem-vazia");

let categoriaAtual = "Todas";
let termoBusca = "";
let paginaAtual = 1;

const parametrosURL = new URLSearchParams(window.location.search);
const categoriaURL = parametrosURL.get("categoria");

if (categoriaURL) {
  categoriaAtual = categoriaURL;
}

function obterProdutosFiltrados() {
  return produtos.filter((produto) => {
    const correspondeCategoria =
      categoriaAtual === "Todas" || produto.categoria === categoriaAtual;
    const termo = termoBusca.toLocaleLowerCase("pt-BR");
    const correspondeBusca =
      produto.nome.toLocaleLowerCase("pt-BR").includes(termo) ||
      produto.categoria.toLocaleLowerCase("pt-BR").includes(termo);
    return correspondeCategoria && correspondeBusca;
  });
}

function formatarPreco(preco) {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function renderizarProdutos() {
  const gradeProdutos = document.getElementById("produtos-grid");
  gradeProdutos.classList.remove("animando");
  void gradeProdutos.offsetWidth;
  gradeProdutos.classList.add("animando");

  const filtrados = obterProdutosFiltrados();
  const totalPaginas = Math.ceil(filtrados.length / produtosPorPagina);

  if (paginaAtual > totalPaginas) {
    paginaAtual = Math.max(1, totalPaginas);
  }

  const inicio = (paginaAtual - 1) * produtosPorPagina;
  const produtosPagina = filtrados.slice(inicio, inicio + produtosPorPagina);

  grade.innerHTML = produtosPagina
    .map((produto) => {
      const empreendedor = empreendedores.find(
        (item) => item.id === produto.empreendedorId,
      );
      const seloVip = empreendedor?.vip
        ? `<img src="../assets/icons/verificado.svg" alt="Vendedor VIP" class="selo-vip">`
        : "";

      return `
        <article class="produto-card">
          <a href="detalhes.html?id=${produto.id}" class="produto-imagem" aria-label="Ver detalhes de ${produto.nome}">
            <img src="${produto.imagens?.[0]}" alt="${produto.nome}" loading="lazy">
          </a>
          <div class="produto-info">
            <h2>${produto.nome}</h2>
            <p class="produto-categoria">${produto.categoria}</p>
            <p class="produto-preco">${formatarPreco(produto.preco)}</p>
            <a href="detalhes.html?id=${produto.id}" class="produto-detalhes">
              Ver detalhes
            </a>
          </div>
          ${seloVip}
        </article>
      `;
    })
    .join("");

  mensagemVazia.hidden = filtrados.length > 0;
  paginacao.hidden = filtrados.length === 0;
  renderizarPaginacao(totalPaginas);
}

function renderizarPaginacao(totalPaginas) {
  numerosPaginas.innerHTML = "";

  for (let pagina = 1; pagina <= totalPaginas; pagina++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "pagina-numero";
    botao.textContent = pagina;
    botao.setAttribute("aria-label", `Página ${pagina}`);

    if (pagina === paginaAtual) {
      botao.classList.add("ativo");
      botao.setAttribute("aria-current", "page");
    }

    botao.addEventListener("click", () => {
      paginaAtual = pagina;
      renderizarProdutos();
    });

    numerosPaginas.appendChild(botao);
  }

  anterior.disabled = paginaAtual <= 1;
  proxima.disabled = paginaAtual >= totalPaginas;
}

formularioBusca.addEventListener("submit", (evento) => {
  evento.preventDefault();
  termoBusca = busca.value.trim();
  paginaAtual = 1;
  renderizarProdutos();
});

busca.addEventListener("input", () => {
  termoBusca = busca.value.trim();
  paginaAtual = 1;
  renderizarProdutos();
});

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    categoriaAtual = filtro.dataset.categoria;
    paginaAtual = 1;
    filtros.forEach((item) => {
      item.classList.remove("ativo");
    });
    filtro.classList.add("ativo");
    renderizarProdutos();
  });
});

anterior.addEventListener("click", () => {
  if (paginaAtual > 1) {
    paginaAtual--;
    renderizarProdutos();
  }
});

proxima.addEventListener("click", () => {
  const totalPaginas = Math.ceil(
    obterProdutosFiltrados().length / produtosPorPagina,
  );
  if (paginaAtual < totalPaginas) {
    paginaAtual++;
    renderizarProdutos();
  }
});

filtros.forEach((filtro) => {
  filtro.classList.toggle("ativo", filtro.dataset.categoria === categoriaAtual);
});

document.addEventListener("DOMContentLoaded", () => {
  const btnCadastrar = document.querySelector(".botao-cadastrar");
  const logado = sessionStorage.getItem("usuarioLogado");
  if (logado) {
    btnCadastrar.style.display = "inline-flex";
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("focarBusca") === "true") {
    const inputPesquisa = document.getElementById("buscar-produtos");
    if (inputPesquisa) {
      inputPesquisa.focus();
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }
});

renderizarProdutos();
