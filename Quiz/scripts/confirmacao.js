// Enunciados originais para exibição no resumo
const questionTexts = [
    "Quando você precisa tomar uma decisão importante, o que faz?",
    "Como seus amigos descreveriam você?",
    "Em um trabalho em equipe, qual papel você assume?",
    "O que mais importa para você?",
    "Qual dessas frases mais combina com você?"
];

const summaryList = document.getElementById("summary-list");

// Varre as chaves de t1 a t5 salvas no localStorage
for (let i = 1; i <= 5; i++) {
    const questionText = questionTexts[i - 1];
    const answerText = localStorage.getItem('t' + i) || "Nenhuma alternativa selecionada";

    // Cria a estrutura visual da pergunta e resposta correspondente
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("summary-item");

    const questionTitle = document.createElement("span");
    questionTitle.classList.add("summary-question");
    questionTitle.innerText = `Pergunta ${i}: ${questionText}`;

    const answerBox = document.createElement("div");
    answerBox.classList.add("summary-answer");
    answerBox.innerText = answerText;

    itemDiv.appendChild(questionTitle);
    itemDiv.appendChild(answerBox);
    summaryList.appendChild(itemDiv);
}