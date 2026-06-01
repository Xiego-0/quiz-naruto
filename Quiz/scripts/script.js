let selectedChar = null;
let selectedText = null;
const currentStep = document.body.dataset.step; 
const nextUrl = document.body.dataset.next;     

function selectOption(btn, char) {
    // Desmarca todos os botões de opção da tela
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    // Marca o botão clicado
    btn.classList.add('selected');
    
    selectedChar = char;
    selectedText = btn.innerText; // Captura o texto exato escrito no botão
    
    // Habilita o botão "Proxima"
    document.getElementById('btn-proxima').disabled = false;
}

function navigate() {
    if (currentStep === "1") {
        localStorage.clear();
    }
    // Salva o personagem e o texto selecionado na memória do navegador
    localStorage.setItem('p' + currentStep, selectedChar);
    localStorage.setItem('t' + currentStep, selectedText); 
    
    // Redireciona para a próxima tela configurada no HTML
    window.location.href = nextUrl;
}