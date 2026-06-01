let selectedChar = null;
let selectedText = null;
const currentStep = document.body.dataset.step; 
const nextUrl = document.body.dataset.next;     

function selectOption(btn, char) {
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    
    selectedChar = char;
    selectedText = btn.innerText;
    document.getElementById('btn-proxima').disabled = false;
}

function navigate() {
    if (currentStep === "1") {
        localStorage.clear();
    }
    localStorage.setItem('p' + currentStep, selectedChar);
    localStorage.setItem('t' + currentStep, selectedText); 

    window.location.href = nextUrl;
}
