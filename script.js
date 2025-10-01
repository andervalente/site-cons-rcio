document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Se for mobile, fecha o menu depois de clicar
            const nav = document.querySelector('.main-nav');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                document.querySelector('.hamburger-menu').classList.remove('open');
            }
        });
    });

    // 2. Menu Hamburguer para Responsividade
    const hamburger = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('.main-nav');

    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('open'); // Adiciona classe para animar o ícone
    });

    // 3. Validação básica de formulário (apenas um exemplo simples)
    // Se você estiver usando o Google Forms EMBUTIDO, a validação dele já será suficiente.
    // Se você estiver usando o FORM HTML e enviando para o Google Forms, pode precisar desta ou de uma mais robusta.
    const leadForm = document.getElementById('leadForm');
    if (leadForm) { // Verifica se o formulário existe na página
        leadForm.addEventListener('submit', (event) => {
            // A validação 'required' do HTML5 já cuida da maioria.
            // Aqui é um bom lugar para adicionar validações JS mais complexas
            // Exemplo: validar formato de telefone, email mais a fundo, etc.
            const phoneInput = document.getElementById('phone');
            if (phoneInput && !/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phoneInput.value)) {
                // event.preventDefault(); // Descomente para bloquear o envio
                // alert('Por favor, insira um número de telefone válido (XX) XXXXX-XXXX.');
            }
            // Após a validação, se tudo ok, o formulário envia para o action (Google Forms)
        });
    }
});