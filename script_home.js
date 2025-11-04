let slideIndex = 1;

// Textos correspondentes a cada slide
const textos = [
  {
    titulo: "Aprender Brincando",
    conteudo: `
      Para os pequenos exploradores, temos o <strong>Conecta Kids</strong> — um espaço cheio de jogos educativos,
      histórias narradas e atividades criativas que estimulam o aprendizado com diversão.<br>
      Aqui, aprender é brincar, e cada conquista vira um sorriso.
    `

  },
  {
    titulo: "Equilíbrio e Inspiração",
    conteudo: `
      Para quem vive na correria do dia a dia, o <strong>Conecta+ Equilíbrio</strong> oferece ferramentas práticas
      para organizar o tempo, cuidar de si e acompanhar a família de perto.<br>
      Tenha acesso a planners digitais, dicas de autocuidado, mentorias de carreira e uma comunidade de pessoas
      que acreditam no poder da leveza.
    `
  },
  {
    titulo: "Negócios e Propósito",
    conteudo: `
      Para empreendedores e profissionais que constroem o futuro, o <strong>Conecta Negócios & Campo</strong> traz ferramentas
      de gestão, capacitação e conexão.<br>
      Aprenda, compartilhe experiências e encontre oportunidades para crescer — com responsabilidade e sustentabilidade.
    `
  }
];

// Inicializa o carrossel
document.addEventListener("DOMContentLoaded", function() {
  showSlides(slideIndex);

  // Adiciona eventos de clique nas miniaturas
  document.querySelectorAll(".opac").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const n = parseInt(thumb.getAttribute("data-slide"));
      showSlides(slideIndex = n);
    });
  });
});

function showSlides(n) {
  const slides = document.getElementsByClassName("slides");
  const thumbs = document.getElementsByClassName("opac");
  const textContainer = document.getElementById("text-container");

  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }

  // Esconde todos os slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }

  // Remove destaque das miniaturas
  for (let i = 0; i < thumbs.length; i++) {
    thumbs[i].classList.remove("active");
  }

  // Mostra slide atual e destaca miniatura
  slides[slideIndex - 1].classList.add("active");
  thumbs[slideIndex - 1].classList.add("active");

  // Troca o texto correspondente
  const texto = textos[slideIndex - 1];
  textContainer.style.opacity = "0";
  setTimeout(() => {
    textContainer.innerHTML = `
      <h3>${texto.titulo}</h3>
      <p>${texto.conteudo}</p>
      
    `;
    textContainer.style.opacity = "1";
  }, 300);
}
