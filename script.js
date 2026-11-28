
let slideAtual = 0;

const slides = document.querySelectorAll(".slide");
const pontos = document.querySelectorAll(".ponto");

function mostrarSlide(indice) {

    // Verifica se existem imagens
    if (slides.length === 0) return;

    // Calcula o próximo slide, mantendo o loop
    slideAtual = (indice + slides.length) % slides.length;

    // Atualiza todas as imagens
    slides.forEach((slide, index) => {
        slide.classList.toggle("ativo", index === slideAtual);
    });

    // Atualiza os indicadores
    pontos.forEach((ponto, index) => {
        ponto.classList.toggle("ativo", index === slideAtual);
    });
}

// Avançar ou voltar
function mudarSlide(direcao) {
    mostrarSlide(slideAtual + direcao);
}

// Escolher um slide pelo indicador
function irParaSlide(indice) {
    mostrarSlide(indice);
}

// Inicia o carrossel na primeira imagem
mostrarSlide(0);
