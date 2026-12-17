// Observatório do Rio Utinga — interações e animações

// Cabeçalho muda de cor ao rolar a página
const topo = document.querySelector(".topo");
const aoRolar = () => topo && topo.classList.toggle("rolado", window.scrollY > 40);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// Menu no celular
const botaoMenu = document.querySelector(".abrir-menu");
if (botaoMenu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = document.body.classList.toggle("menu-aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
  });
  document.querySelectorAll(".menu a").forEach((link) =>
    link.addEventListener("click", () => document.body.classList.remove("menu-aberto"))
  );
}

// Elementos aparecem suavemente quando entram na tela
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// Números que contam até o valor final
const contar = (el) => {
  const alvo = Number(el.dataset.contar);
  const duracao = 1600;
  const inicio = performance.now();
  const passo = (agora) => {
    const p = Math.min((agora - inicio) / duracao, 1);
    const suave = 1 - Math.pow(1 - p, 3);
    el.textContent = (el.dataset.prefixo || "") + Math.round(alvo * suave) + (el.dataset.sufixo || "");
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};
const observadorNumeros = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        contar(entrada.target);
        observadorNumeros.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll("[data-contar]").forEach((el) => observadorNumeros.observe(el));

// Filtro local dos municípios apresentados na tabela de saneamento
const buscaMunicipios = document.querySelector("[data-busca-municipios]");
if (buscaMunicipios) {
  const linhasMunicipios = document.querySelectorAll("[data-municipio]");
  const statusBusca = document.querySelector("#status-busca-municipios");
  const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  buscaMunicipios.addEventListener("input", () => {
    const termo = normalizar(buscaMunicipios.value.trim());
    let encontrados = 0;

    linhasMunicipios.forEach((linha) => {
      const corresponde = normalizar(linha.dataset.municipio).includes(termo);
      linha.hidden = !corresponde;
      if (corresponde) encontrados += 1;
    });

    statusBusca.textContent = termo
      ? `${encontrados} ${encontrados === 1 ? "município encontrado" : "municípios encontrados"}.`
      : `${encontrados} municípios disponíveis.`;
  });
}

// Ano atual no rodapé
document.querySelectorAll(".ano").forEach((el) => (el.textContent = new Date().getFullYear()));
