(() => {
/*
 * Componente que organiza o campo de texto e o botão de busca.
 * O conteúdo é inserido em um Shadow DOM próprio.
 */

// Cria o template que guarda o campo de pesquisa e seu botão.
const template = document.createElement('template');
// Define o campo de texto, o botão de busca e o ícone de lupa.
template.innerHTML = `
  <link rel="stylesheet" href="components/search/search.css">
  <div class="search">
    <input type="search" id="search-input" placeholder="Qual seu destino?" aria-label="Qual seu destino?" autocomplete="off">
    <button type="button" class="search-btn" aria-label="Buscar">
      <img src="images/search/lupa.png" alt="">
    </button>
  </div>
`;

// Define o elemento personalizado <app-search>.
class SearchComponent extends HTMLElement {
  // Cria o Shadow DOM e insere nele a estrutura do campo de busca.
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('app-search', SearchComponent);

})();
