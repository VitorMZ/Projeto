(() => {
/*
 * Componente de rodapé do site.
 * O HTML é guardado em um template e inserido no Shadow DOM quando o componente
 * é construído. O CSS do rodapé é carregado como recurso separado.
 */

// Cria um template que armazena o HTML do rodapé antes de inseri-lo na página.
const template = document.createElement('template');
// Estrutura do rodapé: identidade da marca, navegação, contato e redes sociais.
template.innerHTML = `
  <link rel="stylesheet" href="components/footer/footer.css">
  <footer>
    <div class="footer-top">
      <div class="brand">
        <div class="logo">
          <img src="images/logo.png" alt="Logo Destino Tupiniquim">
          
        </div>
        <p>
          Sua conexão direta com os melhores destinos do Brasil. Descubra e viva
          experiências incríveis com segurança e conforto.
        </p>
      </div>

      <nav class="column" aria-label="Empresa">
        <h4>Empresa</h4>
        <ul>
          <li><a href="sobre.html">Sobre nós</a></li>
          <li><a href="sobre.html#historia">Nossa História</a></li>
          <li><a href="experiencias.html">Blog da Rota</a></li>
          <li><a href="contato.html">Trabalhe Conosco</a></li>
        </ul>
      </nav>

      <nav class="column" aria-label="Suporte">
        <h4>Suporte</h4>
        <ul>
          <li><a href="contato.html">Central de Ajuda</a></li>
          <li><a href="termos.html">Termos de Uso</a></li>
          <li><a href="termos.html#privacidade">Políticas de Privacidade</a></li>
          <li><a href="contato.html">Fale Conosco</a></li>
        </ul>
      </nav>

      <div class="column contact">
        <h4>Fale Conosco</h4>
        <ul>
          <li>
            <img src="images/footer/telefone.png" alt="">
            <span>0800 123 4567</span>
          </li>
          <li>
            <img src="images/footer/email.png" alt="">
            <span>contato@destinotupiniquim.com.br</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 Destino Tupiniquim Ltda. Todos os direitos reservados.</p>
      <div class="socials">
        
        
        
      </div>
    </div>
  </footer>
`;

// Define o elemento personalizado <app-footer>.
class FooterComponent extends HTMLElement {
  // Prepara o componente assim que uma instância é criada.
  constructor() {
    super();
    // Isola o HTML e os estilos do rodapé no Shadow DOM.
    this.attachShadow({ mode: 'open' });
    // Insere uma cópia do template nesta instância do rodapé.
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('app-footer', FooterComponent);

})();
