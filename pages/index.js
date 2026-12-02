/*
 * Ponto de entrada da área de páginas.
 * Reexporta a página de destinos para que o arquivo de inicialização
 * possa importá-la sem conhecer diretamente o caminho do módulo interno.
 */

export { searchPage } from './search.js';