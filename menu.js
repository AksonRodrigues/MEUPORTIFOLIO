
// Guarda referencias aos controles do menu para reutiliza-los nos eventos.
const btnMenu = document.getElementById('btn-menu');
const btnClose = document.getElementById('btn-fechar');
const menu = document.getElementById('menu-mobile');
const overlay = document.getElementById('overlay-menu');

// Leva a pagina ao topo somente em recargas, sem interferir em links com ancora.
const navigationEntry = performance.getEntriesByType('navigation')[0];

if (navigationEntry && navigationEntry.type === 'reload') {
    window.addEventListener('pageshow', () => {
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        window.requestAnimationFrame(() => {
            document.documentElement.style.removeProperty('scroll-behavior');
        });
    });
}

// Abre o menu, atualiza os estados acessiveis e move o foco para o botao fechar.
function openMenu() {
    menu.classList.add('abrir-menu');
    menu.removeAttribute('inert');
    menu.setAttribute('aria-hidden', 'false');
    btnMenu.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    btnClose.focus();
}

// Fecha o menu e, quando solicitado, devolve o foco ao botao que o abriu.
function closeMenu(restoreFocus) {
    menu.classList.remove('abrir-menu');
    menu.setAttribute('inert', '');
    menu.setAttribute('aria-hidden', 'true');
    btnMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    if (restoreFocus) {
        btnMenu.focus();
    }
}

// Registra os eventos do menu apenas quando todos os elementos necessarios existem.
if (btnMenu && menu && overlay && btnClose) {
    btnMenu.addEventListener('click', openMenu);
    btnClose.addEventListener('click', () => closeMenu(true));
    overlay.addEventListener('click', () => closeMenu(true));

    menu.querySelectorAll('a').forEach((link) => {
        // Fecha o painel e transfere o foco para a secao escolhida.
        link.addEventListener('click', () => {
            const target = document.getElementById(link.hash.slice(1));
            closeMenu(false);

            if (target) {
                target.focus({ preventScroll: true });
            }
        });
    });

    // Permite fechar com Escape e mantem a navegacao por Tab dentro do menu.
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('abrir-menu')) {
            closeMenu(true);
            return;
        }

        if (event.key === 'Tab' && menu.classList.contains('abrir-menu')) {
            const focusableItems = Array.from(
                menu.querySelectorAll('a[href], button:not([disabled])')
            );
            const firstItem = focusableItems[0];
            const lastItem = focusableItems[focusableItems.length - 1];

            if (event.shiftKey && document.activeElement === firstItem) {
                event.preventDefault();
                lastItem.focus();
            } else if (!event.shiftKey && document.activeElement === lastItem) {
                event.preventDefault();
                firstItem.focus();
            }
        }
    });
}

// Busca os elementos do formulario e a regiao que anuncia seu estado.
const form = document.getElementById('form-contato');
const formStatus = document.getElementById('form-status');

if (form && formStatus) {
    // Valida os campos e cria o link mailto com os dados preenchidos.
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        const assunto = encodeURIComponent(`Contato pelo portfólio - ${nome}`);
        const corpo = encodeURIComponent(
            `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone || 'Não informado'}\n\nMensagem:\n${mensagem}`
        );

        // mailto abre um aplicativo de e-mail; o usuario ainda confirma o envio.
        formStatus.textContent = 'Seu aplicativo de e-mail deve abrir. Confirme o envio por lá; se não abrir, envie para aksonmauro@gmail.com.';
        window.location.href = `mailto:aksonmauro@gmail.com?subject=${assunto}&body=${corpo}`;
    });
}