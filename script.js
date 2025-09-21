document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    const startScreen = document.getElementById('start-screen');
    const backgroundMusic = document.getElementById('background-music');
    const cardContainer = document.getElementById('card-container');

    startButton.addEventListener('click', async () => {
        // Ocultar la pantalla de inicio
        startScreen.style.transition = 'opacity 1s';
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.display = 'none';
        }, 1000);

        // Mostrar el contenedor de la tarjeta
        cardContainer.classList.remove('hidden');

        // Intentar reproducir la música
        try {
            await backgroundMusic.play();
        } catch (error) {
            console.warn("La reproducción automática de música fue bloqueada por el navegador.", error);
        }
    });
});