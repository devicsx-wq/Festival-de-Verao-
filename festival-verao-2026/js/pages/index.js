import { buscarCep } from "../services/viacep.js";
let botaoCta = document.querySelector("#botao-cta");
let secaoInscricao = document.querySelector("#inscricao");

botaoCta.addEventListener("click", () => {
  secaoInscricao.scrollIntoView({ behavior: "smooth" });
});

let campoCep = document.querySelector("#cep");
let enderecoEncontrado = document.querySelector("#endereco-encontrado");

campoCep.addEventListener("blur", async () => {
  if (!campoCep.value) return;

  enderecoEncontrado.textContent = "Buscando endereço...";

  try {
    let endereco = await buscarCep(campoCep.value);
    enderecoEncontrado.textContent = `${endereco.logradouro}, ${endereco.bairro} - ${endereco.localidade}/${endereco.uf}`;
  } catch (error) {
    enderecoEncontrado.textContent = error.message;
  }
});
let formulario = document.querySelector("#form-inscricao");
let agradecimento = document.querySelector("#agradecimento");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  formulario.hidden = true;
  agradecimento.hidden = false;
});
