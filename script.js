let slideAtual = 0;

const slides = document.querySelectorAll(".slide");
const pontos = document.querySelectorAll(".ponto");

function mostrarSlide(indice) {
    if (slides.length === 0) return;

    slideAtual = (indice + slides.length) % slides.length;

    slides.forEach((slide, index) => {
        slide.classList.toggle("ativo", index === slideAtual);
    });

    pontos.forEach((ponto, index) => {
        ponto.classList.toggle("ativo", index === slideAtual);
    });
}

function mudarSlide(direcao) {
    mostrarSlide(slideAtual + direcao);
}

function irParaSlide(indice) {
    mostrarSlide(indice);
}

document.addEventListener("DOMContentLoaded", () => {
    mostrarSlide(0);
});


/* =====================================
   CARROSSEL DE AVALIAÇÕES
===================================== */

const trilhoAvaliacoes = document.getElementById("avaliacoesTrilho");
const paginacaoAvaliacoes = document.getElementById("avaliacoesPaginacao");

const botaoAnterior = document.querySelector(".anterior-avaliacao");
const botaoProximo = document.querySelector(".proxima-avaliacao");

let indiceAvaliacao = 0;

function quantidadeVisivel() {
    return window.innerWidth <= 768 ? 1 : 3;
}

function atualizarCarrossel() {

    const cards = trilhoAvaliacoes.querySelectorAll(".avaliacao-card");
    const visiveis = quantidadeVisivel();

    const limite = Math.max(0, cards.length - visiveis);

    indiceAvaliacao = Math.min(indiceAvaliacao, limite);

    const card = cards[0];

    if (!card) return;

    const larguraCard = card.offsetWidth;
    const espacamento = 15;

    trilhoAvaliacoes.style.transform =
        `translateX(-${indiceAvaliacao * (larguraCard + espacamento)}px)`;

    paginacaoAvaliacoes.innerHTML = "";

    for (let i = 0; i <= limite; i++) {

        const ponto = document.createElement("button");

        ponto.classList.add("ponto-avaliacao");

        if (i === indiceAvaliacao) {
            ponto.classList.add("ativo");
        }

        ponto.addEventListener("click", () => {
            indiceAvaliacao = i;
            atualizarCarrossel();
        });

        paginacaoAvaliacoes.appendChild(ponto);
    }
}

botaoAnterior.addEventListener("click", () => {

    const limite = Math.max(
        0,
        trilhoAvaliacoes.children.length - quantidadeVisivel()
    );

    indiceAvaliacao =
        indiceAvaliacao > 0 ? indiceAvaliacao - 1 : limite;

    atualizarCarrossel();
});

botaoProximo.addEventListener("click", () => {

    const limite = Math.max(
        0,
        trilhoAvaliacoes.children.length - quantidadeVisivel()
    );

    indiceAvaliacao =
        indiceAvaliacao < limite ? indiceAvaliacao + 1 : 0;

    atualizarCarrossel();
});

window.addEventListener("resize", atualizarCarrossel);


/* =====================================
   SELEÇÃO DE ESTRELAS
===================================== */

let notaSelecionada = 0;

const estrelas = document.querySelectorAll(
    "#selecaoEstrelas button"
);

estrelas.forEach((estrela) => {

    estrela.addEventListener("click", () => {

        notaSelecionada = Number(estrela.dataset.nota);

        atualizarEstrelas();

    });

});

function atualizarEstrelas() {

    estrelas.forEach((estrela) => {

        const nota = Number(estrela.dataset.nota);

        estrela.classList.toggle(
            "selecionada",
            nota <= notaSelecionada
        );

    });

}


/* =====================================
   CONTADOR DE CARACTERES
===================================== */

const textoAvaliacao = document.getElementById("textoAvaliacao");
const contadorAvaliacao = document.getElementById("contadorAvaliacao");

textoAvaliacao.addEventListener("input", () => {

    contadorAvaliacao.textContent = textoAvaliacao.value.length;

});


/* =====================================
   ENVIAR AVALIAÇÃO
===================================== */

const formularioAvaliacao = document.getElementById("formAvaliacao");
const mensagemAvaliacao = document.getElementById("mensagemAvaliacao");

formularioAvaliacao.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nome = document.getElementById("nomeAvaliacao").value.trim();
    const comentario = textoAvaliacao.value.trim();

    if (notaSelecionada === 0) {

        mensagemAvaliacao.textContent = "Por favor, selecione uma nota.";
        return;

    }

    const novaAvaliacao = document.createElement("div");

    novaAvaliacao.classList.add("avaliacao-card");

    const estrelasTexto = "★".repeat(notaSelecionada);

    const inicial = nome.charAt(0).toUpperCase();

    const nomeSeguro = document.createElement("strong");
    nomeSeguro.textContent = nome;

    const comentarioSeguro = document.createElement("p");
    comentarioSeguro.textContent = comentario;

    const estrelasElemento = document.createElement("div");
    estrelasElemento.classList.add("avaliacao-estrelas");
    estrelasElemento.textContent = estrelasTexto;

    const cliente = document.createElement("div");
    cliente.classList.add("avaliacao-cliente");

    const circulo = document.createElement("span");
    circulo.classList.add("cliente-inicial");
    circulo.textContent = inicial;

    cliente.appendChild(circulo);
    cliente.appendChild(nomeSeguro);

    novaAvaliacao.appendChild(estrelasElemento);
    novaAvaliacao.appendChild(comentarioSeguro);
    novaAvaliacao.appendChild(cliente);

    trilhoAvaliacoes.appendChild(novaAvaliacao);

    indiceAvaliacao = trilhoAvaliacoes.children.length - quantidadeVisivel();

    atualizarCarrossel();

    formularioAvaliacao.reset();

    notaSelecionada = 0;
    atualizarEstrelas();

    contadorAvaliacao.textContent = "0";

    mensagemAvaliacao.textContent = "Sua avaliação foi adicionada com sucesso!";

});


/* INICIALIZAÇÃO */

atualizarCarrossel();
