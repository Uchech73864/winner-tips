document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show'); // toggles mobile menu
    });
});
// Optional: detect click and do something
const whatsappBtn = document.querySelector('.whatsapp-btn');

if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        console.log('WhatsApp button clicked!');
        // You can add custom behavior here if needed
    });
}
