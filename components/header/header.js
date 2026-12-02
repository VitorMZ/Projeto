const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="${new URL('./header.css', import.meta.url).href}">
<header>
        <div class="logo">
            <img src="${new URL('../../images/destino_tupiniquim_logo.png', import.meta.url).href}" alt="Logo Destino Tupiniquim">
            <h1>Destino Tupiniquim</h1>
        </div>
        <a href="" class="menu-icon" role="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">
            <span></span>
            <span></span>
            <span></span>
        </a>
        <nav id="menu">
            <ul class="links">
                <li class="voltaInicio"><a href="">Início</a></li>
                <li><a href="">Destinos</a></li>
                <li><a href="">Experiências</a></li>
                <li><a href="">Login/Cadastro</a></li>
            </ul>
            <div class="plan">
                <a href="">Planejar Viagem</a>
                <img src="../images/header/aviaoLogo.png" alt="Avião">
            </div>
        </nav>
    </header>
`;

class HeaderComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.handleMenuClick = this.handleMenuClick.bind(this);
    this.handleMenuKey = this.handleMenuKey.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  connectedCallback() {
    this.menuIcon = this.shadowRoot.querySelector('.menu-icon');
    this.nav = this.shadowRoot.querySelector('nav');
    this.menuIcon.addEventListener('click', this.handleMenuClick);
    this.menuIcon.addEventListener('keydown', this.handleMenuKey);
    window.addEventListener('resize', this.handleResize);
  }

  disconnectedCallback() {
    this.menuIcon?.removeEventListener('click', this.handleMenuClick);
    this.menuIcon?.removeEventListener('keydown', this.handleMenuKey);
    window.removeEventListener('resize', this.handleResize);
  }

  handleMenuClick(event) {
    // Impede o <a> de navegar/recarregar a página; ele só abre/fecha o menu
    event?.preventDefault();
    const isOpen = this.nav.classList.toggle('active');
    this.menuIcon.classList.toggle('open', isOpen);
    this.menuIcon.setAttribute('aria-expanded', String(isOpen));
  }

  // Espaço também ativa, como em um botão
  handleMenuKey(event) {
    if (event.key === ' ') this.handleMenuClick(event);
  }

  // Fecha o menu ao voltar para o layout de desktop
  handleResize() {
    if (window.innerWidth > 900 && this.nav.classList.contains('active')) {
      this.handleMenuClick();
    }
  }
}

export { HeaderComponent };
