/**
 * CinePipoca - Scripts Principais
 */

document.addEventListener('DOMContentLoaded', () => {

    // Configuração dos Carrosséis (Trilhos de filmes)
    const setupSliders = () => {
        const rowContainers = document.querySelectorAll('.row-container');

        rowContainers.forEach(container => {
            const slider = container.querySelector('.movies-slider');
            const leftBtn = container.querySelector('.left-btn');
            const rightBtn = container.querySelector('.right-btn');

            // Quantidade de scroll por clique (largura de 2 cards + gap)
            const scrollAmount = 430;

            if (leftBtn && rightBtn && slider) {
                leftBtn.addEventListener('click', () => {
                    slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                });

                rightBtn.addEventListener('click', () => {
                    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                });

                // Mostrar/Esconder botões baseado no scroll
                slider.addEventListener('scroll', () => {
                    if (slider.scrollLeft === 0) {
                        leftBtn.style.opacity = '0';
                        leftBtn.style.pointerEvents = 'none';
                    } else {
                        leftBtn.style.opacity = '1';
                        leftBtn.style.pointerEvents = 'auto';
                    }
                });

                // Inicializar estado do botão esquerdo
                if (slider.scrollLeft === 0) {
                    leftBtn.style.opacity = '0';
                    leftBtn.style.pointerEvents = 'none';
                }
            }
        });
    };

    // Navegação Ativa na Sidebar
    const setupSidebar = () => {
        const navLinks = document.querySelectorAll('.sidebar .nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Remove active de todos
                navLinks.forEach(l => l.classList.remove('active'));
                // Adiciona no clicado
                e.currentTarget.classList.add('active');
            });
        });
    };

    // Inicialização
    setupSliders();
    setupSidebar();

});
