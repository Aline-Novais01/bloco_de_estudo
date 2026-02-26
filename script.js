let dados = JSON.parse(localStorage.getItem("estudosUltra")) || {
  materiaAtual: "Geral",
  materias: {
    "Geral": []
  }
};

const bichinhos = [
  "https://placekitten.com/300/200",
  "https://placedog.net/400/300",
  "https://placebear.com/300/200"
];

const cores = ["#fff9a6","#ffd6e7","#d6f5ff","#e7d6ff","#d6ffd9"];

function salvar() {
  localStorage.setItem("estudosUltra", JSON.stringify(dados));
}

function imagemAleatoria() {
  return bichinhos[Math.floor(Math.random() * bichinhos.length)];
}

function corAleatoria() {
  return cores[Math.floor(Math.random() * cores.length)];
}

// ===== MATÉRIAS =====
function criarMateria() {
  const input = document.getElementById("novaMateria");
  const nome = input.value.trim();
  if (!nome) return;

  if (!dados.materias[nome]) {
    dados.materias[nome] = [];
    dados.materiaAtual = nome;
  }

  input.value = "";
  salvar();
  renderMaterias();
  criarPostits();
}

function renderMaterias() {
  const container = document.getElementById("listaMaterias");
  container.innerHTML = "";

  Object.keys(dados.materias).forEach(nome => {
    const total = dados.materias[nome].length;

    const btn = document.createElement("button");
    btn.className = "materia-btn " + (nome === dados.materiaAtual ? "active" : "");
    btn.innerText = `${nome} (${total})`;

    btn.onclick = () => {
      dados.materiaAtual = nome;
      salvar();
      renderMaterias();
      criarPostits();
    };

    container.appendChild(btn);
  });
}

// ===== ADICIONAR =====
function adicionarMensagem() {
  const input = document.getElementById("novaMensagem");
  const texto = input.value.trim();
  if (!texto) return alert("Digite uma anotação 😊");

  const dataRev = prompt("📅 Data de revisão (AAAA-MM-DD):") || "";

  dados.materias[dados.materiaAtual].push({
    texto,
    revisado: false,
    prioridade: "normal",
    revisao: dataRev
  });

  input.value = "";
  salvar();
  criarPostits();
  renderMaterias();
}

// ===== RENDER =====
function criarPostits() {
  const mural = document.getElementById("mural");
  const busca = document.getElementById("busca").value.toLowerCase();
  mural.innerHTML = "";

  const lista = dados.materias[dados.materiaAtual];
  const hoje = new Date().toISOString().split("T")[0];

  lista.forEach((item, index) => {
    if (!item.texto.toLowerCase().includes(busca)) return;

    let alerta = "";
    if (item.revisao && item.revisao < hoje && !item.revisado) {
      alerta = "⚠️ Revisão atrasada!";
    }

    const div = document.createElement("div");
    div.className = "postit";
    div.style.background = corAleatoria();

    div.innerHTML = `
      <img src="${imagemAleatoria()}">
      <p class="${item.revisado ? "revisado" : ""}"
         contenteditable="true"
         onblur="editarMensagem(${index}, this.innerText)">
         ${item.texto}
      </p>

      <small>📅 ${item.revisao || "sem data"}</small><br>
      <small style="color:red;">${alerta}</small>

      <div class="acoes">
        <button class="btn-mini" onclick="toggleRevisado(${index})">✔️</button>
        <button class="btn-mini" onclick="mudarPrioridade(${index})">⭐</button>
        <button class="btn-mini" onclick="excluirMensagem(${index})">🗑️</button>
      </div>
    `;

    mural.appendChild(div);
  });
}

// ===== AÇÕES =====
function editarMensagem(index, novoTexto) {
  dados.materias[dados.materiaAtual][index].texto = novoTexto;
  salvar();
}

function excluirMensagem(index) {
  dados.materias[dados.materiaAtual].splice(index, 1);
  salvar();
  criarPostits();
  renderMaterias();
}

function toggleRevisado(index) {
  const item = dados.materias[dados.materiaAtual][index];
  item.revisado = !item.revisado;
  salvar();
  criarPostits();
}

function mudarPrioridade(index) {
  const item = dados.materias[dados.materiaAtual][index];
  item.prioridade = item.prioridade === "alta" ? "normal" : "alta";
  alert("Prioridade: " + item.prioridade);
  salvar();
}

// ===== DARK =====
function toggleDark() {
  document.body.classList.toggle("dark");
}

// ===== INIT =====
renderMaterias();
criarPostits();