(() => {
/*
 * Componente de destino (Web Component).
 * Recebe título, imagem, descrição e link por meio de atributos no HTML.
 * O Shadow DOM mantém a estrutura e os estilos internos isolados do restante da página.
 */

// Cria um template reutilizável: seu conteúdo não é renderizado até ser clonado.
const template = document.createElement('template');
// Define a estrutura HTML e referencia o CSS específico do cartão.
template.innerHTML = `
  <link rel="stylesheet" href="components/card/card.css">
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

// Classe que transforma a tag <app-card> em um componente personalizado.
class CardComponent extends HTMLElement {
  // Informa ao navegador quais atributos devem disparar attributeChangedCallback.
  static get observedAttributes() {
    return ['title', 'image', 'description', 'href', 'target'];
  }

  // Executado quando uma instância de <app-card> é criada.
  constructor() {
    super();
    // Cria uma árvore DOM isolada para o conteúdo interno do cartão.
    this.attachShadow({ mode: 'open' });
    // Clona o template para que cada cartão tenha sua própria estrutura.
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  // Chamado quando o elemento é inserido no documento.
  connectedCallback() {
    this.render();
  }

  // Chamado quando algum atributo observado é adicionado, removido ou alterado.
  attributeChangedCallback() {
    this.render();
  }

  // Lê os atributos do elemento e atualiza os elementos correspondentes no Shadow DOM.
  render() {
    // Lê os dados do cartão; o operador ?? fornece texto vazio quando o atributo é null.
    const title = this.getAttribute('title') ?? '';
    const img = this.shadowRoot.querySelector('.card-img');
    // Define a origem da imagem e usa o título como texto alternativo.
    img.src = this.getAttribute('image') ?? '';
    img.alt = title;
    // Atualiza título e descrição usando textContent, sem interpretar HTML recebido.
    this.shadowRoot.querySelector('.card-title').textContent = title;
    this.shadowRoot.querySelector('.card-desc').textContent = this.getAttribute('description') ?? '';

    // Link opcional: sem o atributo "href" o card fica sem link (não clicável).
    // Com "href" o card inteiro vira clicável (veja .card-cta::after no CSS).
    // Seleciona o link de chamada para ação do cartão.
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

customElements.define('app-card', CardComponent);

})();
