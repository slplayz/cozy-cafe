document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('navList');
    toggle.addEventListener('click', () => {
        const open = nav.style.display === 'flex';
        nav.style.display = open ? 'none' : 'flex';
        toggle.setAttribute('aria-expanded', String(!open));
    });

    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value || 'Friend';
        alert(`Thanks, ${name}! We received your message and will get back to you soon.`);
        form.reset();
    });
});
