document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const id = this.getAttribute('href');
        const alvo = document.querySelector(id);
        if (alvo) {
            window.scrollTo({
                top: alvo.offsetTop - 20,
                behavior: 'smooth'
            });
        }
    });
});

const form = document.querySelector('.formulario-contato');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✅ Mensagem enviada! Obrigado pelo contato.');
        this.reset();
    });
}