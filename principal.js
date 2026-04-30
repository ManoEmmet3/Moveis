const banners = [
  "🌱 Os melhores móveis ecológicos do Brasil!",
  "💰 Qualidade com preço acessível!",
  "♻️ Sustentabilidade que transforma sua casa!",
  "🚚 Entregamos para todo o país!"
];

let bannerAtual = 0;
const elemento = document.querySelector("#mensagem");

function trocaBanner() {
  elemento.classList.remove("ativo");

  setTimeout(() => {
    elemento.textContent = banners[bannerAtual];
    elemento.classList.add("ativo");

    bannerAtual = (bannerAtual + 1) % banners.length;
  }, 300);
}

// inicia
trocaBanner();
setInterval(trocaBanner, 2500);