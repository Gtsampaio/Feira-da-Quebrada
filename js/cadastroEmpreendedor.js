const checkbox = document.getElementById("quero-selo");
const botao = document.querySelector(".botao-proximo");

botao.addEventListener("click", (event) => {
  if (checkbox.checked) {
    event.preventDefault();
    window.location.href = "../pages/apoioEmpreendedor.html";
  }
});
