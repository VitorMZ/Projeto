const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="${new URL('../search/search.css', import.meta.url).href}">
  <div class="search">
    <input type="search" id="search-input" placeholder="Qual seu destino?" aria-label="Qual seu destino?" autocomplete="off">
    <button type="button" class="search-btn" aria-label="Buscar">
      <img src="../images/search/lupa.png" alt="">
    </button>
  </div>
`;

class SearchComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

export { SearchComponent };
