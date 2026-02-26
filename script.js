let mensagens = JSON.parse(localStorage.getItem("postits")) || [
  "Você é incrível 🐱",
  "Continue brilhando ✨",
  "Um passinho por vez 🐾"
];

const bichinhos = [
  "https://placekitten.com/300/200",
  "https://placedog.net/400/300",
  "https://placebear.com/300/200",
  "https://placekitten.com/320/210"
];

const frasesIA = [
  "Grandes coisas começam pequenas 🐣",
  "Seu esforço vale a pena 🌟",
  "Hoje é um ótimo dia para tentar 🐶",
  "Você está indo muito bem 🐱",
  "Confie no processo ✨"
];

const cores = ["#fff9a6","#ffd6e7","#d6f5ff","#e7d6ff","#d6ffd9"];

function salvar() {
  localStorage.setItem("postits", JSON.stringify(mensagens));
}

function corAleatoria() {
  return cores[Math.floor(Math.random() * cores.length)];
}

function imagemAleatoria() {
  return bichinhos[Math.floor(Math.random() * bichinhos.length)];
}

function criarPostits() {
  const mural = document.getElementById("mural");
  mural.innerHTML = "";

  mensagens.forEach((msg, index) => {
    const div = document.createElement("div");
    div.className = "postit";
    div.style.background = corAleatoria();

    div.innerHTML = `
      <img src="${imagemAleatoria()}">
      <p contenteditable="true" onblur="editarMensagem(${index}, this.innerText)">
        ${msg}
      </p>
      <div class="acoes">
        <button class="btn-mini" onclick="excluirMensagem(${index})">🗑️</button>
      </div>
    `;

    mural.appendChild(div);
  });
}

function adicionarMensagem() {
  const input = document.getElementById("novaMensagem");
  const texto = input.value.trim();

  if (!texto) return alert("Digite uma mensagem 😊");

  mensagens.push(texto);
  input.value = "";
  salvar();
  criarPostits();
}

function excluirMensagem(index) {
  mensagens.splice(index, 1);
  salvar();
  criarPostits();
}

function editarMensagem(index, novoTexto) {
  mensagens[index] = novoTexto;
  salvar();
}

function gerarFraseIA() {
  const frase = frasesIA[Math.floor(Math.random() * frasesIA.length)];
  mensagens.push(frase);
  salvar();
  criarPostits();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

criarPostits();