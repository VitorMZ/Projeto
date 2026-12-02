export class searchPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML =  `
                    <app-search></app-search>
                    <section class="destinos">
                                <app-card
                                    title="Torres"
                                    image="images/destinos/torres.png"
                                    description="Torres encanta com suas deslumbrantes falésias de basalto esculpidas pelo 
                                    mar, sendo a única praia gaúcha com paredões de rocha à beira-d'água. 
                                    O destino combina a energia vibrante do ecoturismo."
                                    href="_blank"></app-card>
                                <app-card
                                    title="Praia Grande"
                                    image="images/destinos/praia-grande.png"
                                    description="Descubra a fascinante Praia Grande, o destino gaúchos dos cânions e das 
                                    alturas, onde a imponente Serra do Mar abraça o turismo de aventura com voos 
                                    inesquecíveis de balão."
                                    href="_blank"></app-card>
                                <app-card
                                    title="Gramado"
                                    image="images/destinos/gramado.png"
                                    description="Gramado transporta você para um charmoso refúgio europeu na serra gaúcha, 
                                    famoso por sua arquitetura alpina, clima aconchegante e ruas floridas."
                                    href="_blank"></app-card>
                                <app-card
                                    title="Praia São Miguel das Missões"
                                    image="images/destinos/sao-miguel-das-missoes.png"
                                    description="Viaje no tempo com a nossa agência e explore o grandioso Sítio Arqueológico 
                                    de São Miguel das Missões, berço histórico das reduções jesuíticas no Rio Grande do Sul."
                                    href="_blank"></app-card>
                        </section>
        `;
    }
}
