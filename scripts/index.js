import { Header } from '../components/header/index.js';
import { Footer } from '../components/footer/index.js';
import { Search } from '../components/search/index.js';
import { Card } from '../components/card/index.js';

customElements.define('app-header', Header);
customElements.define('app-footer', Footer);
customElements.define('app-search', Search);
customElements.define('app-card', Card);

// Filtra os cards de destino conforme o texto digitado na busca
document.addEventListener('search', (event) => {
  const termo = event.detail.value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  document.querySelectorAll('app-card').forEach((card) => {
    const titulo = (card.getAttribute('title') ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    card.hidden = !titulo.includes(termo);
  });
});
