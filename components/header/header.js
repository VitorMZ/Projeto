(() => {
/*
 * Componente de cabeçalho e navegação.
 * O template contém a marca, os links e o menu hambúrguer. A classe controla
 * a abertura/fechamento do menu e acompanha mudanças no tamanho da janela.
 */

// Cria um template para a estrutura do cabeçalho.
const template = document.createElement('template');
// Marca, links de navegação e botão hambúrguer ficam definidos neste HTML.
template.innerHTML = `
  <link rel="stylesheet" href="components/header/header.css">
<header>
        <a class="logo" href="index.html" aria-label="Destino Tupiniquim - início">
            <img src="images/logo.png" alt="Logo Destino Tupiniquim">
            
        </a>
        <a href="" class="menu-icon" role="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">
            <span></span>
            <span></span>
            <span></span>
        </a>
        <nav id="menu">
            <ul class="links">
                <li class="voltaInicio"><a href="index.html">Início</a></li>
                <li><a href="destinos.html">Destinos</a></li>
                <li><a href="experiencias.html">Experiências</a></li>
                <li><a href="./login.html">Login/Cadastro</a></li>
            </ul>
            <div class="plan">
                <a href="agendamento.html">Planejar Viagem</a>
                <img src="images/header/aviaoLogo.png" alt="Avião">
            </div>
        </nav>
    </header>
`;

// Define o elemento personalizado <app-header>.
class HeaderComponent extends HTMLElement {
  // Configura a estrutura e prepara os métodos usados como eventos.
  constructor() {
    super();
    // Mantém o HTML e o CSS do cabeçalho encapsulados no Shadow DOM.
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    // Mantém o valor de 'this' apontando para o componente quando os métodos forem chamados como eventos.
    this.handleMenuClick = this.handleMenuClick.bind(this);
    this.handleMenuKey = this.handleMenuKey.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  // Executado quando o cabeçalho entra no documento; registra os eventos necessários.
  connectedCallback() {
    // Guarda referências ao botão hambúrguer e ao menu de navegação.
    this.menuIcon = this.shadowRoot.querySelector('.menu-icon');
    this.nav = this.shadowRoot.querySelector('nav');
    let perfil = null;
    try { perfil = sessionStorage.getItem("perfil"); } catch {}
    if(perfil){const a=this.nav.querySelector('a[href="./login.html"]');if(a){a.href="perfil.html";a.textContent="Meus dados";}}
    const current = location.pathname.split('/').pop() || 'index.html';
    const section = ['destino.html','gramado.html'].includes(current) ? 'destinos.html' : current === 'cadastro.html' ? 'login.html' : current === 'pagamento.html' ? 'agendamento.html' : current;
    for (const link of this.nav.querySelectorAll('a')) {
      if (link.getAttribute('href').replace('./','') === section) link.setAttribute('aria-current','page');
    }
    // Clique/teclado controlam o menu; resize permite fechá-lo ao retornar ao desktop.
    this.menuIcon.addEventListener('click', this.handleMenuClick);
    this.menuIcon.addEventListener('keydown', this.handleMenuKey);
    window.addEventListener('resize', this.handleResize);
  }

  // Executado quando o cabeçalho sai do documento; remove eventos para evitar referências desnecessárias.
  disconnectedCallback() {
    this.menuIcon?.removeEventListener('click', this.handleMenuClick);
    this.menuIcon?.removeEventListener('keydown', this.handleMenuKey);
    window.removeEventListener('resize', this.handleResize);
  }

  // Alterna o estado aberto/fechado do menu e atualiza o estado acessível do botão.
  handleMenuClick(event) {
    // Impede o <a> de navegar/recarregar a página; ele só abre/fecha o menu
    event?.preventDefault();
    const isOpen = this.nav.classList.toggle('active');
    this.menuIcon.classList.toggle('open', isOpen);
    this.menuIcon.setAttribute('aria-expanded', String(isOpen));
  }

  // Espaço também ativa, como em um botão
  // Permite acionar o menu pela tecla Espaço.
  handleMenuKey(event) {
    if (event.key === ' ') this.handleMenuClick(event);
  }

  // Fecha o menu ao voltar para o layout de desktop
  // Fecha um menu aberto quando a janela volta a ter largura de desktop.
  handleResize() {
    if (window.innerWidth > 900 && this.nav.classList.contains('active')) {
      this.handleMenuClick();
    }
  }
}

customElements.define('app-header', HeaderComponent);

})();
