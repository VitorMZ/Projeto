/*
 * Arquivo de inicialização da aplicação.
 * Importa os componentes e registra cada classe no Custom Elements Registry,
 * permitindo utilizar suas tags personalizadas no HTML.
 */

// Importa os componentes de interface e a página que será exibida.
import { Header } from '../components/header/index.js';
import { Footer } from '../components/footer/index.js';
import { Search } from '../components/search/index.js';
import { Card } from '../components/card/index.js';
import { searchPage } from '../pages/index.js';

// Registra as classes com nomes de tags HTML personalizadas.
customElements.define('app-header', Header);
customElements.define('app-footer', Footer);
customElements.define('app-search', Search);
customElements.define('app-card', Card);
customElements.define('app-search-page', searchPage);