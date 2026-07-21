class ArtistCard extends HTMLElement {
  connectedCallback() {
    const nome = this.getAttribute("nome") || "";
    const genero = this.getAttribute("genero") || "";
    const dia = this.getAttribute("dia") || "";
    const palco = this.getAttribute("palco") || "";
    const foto = this.getAttribute("foto") || "";

    const iniciais = nome
      .split(" ")
      .map((palavra) => palavra[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const imagemHtml = foto
      ? `<img class="cartao__foto" src="${foto}" alt="Foto de ${nome}" loading="lazy">`
      : `<div class="cartao__foto cartao__foto--placeholder">${iniciais}</div>`;

    this.innerHTML = `
      <article class="cartao">
        ${imagemHtml}
        <div class="cartao__corpo">
          <span class="tag tag--vermelha">${dia}</span>
          <h3 class="cartao__nome">${nome}</h3>
          <p class="cartao__palco">${genero} · ${palco}</p>
        </div>
      </article>
    `;
  }
}
customElements.define("artist-card", ArtistCard);
