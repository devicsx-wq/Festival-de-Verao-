class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `<footer class="rodape">
                <p>Festival de Verão Rio 2026 · Aterro do Flamengo, Rio de Janeiro</p>
            </footer>`
        ;
    }
}

customElements.define('site-footer', SiteFooter)
