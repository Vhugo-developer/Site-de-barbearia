const servicosData = [
    { nome: "Corte na Máquina", preco: "R$ 30,00", desc: "Acabamento limpo e uniforme feito inteiramente na máquina." },
    { nome: "Corte na Tesoura", preco: "R$ 40,00", desc: "Modelagem artesanal na tesoura para caimento natural e textura." },
    { nome: "Corte Máquina + Tesoura", preco: "R$ 45,00", desc: "Degradê ou lateral na máquina com topo trabalhado na tesoura." },
    { nome: "Sobrancelha", preco: "R$ 15,00", desc: "Alinhamento preciso na navalha ou pinça respeitando o desenho natural." },
    { nome: "Pé do Cabelo", preco: "R$ 15,00", desc: "Contorno da testa, costeletas e nuca para renovar o visual entre cortes." },
    { nome: "Barba Navalhada", preco: "R$ 35,00", desc: "Aparagem, toalha quente e acabamento na navalha com pós-barba." },
    { nome: "Corte + Barba", preco: "R$ 70,00", desc: "Pacote completo de cabelo e barba com alinhamento detalhado." },
    { nome: "Pigmentação / Disfarce", preco: "R$ 25,00", desc: "Realce discreto de contornos e falhas para visual mais marcado." }
];

let barbeirosData = [
    {
        id: 1,
        nome: "Victor Hugo",
        telefone: "(21) 98811-2233",
        anosExperiencia: 8,
        horarios: ["09:00", "10:30", "14:00", "16:30"],
        fotoUrl: ""
    },
    {
        id: 2,
        nome: "Rafael Mendes",
        telefone: "(21) 97744-5566",
        anosExperiencia: 5,
        horarios: ["10:00", "13:00", "15:30", "18:00"],
        fotoUrl: ""
    },
    {
        id: 3,
        nome: "Lucas Andrade",
        telefone: "(21) 96677-8899",
        anosExperiencia: 4,
        horarios: ["09:30", "11:30", "14:30", "17:00"],
        fotoUrl: ""
    }
];

const diasSemana = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

const avaliacoesData = [
    { cliente: "Gabriel Rocha", estrelas: "★★★★★", comentario: "Degradê bem alinhado e atendimento sem pressa. Virou parada fixa todo mês." },
    { cliente: "Matheus Silva", estrelas: "★★★★★", comentario: "A barba na toalha quente faz muita diferença. Ambiente tranquilo e bem cuidado." },
    { cliente: "Diego Ferreira", estrelas: "★★★★☆", comentario: "Ótimo corte na tesoura e pontualidade no horário marcado." },
    { cliente: "Thiago Costa", estrelas: "★★★★★", comentario: "Pé do cabelo e sobrancelha sempre no capricho, sem exagero." }
];

const fotosGaleria = {
    1: "",
    2: "",
    3: "",
    4: "",
    5: "",
    6: ""
};

let slotSelecionadoParaAnexo = null;
let usuarioLogado = null;
let agendamentoAtual = {
    barbeiro: null,
    dia: null,
    horario: null
};

// NAVEGAÇÃO ENTRE TELAS
function mostrarTela(idTela) {
    document.querySelectorAll(".tela").forEach((tela) => {
        tela.classList.remove("ativa");
    });

    const alvo = document.getElementById(idTela);
    if (alvo) {
        alvo.classList.add("ativa");
    }

    document.querySelectorAll(".menu_topo .nav-btn").forEach((btn) => {
        btn.classList.toggle("ativo", btn.dataset.screen === `tela-${idTela.replace("tela-", "")}`);
    });

    const miniLista = document.getElementById("mini-lista-anexar");
    if (miniLista) {
        miniLista.classList.add("oculto");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".btn-home").forEach((btn) => {
    btn.addEventListener("click", () => mostrarTela("tela-inicial"));
});

document.querySelectorAll(".menu_topo .nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const destino = btn.dataset.screen;
        if (destino === "historia") mostrarTela("tela-historia");
        if (destino === "servicos") {
            renderizarServicos();
            mostrarTela("tela-servicos");
        }
        if (destino === "galeria") {
            renderizarGaleria();
            mostrarTela("tela-galeria");
        }
        if (destino === "barbeiros") {
            renderizarBarbeiros();
            mostrarTela("tela-barbeiros");
        }
        if (destino === "avaliacoes") {
            renderizarAvaliacoes();
            mostrarTela("tela-avaliacoes");
        }
    });
});

document.getElementById("btn-explorar-servicos").addEventListener("click", () => {
    renderizarServicos();
    mostrarTela("tela-servicos");
});

// SERVIÇOS
function renderizarServicos() {
    const container = document.getElementById("lista-servicos");
    container.innerHTML = "";

    servicosData.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card-servico";
        card.innerHTML = `
            <div class="card-servico-topo">
                <h3 class="nome-servico">${item.nome}</h3>
                <span class="preco-servico">${item.preco}</span>
            </div>
            <p class="desc-servico">${item.desc}</p>
        `;
        container.appendChild(card);
    });
}

document.getElementById("btn-ir-agendamento-servicos").addEventListener("click", () => {
    abrirFluxoAgendamento();
});

// GALERIA (2 COLUNAS, 5 FOTOS POR COLUNA = 10 SLOTS + ANEXAR 1..6)
function renderizarGaleria() {
    const colEsq = document.getElementById("coluna-galeria-esq");
    const colDir = document.getElementById("coluna-galeria-dir");
    colEsq.innerHTML = "";
    colDir.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const slot = document.createElement("div");
        slot.className = "slot-foto";

        const fotoAnexadaUrl = i <= 6 ? fotosGaleria[i] : "";

        if (fotoAnexadaUrl) {
            slot.innerHTML = `
                <img src="${fotoAnexadaUrl}" alt="Foto ${i} da galeria">
                <span class="slot-legenda">Foto ${i}</span>
            `;
        } else {
            slot.innerHTML = `
                <span class="slot-legenda">Foto ${i}</span>
                <span class="slot-vazio-texto">Sem imagem anexada</span>
            `;
        }

        if (i <= 5) {
            colEsq.appendChild(slot);
        } else {
            colDir.appendChild(slot);
        }
    }
}

const btnAnexarMenu = document.getElementById("btn-anexar-menu");
const miniListaAnexar = document.getElementById("mini-lista-anexar");
const inputFotoGaleria = document.getElementById("input-foto-galeria");

btnAnexarMenu.addEventListener("click", (event) => {
    event.stopPropagation();
    miniListaAnexar.classList.toggle("oculto");
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".anexar-wrapper")) {
        miniListaAnexar.classList.add("oculto");
    }
});

document.querySelectorAll(".item-anexar").forEach((btnItem) => {
    btnItem.addEventListener("click", () => {
        slotSelecionadoParaAnexo = Number(btnItem.dataset.slot);
        miniListaAnexar.classList.add("oculto");
        inputFotoGaleria.value = "";
        inputFotoGaleria.click();
    });
});

inputFotoGaleria.addEventListener("change", (event) => {
    const arquivo = event.target.files[0];
    if (!arquivo || !slotSelecionadoParaAnexo) return;

    const urlTemporaria = URL.createObjectURL(arquivo);
    fotosGaleria[slotSelecionadoParaAnexo] = urlTemporaria;
    renderizarGaleria();
});

// BARBEIROS (3 PAINÉIS + EDIÇÃO + ADICIONAR MAIS)
function renderizarBarbeiros() {
    const lista = document.getElementById("lista-paineis-barbeiros");
    lista.innerHTML = "";

    barbeirosData.forEach((barbeiro, index) => {
        const painel = document.createElement("article");
        painel.className = "painel-barbeiro";

        const fotoConteudo = barbeiro.fotoUrl
            ? `<img src="${barbeiro.fotoUrl}" alt="Foto de ${barbeiro.nome}">`
            : `<span class="foto-placeholder">Foto ${index + 1}</span>`;

        painel.innerHTML = `
            <div class="foto-barbeiro-box">${fotoConteudo}</div>

            <ul class="lista-dados-barbeiro">
                <li><strong>Nome:</strong> ${barbeiro.nome}</li>
                <li><strong>Telefone:</strong> ${barbeiro.telefone}</li>
                <li><strong>Experiência:</strong> ${barbeiro.anosExperiencia} anos</li>
                <li><strong>Horários disponíveis:</strong> ${barbeiro.horarios.join(", ")}</li>
            </ul>

            <button type="button" class="btn-secundario btn-editar-barbeiro" data-id="${barbeiro.id}">Editar</button>

            <form class="form-edicao-barbeiro oculto" data-id="${barbeiro.id}">
                <div>
                    <label>Nome</label>
                    <input type="text" name="nome" value="${barbeiro.nome}" required>
                </div>
                <div>
                    <label>Telefone</label>
                    <input type="text" name="telefone" value="${barbeiro.telefone}" required>
                </div>
                <div>
                    <label>Anos de experiência</label>
                    <input type="number" name="anos" min="0" value="${barbeiro.anosExperiencia}" required>
                </div>
                <div>
                    <label>Horários (separados por vírgula)</label>
                    <input type="text" name="horarios" value="${barbeiro.horarios.join(", ")}" required>
                </div>
                <div>
                    <label>Foto do barbeiro</label>
                    <input type="file" name="foto" accept="image/*">
                </div>
                <div>
                    <button type="submit" class="btn-primario">Salvar alterações</button>
                </div>
            </form>
        `;

        lista.appendChild(painel);
    });

    document.querySelectorAll(".btn-editar-barbeiro").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const form = lista.querySelector(`.form-edicao-barbeiro[data-id="${id}"]`);
            if (form) {
                form.classList.toggle("oculto");
            }
        });
    });

    document.querySelectorAll(".form-edicao-barbeiro").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const id = Number(form.dataset.id);
            const alvo = barbeirosData.find((b) => b.id === id);
            if (!alvo) return;

            const formData = new FormData(form);
            alvo.nome = String(formData.get("nome")).trim() || alvo.nome;
            alvo.telefone = String(formData.get("telefone")).trim() || alvo.telefone;
            alvo.anosExperiencia = Number(formData.get("anos")) || 0;

            const horariosTexto = String(formData.get("horarios"));
            const listaHorarios = horariosTexto
                .split(",")
                .map((h) => h.trim())
                .filter(Boolean);
            if (listaHorarios.length > 0) {
                alvo.horarios = listaHorarios;
            }

            const arquivoFoto = formData.get("foto");
            if (arquivoFoto && arquivoFoto.size > 0) {
                alvo.fotoUrl = URL.createObjectURL(arquivoFoto);
            }

            renderizarBarbeiros();
        });
    });
}

document.getElementById("btn-adicionar-barbeiro").addEventListener("click", () => {
    const proximoNumero = barbeirosData.length + 1;
    barbeirosData.push({
        id: Date.now(),
        nome: `Barbeiro Extra ${proximoNumero}`,
        telefone: `(21) 95500-00${proximoNumero < 10 ? "0" + proximoNumero : proximoNumero}`,
        anosExperiencia: 3,
        horarios: ["10:00", "14:00", "16:00"],
        fotoUrl: ""
    });
    renderizarBarbeiros();
});

// AVALIAÇÕES
function renderizarAvaliacoes() {
    const grid = document.getElementById("grid-avaliacoes");
    grid.innerHTML = "";

    avaliacoesData.forEach((av) => {
        const card = document.createElement("article");
        card.className = "card-avaliacao";
        card.innerHTML = `
            <div class="avaliacao-topo">
                <span class="cliente-nome">${av.cliente}</span>
                <span class="cliente-estrelas">${av.estrelas}</span>
            </div>
            <p class="desc-servico">${av.comentario}</p>
        `;
        grid.appendChild(card);
    });
}

// AGENDE AGORA (LOGIN/CADASTRO -> BARBEIROS -> DIA -> HORÁRIO -> CONFIRMAÇÃO)
const etapaAuth = document.getElementById("etapa-auth");
const etapaBarbeiro = document.getElementById("etapa-barbeiro");
const etapaDia = document.getElementById("etapa-dia");
const etapaHorario = document.getElementById("etapa-horario");
const etapaConfirmacao = document.getElementById("etapa-confirmacao");

function esconderTodasEtapas() {
    [etapaAuth, etapaBarbeiro, etapaDia, etapaHorario, etapaConfirmacao].forEach((el) => {
        el.classList.add("oculto");
    });
}

function abrirFluxoAgendamento() {
    agendamentoAtual = { barbeiro: null, dia: null, horario: null };
    esconderTodasEtapas();

    if (usuarioLogado) {
        mostrarEtapaBarbeiros();
    } else {
        etapaAuth.classList.remove("oculto");
    }

    mostrarTela("tela-agendamento");
}

function mostrarEtapaBarbeiros() {
    esconderTodasEtapas();
    etapaBarbeiro.classList.remove("oculto");

    document.getElementById("info-usuario-logado").textContent =
        `Logado como: ${usuarioLogado.login} • Tel: ${usuarioLogado.telefone}`;

    const opcoesContainer = document.getElementById("opcoes-barbeiros-agendamento");
    opcoesContainer.innerHTML = "";

    // Mostra os 3 barbeiros principais disponíveis
    barbeirosData.slice(0, 3).forEach((barbeiro) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-opcao";
        btn.textContent = `${barbeiro.nome} (${barbeiro.anosExperiencia} anos)`;
        btn.addEventListener("click", () => {
            agendamentoAtual.barbeiro = barbeiro;
            mostrarEtapaDias();
        });
        opcoesContainer.appendChild(btn);
    });
}

function mostrarEtapaDias() {
    esconderTodasEtapas();
    etapaDia.classList.remove("oculto");

    document.getElementById("titulo-etapa-dia").textContent =
        `2. Escolha o dia da semana com ${agendamentoAtual.barbeiro.nome}`;

    const diasContainer = document.getElementById("opcoes-dias-semana");
    diasContainer.innerHTML = "";

    diasSemana.forEach((dia) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-opcao";
        btn.textContent = dia;
        btn.addEventListener("click", () => {
            agendamentoAtual.dia = dia;
            mostrarEtapaHorarios();
        });
        diasContainer.appendChild(btn);
    });
}

function mostrarEtapaHorarios() {
    esconderTodasEtapas();
    etapaHorario.classList.remove("oculto");

    document.getElementById("titulo-etapa-horario").textContent =
        `3. Horários disponíveis (${agendamentoAtual.barbeiro.nome} - ${agendamentoAtual.dia})`;

    const horariosContainer = document.getElementById("opcoes-horarios");
    horariosContainer.innerHTML = "";

    agendamentoAtual.barbeiro.horarios.forEach((hora) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-opcao";
        btn.textContent = hora;
        btn.addEventListener("click", () => {
            agendamentoAtual.horario = hora;
            mostrarEtapaConfirmacao();
        });
        horariosContainer.appendChild(btn);
    });
}

function mostrarEtapaConfirmacao() {
    esconderTodasEtapas();
    etapaConfirmacao.classList.remove("oculto");

    document.getElementById("detalhes-resumo-agendamento").innerHTML = `
        <strong>Cliente:</strong> ${usuarioLogado.login} (${usuarioLogado.telefone})<br>
        <strong>Barbeiro:</strong> ${agendamentoAtual.barbeiro.nome}<br>
        <strong>Dia:</strong> ${agendamentoAtual.dia}<br>
        <strong>Horário:</strong> ${agendamentoAtual.horario}
    `;
}

document.getElementById("btn-agende-agora").addEventListener("click", abrirFluxoAgendamento);

document.getElementById("form-auth").addEventListener("submit", (event) => {
    event.preventDefault();
    const login = document.getElementById("auth-login").value.trim();
    const senha = document.getElementById("auth-senha").value.trim();
    const telefone = document.getElementById("auth-telefone").value.trim();

    if (!login || !senha || !telefone) return;

    usuarioLogado = { login, telefone };
    mostrarEtapaBarbeiros();
});

document.getElementById("btn-trocar-conta").addEventListener("click", () => {
    usuarioLogado = null;
    document.getElementById("form-auth").reset();
    esconderTodasEtapas();
    etapaAuth.classList.remove("oculto");
});

document.getElementById("btn-voltar-barbeiros").addEventListener("click", mostrarEtapaBarbeiros);
document.getElementById("btn-voltar-dias").addEventListener("click", mostrarEtapaDias);
document.getElementById("btn-novo-agendamento").addEventListener("click", mostrarEtapaBarbeiros);