const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="${new URL('./card.css', import.meta.url).href}">
  <article class="card">
    <img class="card-img" src="" alt="">
    <div class="card-body">
      <h2 class="card-title"></h2>
      <div class="card-text">
        <p class="card-desc"></p>
        <a class="card-cta">Agende sua viagem!</a>
      </div>
    </div>
  </article>
`;

class CardComponent extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'image', 'description', 'href', 'target'];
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

    // Link opcional: sem o atributo "href" o card fica sem link (não clicável).
    // Com "href" o card inteiro vira clicável (veja .card-cta::after no CSS).
    const cta = this.shadowRoot.querySelector('.card-cta');
    const href = this.getAttribute('href');
    const target = this.getAttribute('target');

    // Cada <app-card> recebe seu próprio href, definido no HTML da página.
    // Sem href (ou com href vazio), o CTA permanece sem navegação.
    if (href) {
      cta.setAttribute('href', href);

      if (target) {
        cta.setAttribute('target', target);
      } else {
        cta.removeAttribute('target');
      }

      // Evita que uma nova aba aberta por target="_blank" tenha acesso
      // à janela de origem.
      if (target === '_blank') {
        cta.setAttribute('rel', 'noopener noreferrer');
      } else {
        cta.removeAttribute('rel');
      }
    } else {
      cta.removeAttribute('href');
      cta.removeAttribute('target');
      cta.removeAttribute('rel');
    }
  }
}

export { CardComponent };
