const icon = (name) => new URL(`../images/${name}.png`, import.meta.url).href;

const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="${new URL('./footer.css', import.meta.url).href}">
  <footer>
    <div class="footer-top">
      <div class="brand">
        <div class="logo">
          <img src="${new URL('../../images/destino_tupiniquim_logo.png', import.meta.url).href}" alt="Logo Destino Tupiniquim">
          <h1>Destino Tupiniquim</h1>
        </div>
        <p>
          Sua conexão direta com os melhores destinos do Brasil. Descubra e viva
          experiências incríveis com segurança e conforto.
        </p>
      </div>

      <nav class="column" aria-label="Empresa">
        <h4>Empresa</h4>
        <ul>
          <li><a href="">Sobre nós</a></li>
          <li><a href="">Nossa História</a></li>
          <li><a href="">Blog da Rota</a></li>
          <li><a href="">Trabalhe Conosco</a></li>
        </ul>
      </nav>

      <nav class="column" aria-label="Suporte">
        <h4>Suporte</h4>
        <ul>
          <li><a href="">Central de Ajuda</a></li>
          <li><a href="">Termos de Uso</a></li>
          <li><a href="">Políticas de Privacidade</a></li>
          <li><a href="">Fale Conosco</a></li>
        </ul>
      </nav>

      <div class="column contact">
        <h4>Fale Conosco</h4>
        <ul>
          <li>
            <img src="../images/footer/telefone.png" alt="">
            <span>0800 123 4567</span>
          </li>
          <li>
            <img src="../images/footer/email.png" alt="">
            <span>contato@destinotupiniquim.com.br</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 Destino Tupiniquim Ltda. Todos os direitos reservados.</p>
      <div class="socials">
        <a href="" aria-label="Instagram">
          <img src="../images/footer/instagram.png" alt="Instagram">
        </a>
        <a href="" aria-label="Facebook">
          <img src="../images/footer/facebook.png" alt="Facebook">
        </a>
        <a href="" aria-label="YouTube">
          <img src="../images/footer/youtube.png" alt="YouTube">
        </a>
      </div>
    </div>
  </footer>
`;

class FooterComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

export { FooterComponent };
