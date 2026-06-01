const charactersInfo = {
    naruto: {
        prefix: "o",
        name: "Naruto",
        colorClass: "color-naruto",
        image: "images/naruto.jpg",
        desc: "Você é uma pessoa determinada, energética e que nunca desiste dos próprios objetivos. Mesmo diante das dificuldades, continua seguindo em frente e tenta inspirar quem está ao seu redor. Sua força vem da coragem, da amizade e da vontade de provar seu valor. Você tem um grande coração e costuma proteger as pessoas importantes para você."
    },
    sasuke: {
        prefix: "o",
        name: "Sasuke",
        colorClass: "color-sasuke",
        image: "images/sasuke.jpg",
        desc: "Você é inteligente, estratégico e costuma pensar antes de agir. Prefere resolver os problemas com lógica e foco, mantendo o controle mesmo em situações difíceis. Apesar de parecer mais fechado às vezes, possui objetivos fortes e uma enorme determinação para alcançar aquilo que deseja. Sua independência e disciplina fazem você se destacar."
    },
    sakura: {
        prefix: "a",
        name: "Sakura",
        colorClass: "color-sakura",
        image: "images/sakura.jpg",
        desc: "Você é uma pessoa equilibrada, cuidadosa e muito confiável. Tem grande força emocional e sempre procura ajudar quem precisa. Sua inteligência e dedicação permitem que evolua constantemente, e sua empatia faz com que as pessoas se sintam seguras ao seu lado. Você mostra que gentileza também pode ser uma grande força."
    }
};

// Resgata os votos armazenados no localStorage
let scores = { naruto: 0, sasuke: 0, sakura: 0 };
for (let i = 1; i <= 5; i++) {
    let answer = localStorage.getItem('p' + i);
    if (answer && scores[answer] !== undefined) {
        scores[answer]++;
    }
}

// Calcula quem teve a maior pontuação
let winner = "naruto";
let maxScore = -1;
for (const char in scores) {
    if (scores[char] > maxScore) {
        maxScore = scores[char];
        winner = char;
    }
}

// Alimenta os elementos da tela final com o personagem correto
const info = charactersInfo[winner];
document.getElementById("result-prefix").innerText = info.prefix;

const nameSpan = document.getElementById("result-name");
nameSpan.innerText = info.name;
nameSpan.className = info.colorClass;

document.getElementById("result-desc").innerText = info.desc;
document.getElementById("result-image").src = info.image;