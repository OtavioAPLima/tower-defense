let score = 0;
let pausar = true;

let intervalo = 1000;
const vida = 100;
const dano = 10;
const dinheiroAbate = 1;


const torre = document.getElementById("torre");
const inimigos = document.getElementsByClassName("inimigos");
const meio = document.getElementById("meio");
let range = document.getElementsByClassName("rangeTiro")[0];
let inimigoAlvo = inimigos[0];
let distanciaTiro = Math.min(window.innerWidth, window.innerHeight) * 0.3;

range.style.width = distanciaTiro + "px";
range.style.height = distanciaTiro + "px";

ajustarTamanhoPrincipal();

function ajustarTamanhoPrincipal() {
    document.getElementById("principal").style.width = window.innerWidth + "px";
    document.getElementById("principal").style.height = window.innerHeight + "px";
}


function jogar() {
    pausar = false;
    document.getElementById("menu").style.display = "none";
    document.getElementById("jogo").style.display = "block";
    gerarInimigos();
    distanciaInimigoTorre();
    
}

async function distanciaInimigoTorre() {
    while (pausar == false) {
        if (inimigos.length > 0) {
            inimigoAlvo = inimigos[0];
            

            let centroInimigoX = inimigoAlvo.offsetLeft + inimigoAlvo.offsetWidth / 2;
            let centroInimigoY = inimigoAlvo.offsetTop + inimigoAlvo.offsetHeight / 2;
            let centroTorreX = torre.offsetLeft + torre.offsetWidth / 2;
            let centroTorreY = torre.offsetTop + torre.offsetHeight / 2;

            let deltaX = centroTorreX - centroInimigoX;
            let deltaY = centroTorreY - centroInimigoY;
            let distancia = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            

            if (distancia <= (distanciaTiro/2 + torre.offsetWidth/2)) {    
                atirar();
                await new Promise(resolve => setTimeout(resolve, intervalo));
            }
        } 
        await new Promise(resolve => setTimeout(resolve, (intervalo/10)));
    }
}
async function atirar() {
    // Criar o projetil
    const criarProjetil = document.createElement("div");    
    criarProjetil.className = "projetil";
    criarProjetil.style.left = torre.offsetLeft + 25 + "px";
    criarProjetil.style.top = torre.offsetTop + 25 + "px";
    criarProjetil.style.display = "block";
    criarProjetil.style.position = "absolute";
    criarProjetil.style.width = "10px";
    criarProjetil.style.height = "10px";
    criarProjetil.style.backgroundColor = "blue";
    meio.appendChild(criarProjetil);

    // Calcular a trajetória do projetil
    let centroInimigoX = inimigoAlvo.offsetLeft + inimigoAlvo.offsetWidth / 2;
    let centroInimigoY = inimigoAlvo.offsetTop + inimigoAlvo.offsetHeight / 2;
    let centroProjetilX = criarProjetil.offsetLeft + criarProjetil.offsetWidth / 2;
    let centroProjetilY = criarProjetil.offsetTop + criarProjetil.offsetHeight / 2;

    // Calcular a distância e a duração da animação
    let projetilDeltaX = centroInimigoX - centroProjetilX;
    let projetilDeltaY = centroInimigoY - centroProjetilY;
    let projetilDistancia = Math.sqrt(projetilDeltaX * projetilDeltaX + projetilDeltaY * projetilDeltaY);
    let projetilVelocidade = 500; // pixels por segundo
    let duracaoAnimacao = 1000 * (projetilDistancia / projetilVelocidade);
    
    function atualizarAnimacao() {
        if (!inimigoAlvo.isConnected) {
            criarProjetil.remove();
            return;
        }   

        centroProjetilX = criarProjetil.offsetLeft + criarProjetil.offsetWidth / 2;
        centroProjetilY = criarProjetil.offsetTop + criarProjetil.offsetHeight / 2;

        centroInimigoX = inimigoAlvo.offsetLeft + inimigoAlvo.offsetWidth / 2;
        centroInimigoY = inimigoAlvo.offsetTop + inimigoAlvo.offsetHeight / 2;

        let distanciaProjetilInimigo = Math.sqrt(Math.pow(centroInimigoX - centroProjetilX, 2) + Math.pow(centroInimigoY - centroProjetilY, 2));
        
        
        const posicaoProjetil = document.getElementById("posicaoProjetil");
        const projetilInfo = document.createElement("div");
        projetilInfo.textContent = "posX: " + centroProjetilX + " posY: " + centroProjetilY + " distancia: " + distanciaProjetilInimigo;
        posicaoProjetil.appendChild(projetilInfo);
        if (posicaoProjetil.childElementCount > 5) {
            posicaoProjetil.removeChild(posicaoProjetil.firstChild);
        }
        
        
        if (distanciaProjetilInimigo < 10) {
            criarProjetil.remove();
            if (inimigoAlvo.isConnected) {
                inimigoAlvo.vidaInimigo
                score++;
                dano.textContent = "Dano: " + score;
            }
            return;
        }

        requestAnimationFrame(atualizarAnimacao);
    }

    requestAnimationFrame(atualizarAnimacao);
    criarProjetil.animate([
        { top: torre.offsetTop + 25 + "px", left: torre.offsetLeft + 25 + "px" },
        { top: centroInimigoY - 5 + "px", left: centroInimigoX - 5 + "px" }
    ], {
        duration: duracaoAnimacao,
        easing: 'linear'
    });

    setTimeout(() => {
        criarProjetil.remove();
        if (inimigoAlvo.isConnected) {
            inimigoAlvo.remove();
            score++;
            dano.textContent = "Dano: " + score;
        }
    }, duracaoAnimacao);
}

async function gerarInimigos() {  
    while (pausar == false) {
        let xy = 0;
        let posicao = "";
        let lado = Math.floor(Math.random() * 4);
        switch (lado) {
            case 0: // topo
                xy = document.getElementById("meio").offsetWidth;
                posicao = "top";
                break;
            case 1: // direita
                xy = document.getElementById("meio").offsetHeight;
                posicao = "right";
                break;
            case 2: // baixo
                xy = document.getElementById("meio").offsetWidth;
                posicao = "bottom";
                break;
            case 3: // esquerda
                xy = document.getElementById("meio").offsetHeight;
                posicao = "left";
                break;
        }
            
        const telaSpawn = Math.floor(Math.random() * xy);
        const criarInimigo = document.createElement("div");
        criarInimigo.className = "inimigos";
        criarInimigo.style[posicao] = "0px";
        if (posicao == "top" || posicao == "bottom") {
            criarInimigo.style.left = telaSpawn + "px";
        } else {
            criarInimigo.style.top = telaSpawn + "px";
        }
        document.getElementById("meio").appendChild(criarInimigo);

        moverInimigoAteTorre(criarInimigo);
        await new Promise(resolve => setTimeout(resolve, 5000));

        
    };
}

function moverInimigoAteTorre(inimigo) {
    const velocidadeRelativa = 0.12;
    let ultimoTempo = null;
    let posX = inimigo.offsetLeft;
    let posY = inimigo.offsetTop;

    function animar(tempoAtual) {
        if (!inimigo.isConnected) {
            return;
        }

        if (pausar) {
            ultimoTempo = tempoAtual;
            requestAnimationFrame(animar);
            return;
        }

        const deltaSegundos = ultimoTempo === null ? 0 : (tempoAtual - ultimoTempo) / 1000;
        ultimoTempo = tempoAtual;

        const menorLadoArena = Math.min(meio.offsetWidth, meio.offsetHeight);
        const velocidade = Math.max(80, menorLadoArena * velocidadeRelativa);

        const centroInimigoX = posX + inimigo.offsetWidth / 2;
        const centroInimigoY = posY + inimigo.offsetHeight / 2;
        const centroTorreX = torre.offsetLeft + torre.offsetWidth / 2;
        const centroTorreY = torre.offsetTop + torre.offsetHeight / 2;

        const deltaX = centroTorreX - centroInimigoX;
        const deltaY = centroTorreY - centroInimigoY;
        const distancia = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distancia <= 2) {
            inimigo.remove();
            gameOver();
            return;
        }

        const passo = Math.min(distancia, velocidade * deltaSegundos);
        const direcaoX = deltaX / distancia;
        const direcaoY = deltaY / distancia;

        posX += direcaoX * passo;
        posY += direcaoY * passo;

        inimigo.style.left = posX + "px";
        inimigo.style.top = posY + "px";

        requestAnimationFrame(animar);

        
        const posicaoInimigo = document.getElementById("posicaoInimigo");
        const inimigoInfo = document.createElement("div");
        inimigoInfo.textContent = "posX: " + posX + " posY: " + posY + " distancia: " + distancia;
        posicaoInimigo.appendChild(inimigoInfo);
        if (posicaoInimigo.childElementCount > 5) {
            posicaoInimigo.removeChild(posicaoInimigo.firstChild);
        }
        
    }

    

    requestAnimationFrame(animar);
}

window.addEventListener("resize", ajustarTamanhoPrincipal);

function gameOver() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("game-over").style.display = "block";
}

function configuracoes() {

}

function conta() {

}

function pause() {
    if (pausar == false) {
        pausar = true;
    } else {
        pausar = false;
    }
}

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && pausar == false) {
        let calcVetorTempo = 0;
        
    }
});