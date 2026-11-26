const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="./search/search.css">
  <div class="search">
    <input type="search" id="search-input" placeholder="Qual seu destino?" aria-label="Qual seu destino?" autocomplete="off">
    <button type="button" class="search-btn" aria-label="Buscar">
      <img src="images/search/lupa.png" alt="">
    </button>
  </div>
`;

class SearchComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.handleInput = this.handleInput.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  connectedCallback() {
    this.input = this.shadowRoot.querySelector('input');
    this.button = this.shadowRoot.querySelector('.search-btn');
    this.input.addEventListener('input', this.handleInput);
    this.input.addEventListener('keydown', this.handleSubmit);
    this.button.addEventListener('click', this.handleSubmit);
  }

  disconnectedCallback() {
    this.input?.removeEventListener('input', this.handleInput);
    this.input?.removeEventListener('keydown', this.handleSubmit);
    this.button?.removeEventListener('click', this.handleSubmit);
  }

  // Avisa a página a cada letra digitada
  handleInput() {
    this.emitSearch();
  }

  // Enter ou clique na lupa também disparam a busca
  handleSubmit(event) {
    if (event.type === 'keydown' && event.key !== 'Enter') return;
    this.emitSearch();
  }

  emitSearch() {
    this.dispatchEvent(new CustomEvent('search', {
      detail: { value: this.input.value.trim() },
      bubbles: true,
      composed: true,
    }));
  }
}

export { SearchComponent };
