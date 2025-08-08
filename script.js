// Este script es para funcionalidades extra. Por ahora, solo simula el envío del formulario.
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    
    if(contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Evita que la página se recargue

            // Aquí puedes agregar lógica para enviar el formulario a un servicio de backend
            // o a un servicio como Formspree, Netlify Forms, etc.
            
            // Por ahora, solo muestra un mensaje de éxito
            alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
            contactForm.reset();
        });
    }
});