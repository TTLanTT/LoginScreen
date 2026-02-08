document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const feedback = document.getElementById('feedback');
    const btn = document.getElementById('loginBtn');

    btn.innerText = "VERIFICANDO...";
    btn.disabled = true;

    setTimeout(() => {
        if (user === "admin" && pass === "1234") {
            feedback.innerHTML = "✓ ACESSO CONCEDIDO. BEM-VINDO.";
            feedback.className = "feedback-message sucesso";
            btn.innerText = "LOGADO";
            document.querySelector('.login-container').style.borderColor = "#39ff14";
        } else {
            feedback.innerHTML = "⚠ FALHA NA AUTENTICAÇÃO.";
            feedback.className = "feedback-message erro";
            btn.innerText = "TENTAR NOVAMENTE";
            btn.disabled = false;
            shakeElement(document.querySelector('.login-container'));
        }
    }, 1500);
});

function shakeElement(el) {
    el.style.transform = "translateX(10px)";
    setTimeout(() => el.style.transform = "translateX(-10px)", 50);
    setTimeout(() => el.style.transform = "translateX(0)", 100);
}