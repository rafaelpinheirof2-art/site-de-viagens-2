// 1. SISTEMA DE ROTAS DE SINALIZAÇÃO (SPA)
const targets = document.querySelectorAll('.nav-target');
const pages = document.querySelectorAll('.page-view');

function navigateTo(route) {
    // Esconder todas as páginas e remover classes ativas dos menus
    pages.forEach(page => page.classList.remove('active'));
    targets.forEach(btn => btn.classList.remove('active'));

    // Trata rotas de links para carregar a visualização correta
    if (route === 'promo' || route === '') {
        document.getElementById('view-promo').classList.add('active');
        document.getElementById('link-promo').classList.add('active');
        window.history.pushState({}, "", "/promo");
    } else if (route === 'sobre') {
        document.getElementById('view-sobre').classList.add('active');
        document.getElementById('link-sobre').classList.add('active');
        window.history.pushState({}, "", "/sobre");
    } else if (route === 'contato') {
        document.getElementById('view-contato').classList.add('active');
        document.getElementById('link-contato').classList.add('active');
        window.history.pushState({}, "", "/contato");
    }
}

// Ouvinte de clique nos itens de navegação superior
targets.forEach(target => {
    target.addEventListener('click', (e) => {
        e.preventDefault();
        const route = target.getAttribute('href').replace('#', '');
        navigateTo(route);
    });
});

// Força o redirecionamento automático para /promo ao abrir o site
window.addEventListener('load', () => {
    const currentHash = window.location.hash.replace('#', '');
    navigateTo(currentHash || 'promo'); 
});


// 2. MÁSCARA AUTOMÁTICA DE TELEFONE COM DDD PADRÃO
const phoneInput = document.getElementById('lead-phone');

phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove caracteres não numéricos
    
    if (value.length > 0) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    }
    if (value.length > 9) {
        value = `${value.slice(0, 10)}-${value.slice(10)}`;
    }
    
    e.target.value = value;
});


// 3. EVENTO DE ENVIO DO FORMULÁRIO (CAPTURA)
document.getElementById('lead-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('lead-email').value;
    const phone = document.getElementById('lead-phone').value;

    // Simulação do salvamento da informação capturada
    alert(`Inscrição realizada com sucesso!\nE-mail: ${email}\nTelefone: ${phone}`);
    
    // Reseta o formulário
    e.target.reset();
});

// Atalho para os botões dos cards levarem até a área de inscrição
document.querySelectorAll('.btn-action-promo').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.capture-section').scrollIntoView({ behavior: 'smooth' });
    });
});