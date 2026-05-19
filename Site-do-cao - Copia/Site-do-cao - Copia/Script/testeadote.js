// ===== SENHA DO ADMIN =====
// Para trocar a senha, altere o valor abaixo:
const SENHA_ADMIN = "admin123";

// ===== MODAL VER ANIMAL =====
function abrirModal(card, nome, idade, sexo, porte, desc) {
    const modal = document.getElementById("modal");
    const img = card.querySelector("img");

    document.getElementById("modal-img").src = img.src;
    document.getElementById("modal-nome").innerText = nome;
    document.getElementById("modal-idade").innerText = "Idade: " + idade;
    document.getElementById("modal-sexo").innerText = "Sexo: " + sexo;
    document.getElementById("modal-porte").innerText = "Porte: " + porte;
    document.getElementById("modal-desc").innerText = desc;

    modal.classList.add("show");

    // Fecha ao clicar fora do conteúdo
    modal.onclick = function (e) {
        if (e.target === modal) fecharModal();
    };
}

function fecharModal() {
    document.getElementById("modal").classList.remove("show");
}

// Fechar modal com ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        fecharModal();
        fecharLogin();
        fecharModalAdd();
    }
});

// ===== FILTRO =====
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".filtro input").forEach(filtro => {
        filtro.addEventListener("change", () => {
            filtrar();
            atualizarContador();
        });
    });
});

function filtrar() {
    const todosCards = document.querySelectorAll(".card");

    todosCards.forEach(card => {
        const animal = card.dataset.animal;
        const sexo = card.dataset.sexo;
        const porte = card.dataset.porte;

        const mostrarAnimal =
            (!document.getElementById("cachorro").checked && !document.getElementById("gato").checked) ||
            (document.getElementById("cachorro").checked && animal === "cachorro") ||
            (document.getElementById("gato").checked && animal === "gato");

        const mostrarSexo =
            (!document.getElementById("Macho").checked && !document.getElementById("Fêmea").checked) ||
            (document.getElementById("Macho").checked && sexo === "Macho") ||
            (document.getElementById("Fêmea").checked && sexo === "Fêmea");

        const mostrarPorte =
            (!document.getElementById("Pequeno").checked && !document.getElementById("Médio").checked && !document.getElementById("Grande").checked) ||
            (document.getElementById("Pequeno").checked && porte === "Pequeno") ||
            (document.getElementById("Médio").checked && porte === "Médio") ||
            (document.getElementById("Grande").checked && porte === "Grande");

        card.style.display = (mostrarAnimal && mostrarSexo && mostrarPorte) ? "block" : "none";
    });

    atualizarContador();
}

// ===== CONTADOR DE ANIMAIS VISÍVEIS =====
function atualizarContador() {
    const contador = document.getElementById("contadorAnimais");
    if (!contador) return;

    const visiveis = Array.from(document.querySelectorAll(".card"))
        .filter(c => c.style.display !== "none").length;

    contador.textContent = visiveis === 1
        ? "1 animal disponível"
        : `${visiveis} animais disponíveis`;
}

// ===== LOGIN ADMIN =====
function abrirLogin() {
    document.getElementById("modalLogin").classList.add("show");
    setTimeout(() => document.getElementById("inputSenha").focus(), 100);
}

function fecharLogin() {
    const modal = document.getElementById("modalLogin");
    if (!modal) return;
    modal.classList.remove("show");
    document.getElementById("inputSenha").value = "";
    document.getElementById("erroLogin").style.display = "none";
}

function fazerLogin() {
    const senha = document.getElementById("inputSenha").value;
    if (senha === SENHA_ADMIN) {
        sessionStorage.setItem("adminLogado", "true");
        fecharLogin();
        ativarModoAdmin();
    } else {
        document.getElementById("erroLogin").style.display = "block";
        document.getElementById("inputSenha").value = "";
        document.getElementById("inputSenha").focus();
    }
}

function ativarModoAdmin() {
    document.body.classList.add("admin-logado");
    document.getElementById("barraAdmin").classList.add("ativa");
}

function sairAdmin() {
    sessionStorage.removeItem("adminLogado");
    document.body.classList.remove("admin-logado");
    document.getElementById("barraAdmin").classList.remove("ativa");
}

// ===== MODAL ADICIONAR ANIMAL =====
function abrirModalAdd() {
    document.getElementById("modalAdd").classList.add("show");
}

function fecharModalAdd() {
    const modal = document.getElementById("modalAdd");
    if (!modal) return;
    modal.classList.remove("show");
    limparFormAdd();
}

// ===== VARIÁVEL GLOBAL PARA BASE64 DA FOTO =====
let fotoBase64 = "";

function limparFormAdd() {
    document.getElementById("add-nome").value = "";
    document.getElementById("add-animal").value = "cachorro";
    document.getElementById("add-sexo").value = "Macho";
    document.getElementById("add-porte").value = "Pequeno";
    document.getElementById("add-idade").value = "";
    document.getElementById("add-desc").value = "";
    document.getElementById("add-foto").value = "";
    document.getElementById("preview-img").classList.remove("visivel");
    document.getElementById("label-foto").textContent = "Clique para selecionar uma imagem";
    fotoBase64 = "";
}

function previewFoto() {
    const input = document.getElementById("add-foto");
    const arquivo = input.files[0];
    const img = document.getElementById("preview-img");
    const label = document.getElementById("label-foto");

    if (!arquivo) {
        img.classList.remove("visivel");
        fotoBase64 = "";
        return;
    }

    // Validar tipo
    if (!arquivo.type.startsWith("image/")) {
        alert("Por favor, selecione um arquivo de imagem válido.");
        input.value = "";
        return;
    }

    // Validar tamanho (máx. 2 MB)
    if (arquivo.size > 2 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 2 MB.");
        input.value = "";
        return;
    }

    label.textContent = arquivo.name;

    const reader = new FileReader();
    reader.onload = function (e) {
        fotoBase64 = e.target.result;   // data:image/...;base64,...
        img.src = fotoBase64;
        img.classList.add("visivel");
    };
    reader.readAsDataURL(arquivo);
}

// ===== SALVAR ANIMAL =====
function salvarAnimal() {
    const nome = document.getElementById("add-nome").value.trim();
    const animal = document.getElementById("add-animal").value;
    const sexo = document.getElementById("add-sexo").value;
    const porte = document.getElementById("add-porte").value;
    const idade = document.getElementById("add-idade").value.trim();
    const desc = document.getElementById("add-desc").value.trim();

    if (!nome || !fotoBase64) {
        alert("Por favor, preencha o nome e selecione uma foto.");
        return;
    }

    const novoAnimal = { nome, animal, sexo, porte, idade, desc, foto: fotoBase64, id: Date.now() };

    // Salvar no localStorage
    const animais = JSON.parse(localStorage.getItem("animaisAdicionados") || "[]");
    animais.push(novoAnimal);
    localStorage.setItem("animaisAdicionados", JSON.stringify(animais));

    // Criar card na página
    criarCard(novoAnimal, true);

    fecharModalAdd();
    limparFormAdd();

    // Reaplicar filtros e contador
    filtrar();
    atualizarContador();
}

// ===== CRIAR CARD DINAMICAMENTE =====
function criarCard(dados, novo = false) {
    const container = document.getElementById("listaCards");
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.animal = dados.animal;
    card.dataset.sexo = dados.sexo;
    card.dataset.porte = dados.porte;
    if (dados.id) card.dataset.id = dados.id;

    card.onclick = function () {
        abrirModal(card, dados.nome, dados.idade || "Não informado", dados.sexo, dados.porte, dados.desc || "Sem descrição");
    };

    card.innerHTML = `
        <button class="btn-excluir-card" onclick="excluirCard(event, this, ${dados.id})">×</button>
        ${novo ? '<span class="tag-novo">Novo</span>' : ''}
        <img src="${dados.foto}" alt="${dados.nome}" onerror="this.src='https://placehold.co/300x200?text=Sem+foto'">
        <h3>${dados.nome}</h3>
    `;

    container.appendChild(card);
    atualizarContador();
}

// ===== EXCLUIR CARD =====
function excluirCard(e, btn, id) {
    e.stopPropagation();
    if (!confirm("Tem certeza que deseja remover este animal?")) return;

    btn.closest(".card").remove();

    if (id) {
        let animais = JSON.parse(localStorage.getItem("animaisAdicionados") || "[]");
        animais = animais.filter(a => a.id !== id);
        localStorage.setItem("animaisAdicionados", JSON.stringify(animais));
    }

    atualizarContador();
}

// ===== CARREGAR ANIMAIS SALVOS DO LOCALSTORAGE =====
function carregarAnimaisSalvos() {
    const animais = JSON.parse(localStorage.getItem("animaisAdicionados") || "[]");
    animais.forEach(a => criarCard(a, false));
}

// ===== INICIALIZAÇÃO =====
document.addEventListener("DOMContentLoaded", () => {
    if (sessionStorage.getItem("adminLogado") === "true") {
        ativarModoAdmin();
    }

    carregarAnimaisSalvos();
    atualizarContador();
});