
/* =====================================
   CARROSSEL PRINCIPAL
===================================== */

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

mostrarSlide(0);


/* =====================================
   CARROSSEL DE AVALIAÇÕES
===================================== */

const trilhoAvaliacoes = document.getElementById("avaliacoesTrilho");
const paginacaoAvaliacoes = document.getElementById("avaliacoesPaginacao");

const botaoAnterior = document.querySelector(".anterior-avaliacao");
const botaoProximo = document.querySelector(".proxima-avaliacao");

let indiceAvaliacao = 0;

function quantidadeVisivel() {

    if (window.innerWidth <= 768) {
        return 1;
    }

    return 3;
}

function atualizarCarrossel() {

    if (!trilhoAvaliacoes || !paginacaoAvaliacoes) return;

    const cards = trilhoAvaliacoes.querySelectorAll(".avaliacao-card");

    const visiveis = quantidadeVisivel();

    const limite = Math.max(0, cards.length - visiveis);

    indiceAvaliacao = Math.min(indiceAvaliacao, limite);

    const card = cards[0];

    if (!card) return;

    const larguraCard = card.getBoundingClientRect().width;

    const espacamento = 15;

    trilhoAvaliacoes.style.transform =
        `translateX(-${indiceAvaliacao * (larguraCard + espacamento)}px)`;

    paginacaoAvaliacoes.innerHTML = "";

    for (let i = 0; i <= limite; i++) {

        const ponto = document.createElement("button");

        ponto.type = "button";

        ponto.classList.add("ponto-avaliacao");

        ponto.setAttribute("aria-label", `Ir para avaliação ${i + 1}`);

        if (i === indiceAvaliacao) {
            ponto.classList.add("ativo");
        }

        ponto.addEventListener("click", () => {

            indiceAvaliacao = i;

            atualizarCarrossel();

        });

        paginacaoAvaliacoes.appendChild(ponto);
    }

    if (botaoAnterior) {
        botaoAnterior.disabled = limite === 0;
    }

    if (botaoProximo) {
        botaoProximo.disabled = limite === 0;
    }
}


/* BOTÃO ANTERIOR */

if (botaoAnterior) {

    botaoAnterior.addEventListener("click", () => {

        const limite = Math.max(
            0,
            trilhoAvaliacoes.children.length - quantidadeVisivel()
        );

        indiceAvaliacao =
            indiceAvaliacao > 0 ? indiceAvaliacao - 1 : limite;

        atualizarCarrossel();

    });

}


/* BOTÃO PRÓXIMO */

if (botaoProximo) {

    botaoProximo.addEventListener("click", () => {

        const limite = Math.max(
            0,
            trilhoAvaliacoes.children.length - quantidadeVisivel()
        );

        indiceAvaliacao =
            indiceAvaliacao < limite ? indiceAvaliacao + 1 : 0;

        atualizarCarrossel();

    });

}


/* ATUALIZAR AO REDIMENSIONAR */

window.addEventListener("resize", atualizarCarrossel);


/* =====================================
   FORMULÁRIO DE AVALIAÇÕES
===================================== */

const formulario = document.getElementById("form-comentario");

const campoNome = document.getElementById("comentario-nome");

const campoEmail = document.getElementById("comentario-email");

const campoTexto = document.getElementById("comentario-texto");

const contador = document.getElementById("comentario-contador");

const mensagem = document.getElementById("form-mensagem");

const campoNota = document.querySelector(".campo-nota");

const resumoAvaliacoes = document.getElementById("avaliacoesResumo");


/* CONTADOR DE CARACTERES */

if (campoTexto && contador) {

    campoTexto.addEventListener("input", () => {

        const quantidade = campoTexto.value.length;

        contador.textContent = `${quantidade}/200`;

        contador.classList.toggle("limite", quantidade >= 180);

    });

}


/* =====================================
   SELEÇÃO DE ESTRELAS
===================================== */

const estrelas = document.querySelectorAll(
    '.nota-estrelas input[name="nota"]'
);

let notaSelecionada = 0;

estrelas.forEach((estrela) => {

    estrela.addEventListener("change", () => {

        notaSelecionada = Number(estrela.value);

        if (campoNota) {
            campoNota.classList.remove("invalido");
        }

    });

});


/* =====================================
   ATUALIZAR RESUMO DAS AVALIAÇÕES
===================================== */

function atualizarResumo() {

    if (!trilhoAvaliacoes || !resumoAvaliacoes) return;

    const cards = trilhoAvaliacoes.querySelectorAll(".avaliacao-card");

    let soma = 0;

    cards.forEach((card) => {

        const nota = Number(card.dataset.nota || 5);

        soma += nota;

    });

    const quantidade = cards.length;

    const media = quantidade > 0 ? soma / quantidade : 0;

    resumoAvaliacoes.textContent =
        `★ ${media.toFixed(1).replace(".", ",")} · ${quantidade} avaliações`;

}


/* =====================================
   ENVIAR NOVA AVALIAÇÃO
===================================== */

if (formulario) {

    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        const nome = campoNome.value.trim();

        const email = campoEmail.value.trim();

        const comentario = campoTexto.value.trim();

        mensagem.textContent = "";

        mensagem.classList.remove("erro");

        /* VALIDAR NOME */

        if (nome.length < 2) {

            mensagem.textContent = "Informe seu nome corretamente.";

            mensagem.classList.add("erro");

            campoNome.focus();

            return;

        }

        /* VALIDAR E-MAIL */

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValido) {

            mensagem.textContent = "Informe um e-mail válido.";

            mensagem.classList.add("erro");

            campoEmail.focus();

            return;

        }

        /* VALIDAR NOTA */

        if (notaSelecionada === 0) {

            mensagem.textContent = "Por favor, selecione uma nota.";

            mensagem.classList.add("erro");

            if (campoNota) {
                campoNota.classList.add("invalido");
            }

            return;

        }

        /* VALIDAR COMENTÁRIO */

        if (comentario.length < 3) {

            mensagem.textContent = "Escreva um comentário antes de enviar.";

            mensagem.classList.add("erro");

            campoTexto.focus();

            return;

        }

        /* CRIAR NOVO CARD */

        const novaAvaliacao = document.createElement("div");

        novaAvaliacao.classList.add("avaliacao-card");

        novaAvaliacao.dataset.nota = notaSelecionada;

        /* ESTRELAS */

        const estrelasElemento = document.createElement("div");

        estrelasElemento.classList.add("avaliacao-estrelas");

        estrelasElemento.textContent =
            "★".repeat(notaSelecionada) +
            "☆".repeat(5 - notaSelecionada);

        /* COMENTÁRIO */

        const comentarioElemento = document.createElement("p");

        comentarioElemento.textContent = comentario;

        /* CLIENTE */

        const cliente = document.createElement("div");

        cliente.classList.add("avaliacao-cliente");

        const inicial = document.createElement("span");

        inicial.classList.add("cliente-inicial");

        inicial.textContent = nome.charAt(0).toUpperCase();

        const nomeElemento = document.createElement("strong");

        nomeElemento.textContent = nome;

        cliente.appendChild(inicial);

        cliente.appendChild(nomeElemento);

        /* MONTAR CARD */

        novaAvaliacao.appendChild(estrelasElemento);

        novaAvaliacao.appendChild(comentarioElemento);

        novaAvaliacao.appendChild(cliente);

        trilhoAvaliacoes.appendChild(novaAvaliacao);

        /* ATUALIZAR CARROSSEL */

        indiceAvaliacao = Math.max(
            0,
            trilhoAvaliacoes.children.length - quantidadeVisivel()
        );

        atualizarCarrossel();

        atualizarResumo();

        /* LIMPAR FORMULÁRIO */

        formulario.reset();

        notaSelecionada = 0;

        contador.textContent = "0/200";

        contador.classList.remove("limite");

        if (campoNota) {
            campoNota.classList.remove("invalido");
        }

        /* MENSAGEM DE SUCESSO */

        mensagem.textContent =
            "Sua avaliação foi adicionada com sucesso!";

    });

}


/* =====================================
   INICIALIZAÇÃO
===================================== */

atualizarCarrossel();

atualizarResumo();
