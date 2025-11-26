// --- SELEÇÃO DOS ELEMENTOS DO DOM ---
let campoBusca = document.querySelector("header input");
let cardContainer = document.querySelector(".card-container");
let botaoBusca = document.querySelector("header button");

// --- VARIÁVEIS GLOBAIS ---
// Armazena a lista de filmes carregada do JSON.
let dados = [];
 
/**
 * Carrega os dados dos filmes do `data.json` e inicia a renderização inicial.
 * Exibe uma mensagem de erro na UI se a busca falhar.
 */
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Falha ao buscar ou processar os dados dos filmes:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar a lista de filmes. Tente novamente mais tarde.</p>";
    }
}

/**
 * Limpa e renderiza os cards de filmes no container principal.
 * @param {Array<Object>} filmes - A lista de filmes a ser renderizada.
 */
function renderizarCards(filmes) {
    // Limpa a área de cards para evitar duplicatas
    cardContainer.innerHTML = "";

    if (filmes.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum filme encontrado.</p>";
        return;
    }

    filmes.forEach(filme => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${filme.imagem}" alt="Pôster do filme ${filme.titulo}">
            <h2>${filme.titulo}</h2>
            <p class="sinopse">${filme.sinopse}</p>
            <p class="ano">Ano: ${filme.ano}</p>
            <a href="${filme.link}" target="_blank" rel="noopener noreferrer">Ver no IMDB</a>
        `;
        cardContainer.appendChild(card);
    });
}

/**
 * Filtra os filmes pelo título com base no termo de busca e atualiza a tela.
 * A busca não diferencia maiúsculas de minúsculas.
 */
function realizarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const filmesFiltrados = dados.filter(filme => {
        const titulo = filme.titulo.toLowerCase();
        const sinopse = filme.sinopse.toLowerCase();
        const ano = filme.ano.toString();
        return titulo.includes(termoBusca) || sinopse.includes(termoBusca) || ano.includes(termoBusca);
    });
    renderizarCards(filmesFiltrados);
}

// --- EVENT LISTENERS (OUVINTES DE EVENTOS) ---

// Busca ao clicar no botão.
botaoBusca.addEventListener("click", realizarBusca);

// Busca ao pressionar "Enter" no campo de input.
campoBusca.addEventListener("keydown", (event) => {
    if (event.key === 'Enter') {
        realizarBusca();
    }
});

// Realiza a busca dinamicamente enquanto o usuário digita.
// Isso também cobre o caso de limpar o campo, mostrando todos os filmes.
campoBusca.addEventListener("input", realizarBusca);

// --- INICIALIZAÇÃO ---
// Carrega os dados iniciais assim que a página é aberta.
carregarDados();
