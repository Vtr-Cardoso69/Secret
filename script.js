// =========================================================================
// ⚙️ CONFIGURAÇÕES (EDITE AQUI FACILMENTE)
// =========================================================================

// ID do vídeo do YouTube (configurado no topo do index.html)
const YOUTUBE_VIDEO_ID = "13lbu1Vo-_w";

// Link do som de confetes / trombeta / festa
const LINK_SOM_EFEITO = "COLE_O_LINK_DO_SOM_DE_TROMBETA_AQUI.mp3";

// Nome exato que ele precisa digitar
const NOME_CORRETO = "Gabriel Machado Calvacante";

// Sensibilidade do scroll (0.35 = 35% da velocidade normal, para demorar mais)
const SENSIBILIDADE_SCROLL = 0.35;

// =========================================================================
// 🚀 INÍCIO DO CÓDIGO
// =========================================================================

const loginScreen = document.getElementById("login-screen");
const partyScreen = document.getElementById("party-screen");
const nomeInput = document.getElementById("nome-input");
const btnVerificar = document.getElementById("btn-verificar");
const msgStatus = document.getElementById("msg-status");

const tituloMaluco = document.getElementById("titulo-maluco");
const conteudoMensagem = document.getElementById("conteudo-mensagem");
const ancoraTitulo = document.getElementById("ancora-titulo");

const btnResgatar = document.getElementById("btn-resgatar");
const valeVip = document.getElementById("vale-vip");

const audioEfeito = document.getElementById("audio-efeito");

// Define o efeito sonoro
audioEfeito.src = LINK_SOM_EFEITO;

let intervaloPulos = null;
let festaLiberada = false;
let modoLentoAtivo = false;
let youtubePlayer = null;
let youtubePronto = false;
let iniciarMusicaSolicitado = false;

function tocarMusicaYoutube() {
    if (!youtubePlayer || !youtubePronto) return;

    youtubePlayer.setVolume(60);
    youtubePlayer.playVideo();
}

window.onYouTubeIframeAPIReady = function () {
    youtubePlayer = new YT.Player("youtube-player", {
        height: "1",
        width: "1",
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
            autoplay: 1,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            controls: 0,
            playsinline: 1
        },
        events: {
            onReady: function () {
                youtubePronto = true;
                if (iniciarMusicaSolicitado) tocarMusicaYoutube();
            }
        }
    });
};

// Verificação com tela preta dizendo "Verificando..." e depois "Acesso permitido....."
function verificarNome() {
    const digitado = nomeInput.value.trim();

    if (!digitado) return;

    if (digitado.toLowerCase() === NOME_CORRETO.toLowerCase()) {
        iniciarMusicaSolicitado = true;
        tocarMusicaYoutube();
    }

    msgStatus.style.color = "#f1c40f";
    msgStatus.textContent = "Verificando...";

    setTimeout(() => {
        if (digitado.toLowerCase() === NOME_CORRETO.toLowerCase()) {
            msgStatus.style.color = "#00ff88";
            msgStatus.textContent = "Acesso permitido.....";

            // Dispara os dois áudios juntos
            audioEfeito.volume = 0.9;
            audioEfeito.play().catch(() => console.log("Configure LINK_SOM_EFEITO no topo do script.js"));
            tocarMusicaYoutube();

            setTimeout(() => {
                iniciarFesta();
            }, 1300);
        } else {
            msgStatus.style.color = "#ff4d4d";
            msgStatus.textContent = "Acesso negado! Nome incorreto.";
        }
    }, 900);
}

btnVerificar.addEventListener("click", verificarNome);
nomeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") verificarNome();
});

// Inicia a tela de festa
function iniciarFesta() {
    loginScreen.style.display = "none";
    partyScreen.style.display = "block";
    document.title = "Parabéns, Gabriel! 🎉";

    iniciarBexigas();
    iniciarConfetes();

    // Depois da queda gigante kikando (1.8s), ele diminui e começa a pular rápido pela tela
    setTimeout(() => {
        if (!festaLiberada) {
            tituloMaluco.classList.remove("modo-gigante-kikando");
            tituloMaluco.classList.add("modo-maluco");
            iniciarPulosDoTitulo();
        }
    }, 1850);

    // Assim que ele rolar a página, libera a mensagem automaticamente (sem precisar clicar em aviso)
    setTimeout(() => {
        window.addEventListener("scroll", acalmarFesta, { once: true });
        window.addEventListener("wheel", acalmarFesta, { once: true });
        window.addEventListener("touchmove", acalmarFesta, { once: true });
    }, 400);
}

// Faz o "Parabéns, Gabriel!" pular bastante pela tela
function iniciarPulosDoTitulo() {
    function mover() {
        const maxX = Math.max(20, window.innerWidth - tituloMaluco.offsetWidth - 20);
        const maxY = Math.max(20, window.innerHeight - tituloMaluco.offsetHeight - 40);

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        const randomRot = Math.floor(Math.random() * 34) - 17;
        const randomScale = (0.85 + Math.random() * 0.45).toFixed(2);

        tituloMaluco.style.left = `${randomX}px`;
        tituloMaluco.style.top = `${randomY}px`;
        tituloMaluco.style.transform = `rotate(${randomRot}deg) scale(${randomScale})`;
    }

    mover();
    intervaloPulos = setInterval(mover, 420); // Pulo mais rápido e animado
}

// Quando ele rolar a tela, o título encaixa no lugar e a mensagem aparece
function acalmarFesta() {
    if (festaLiberada) return;
    festaLiberada = true;

    clearInterval(intervaloPulos);

    tituloMaluco.classList.remove("modo-gigante-kikando", "modo-maluco");
    tituloMaluco.classList.add("modo-normal");
    ancoraTitulo.appendChild(tituloMaluco);

    conteudoMensagem.classList.add("visivel");
    modoLentoAtivo = true;
}

// Diminui a sensibilidade do scroll do mouse
window.addEventListener("wheel", (e) => {
    if (!modoLentoAtivo) return;
    e.preventDefault();
    window.scrollBy({
        top: e.deltaY * SENSIBILIDADE_SCROLL,
        behavior: "auto"
    });
}, { passive: false });

// Resgatar o Vale VIP
btnResgatar.addEventListener("click", () => {
    btnResgatar.style.display = "none";
    valeVip.style.display = "block";
    explodirConfetesExtras();
});

// ================= BEXIGAS =================
function iniciarBexigas() {
    const container = document.getElementById("balloons-container");
    const cores = ["#ff6b6b", "#4ecdc4", "#ffe66d", "#ff9ff3", "#54a0ff", "#1dd1a1"];

    for (let i = 0; i < 22; i++) {
        const bexiga = document.createElement("div");
        bexiga.classList.add("balloon");
        bexiga.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        bexiga.style.left = Math.random() * 100 + "vw";
        bexiga.style.animationDuration = (Math.random() * 6 + 6) + "s";
        bexiga.style.animationDelay = Math.random() * 5 + "s";
        container.appendChild(bexiga);
    }
}

// ================= CONFETES =================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particulas = [];

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

function criarParticulas(quantidade) {
    const cores = ["#f1c40f", "#e74c3c", "#3498db", "#2ecc71", "#9b59b6", "#ff9ff3"];
    for (let i = 0; i < quantidade; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            tamanho: Math.random() * 8 + 4,
            cor: cores[Math.floor(Math.random() * cores.length)],
            velX: Math.random() * 4 - 2,
            velY: Math.random() * 4 + 2,
            angulo: Math.random() * 360
        });
    }
}

function animarConfetes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particulas.forEach((p, i) => {
        p.x += p.velX;
        p.y += p.velY;
        p.angulo += 2;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angulo * Math.PI) / 180);
        ctx.fillStyle = p.cor;
        ctx.fillRect(-p.tamanho / 2, -p.tamanho / 2, p.tamanho, p.tamanho * 0.6);
        ctx.restore();

        if (p.y > canvas.height) {
            particulas[i].y = -10;
            particulas[i].x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animarConfetes);
}

function iniciarConfetes() {
    criarParticulas(120);
    animarConfetes();
}

function explodirConfetesExtras() {
    criarParticulas(100);
}
