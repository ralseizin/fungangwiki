document.addEventListener('DOMContentLoaded', () => {

    // --- FUNCIONALIDADE DO MENU HAMBURGER ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        // Alterna a classe 'active' para mostrar/esconder o menu
        navMenu.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link (opcional, mas bom para UX)
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // --- FUNCIONALIDADE DO BANNER DE COOKIES (LGPD) ---
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');

    // Verifica se o cookie de aceite já existe no armazenamento local
    if (localStorage.getItem('cookiesAccepted') === 'true') {
        cookieBanner.style.display = 'none';
    } else {
        cookieBanner.style.display = 'flex';
    }

    // Adiciona evento ao botão de aceitar
    acceptCookiesBtn.addEventListener('click', () => {
        // Esconde o banner com uma transição
        cookieBanner.classList.add('hidden');
        
        // Salva a preferência do usuário no armazenamento local
        localStorage.setItem('cookiesAccepted', 'true');

        // Garante que o banner suma após a animação
        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 500);
    });

});