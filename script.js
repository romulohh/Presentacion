document.addEventListener('DOMContentLoaded', () => {
    // Aquí puedes añadir interactividad a la página si lo necesitas.
    // Por ejemplo, para un futuro "modo oscuro" o animaciones.
    
    console.log("¡El portafolio está listo para ser llenado!");

    // Ejemplo de cómo podrías interactuar con los elementos
    const projectLinks = document.querySelectorAll('.project-link');
    
    projectLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Puedes añadir aquí un análisis (analytics) o algún efecto
            // console.log(`Enlace de proyecto clickeado: ${event.target.textContent}`);
        });
    });
});