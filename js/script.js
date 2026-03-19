document.addEventListener('DOMContentLoaded', () => {

    /* ================= MENU MOBILE ================= */
    const menuBtn = document.querySelector('#menu-btn');
    const navbar  = document.querySelector('.navbar');

    if(menuBtn){
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('fa-times');
            navbar.classList.toggle('active');
        });
    }

    window.addEventListener('scroll', () => {
        menuBtn.classList.remove('fa-times');
        navbar.classList.remove('active');
    });

    /* ================= FUNDO ANIMADO ================= */
    const background = document.querySelector('.gradient-background');
    const MAX_BOXES = 20; // limite para performance

    function createBox(){
        if(!background) return;

        // limita quantidade de elementos na tela
        if(background.children.length > MAX_BOXES) return;

        const box = document.createElement('span');
        box.classList.add('animated-box');

        const size = Math.random() * 60 + 20;
        const duration = Math.random() * 2 + 3;

        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.left = `${Math.random() * window.innerWidth}px`;
        box.style.top = `${window.innerHeight + size}px`;
        box.style.animationDuration = `${duration}s`;

        background.appendChild(box);

        setTimeout(() => {
            box.remove();
        }, duration * 1000);
    }

    setInterval(createBox, 600);

});
