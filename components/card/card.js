const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="${new URL('./card.css', import.meta.url).href}">
  <article class="card">
    <img class="card-img" src="" alt="">
    <div class="card-body">
      <h2 class="card-title"></h2>
      <div class="card-text">
        <p class="card-desc"></p>
        <p class="card-cta">Agende sua viagem!</p>
      </div>
    </div>
  </article>
`;

class CardComponent extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'image', 'description'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute('title') ?? '';
    const img = this.shadowRoot.querySelector('.card-img');
    img.src = this.getAttribute('image') ?? '';
    img.alt = title;
    this.shadowRoot.querySelector('.card-title').textContent = title;
    this.shadowRoot.querySelector('.card-desc').textContent = this.getAttribute('description') ?? '';
  }
}

export { CardComponent };
