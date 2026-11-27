import { Header } from '../components/header/index.js';
import { Footer } from '../components/footer/index.js';
import { Search } from '../components/search/index.js';
import { Card } from '../components/card/index.js';
import { searchPage } from '../pages/index.js';

customElements.define('app-header', Header);
customElements.define('app-footer', Footer);
customElements.define('app-search', Search);
customElements.define('app-card', Card);
customElements.define('app-search-page', searchPage);