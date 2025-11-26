# 🎬 CineBase: Catálogo de Filmes Interativo

[![Status do Projeto](https://img.shields.io/badge/Status-Concluído-brightgreen)](https://github.com/DevDanielG/landing-page) 
[![Tecnologias](https://img.shields.io/badge/Tecnologias-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)]()
[![Desenvolvedor](https://img.shields.io/badge/Desenvolvedor-Daniel%20Silva-1DB954)](https://github.com/DevDanielG)

## 📝 Descrição

Este projeto é um catálogo de filmes estático (dados de um arquivo `data.json` local) desenvolvido com **JavaScript Vanilla**, CSS moderno e usabilidade. O objetivo foi criar uma interface limpa e responsiva capaz de pesquisar filmes pelo título, sinopse ou ano.

O desenvolvimento foi conduzido com uma abordagem **User-Centric**, onde as funcionalidades foram implementadas para otimizar a interação do usuário.

## 💡 Metodologia e Destaque

A essência deste projeto reside na combinação de uma forte visão de UX com a eficiência da IA, permitindo focar na qualidade do código e da experiência de uso.

### Foco em UX (User Experience)

As funcionalidades de busca são o principal diferencial do projeto, implementadas a partir da observação de melhores práticas de usabilidade:

| Problema de UX Identificado | Solução Implementada em JavaScript |
| :--- | :--- |
| Necessidade de interação rápida no campo de busca (dispensar o clique). | Implementação da **busca por tecla 'Enter'** via *event listener* `keydown`. |
| Desejo de *feedback* imediato durante a digitação. | Implementação da **busca em tempo real** através do *event listener* `input`, filtrando os resultados dinamicamente. |
| Garantia de visualização agradável em diferentes telas. | Uso de CSS **Grid (`auto-fit`) e Flexbox** para um layout responsivo dos cards. |

### Produtividade com Gemini Code Assist

O desenvolvimento foi acelerado pelo uso estratégico do **Gemini Code Assist**. A ferramenta foi essencial para:

* **Aceleração:** Gerar a *boilerplate* das funções e a estrutura de *event listeners*.
* **Foco na Lógica:** Reduzir o tempo gasto com sintaxe e *debugging* de baixo nível, permitindo que o foco principal fosse na **lógica de filtragem** (`realizarBusca`) e na **manipulação do DOM** (`renderizarCards`).

## 🚀 Tecnologias Utilizadas

* `HTML5` (Estrutura Semântica)
* `CSS3` (Estilização com *Dark Theme* moderno e uso de Grid/Flexbox)
* `JavaScript (ES6+)` (Lógica de Busca, `fetch` e manipulação de DOM)
* **Dados:** `data.json` (Dados estáticos com links para o IMDb).

---

## 🔧 Como Rodar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/DevDanielG/landing-page.git](https://github.com/DevDanielG/landing-page.git)
    ```
2.  **Entre na pasta:**
    ```bash
    cd landing-page 
    ```
3.  **Abra o arquivo:**
    Abra o arquivo `index.html` em seu navegador para iniciar a aplicação.