let cardContainer = document.querySelector("#cards-container");
let buscaInput = document.querySelector("#busca-input");
let welcomeMessage = document.querySelector("#welcome-message");
cardContainer.classList.add("hidden");
let loader = document.querySelector("#loader");
let plataformaSelect = document.querySelector("#plataforma-select");
plataformaSelect.classList.add('hidden'); // Adiciona a classe para esconder no início
let platformIcons = document.querySelector("#platform-icons");
let dados = [];

// Função para buscar e carregar os dados iniciais do JSON
async function carregarDados() {
    let resposta = await fetch("data.json");
    // Esconde a tela de boas-vindas e mostra o loader
    welcomeMessage.style.display = 'none';
    platformIcons.style.display = 'none';
    loader.style.display = 'block';

    try {
        if (!resposta.ok) {
            throw new Error(`HTTP error! status: ${resposta.status}`);
        }
        dados = await resposta.json();
    } finally {
        // Esconde o loader e mostra a tela de boas-vindas
        loader.style.display = 'none';
        welcomeMessage.style.display = 'block';
        platformIcons.style.display = 'flex';
    }
}

// Função para buscar jogos que correspondam ao termo pesquisado (nome, descrição, etc.)
function iniciarBusca() {
    const termoBusca = buscaInput.value.toLowerCase();
    const plataformaFiltro = plataformaSelect.value;

    const resultados = dados.filter(dado => {
        const buscaTextoValida = termoBusca === '' ||
            dado.Nome.toLowerCase().includes(termoBusca) ||
            dado.Descrição.toLowerCase().includes(termoBusca) ||
            dado.Desenvolvedora.toLowerCase().includes(termoBusca) ||
            dado.Editora.toLowerCase().includes(termoBusca);

        // Verifica se a plataforma foi selecionada e se o jogo inclui essa plataforma
        // O método some() verifica se pelo menos um elemento no array passa no teste
        const buscaPlataformaValida = plataformaFiltro === '' ||
            dado.Plataformas.some(p => p.includes(plataformaFiltro));

        // O jogo só aparece se ambas as condições forem verdadeiras
        return buscaTextoValida && buscaPlataformaValida;
    });

    renderizarCards(resultados);
}

function renderizarCards(dadosParaRenderizar) {
    // Limpa os cards existentes antes de renderizar os novos
    welcomeMessage.style.display = "none"; // Esconde a mensagem de boas-vindas
    platformIcons.style.display = "none"; // Esconde os ícones das plataformas
    cardContainer.classList.remove("hidden");
    plataformaSelect.classList.remove('hidden'); // Remove a classe para mostrar o seletor
    cardContainer.innerHTML = "";

    if (dadosParaRenderizar.length === 0) {
        cardContainer.innerHTML = `<p style="text-align: center; font-size: 1.2rem; color: var(--tertiary-color);">Nenhum jogo encontrado.</p>`;
        return;
    }

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card"); 
        article.innerHTML = `
            <div class="card-header">
                <h2>${dado.Nome}</h2>
                <img src="${dado.imagem}" alt="Capa do jogo ${dado.Nome}" class="game-image">
            </div>
            <p>${dado.Descrição}</p> <p><strong>Ano de Lançamento:</strong> ${dado["Ano de lançamento"]}</p> <p><strong>Desenvolvedora:</strong> ${dado.Desenvolvedora}</p> <p><strong>Editora:</strong> ${dado.Editora}</p> <p><strong>Plataformas:</strong> ${dado.Plataformas.join(", ")}</p> <a href="${dado.link}" target="_blank">Saiba Mais</a> `
        cardContainer.appendChild(article);
    }
}

// Função para limpar a busca e mostrar todos os jogos novamente
function limparBusca() {
    buscaInput.value = ""; // Limpa o campo de texto
    plataformaSelect.value = ""; // Reseta o filtro de plataforma
    platformIcons.style.display = "none"; // Garante que os ícones não reapareçam
    welcomeMessage.style.display = "none"; // Garante que a mensagem de boas-vindas não reapareça
    renderizarCards(dados); // Renderiza todos os jogos novamente
}

// Carrega todos os jogos quando a página é aberta pela primeira vez
carregarDados();