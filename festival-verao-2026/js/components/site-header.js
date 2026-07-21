class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<header class="cabecalho">
                <div class="logo">FESTIVAL DE VERÃO RIO</div>
                <nav class="navegacao">
                    <a href="#lineup">Line up</a>
                    <a href="#inscricao">Inscreva se</a>
                </nav>
            </header>`;
  }
}

customElements.define("site-header", SiteHeader);
