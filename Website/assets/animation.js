// Simple animation trigger for page sections
window.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.animate-fade-in, .animate-slide-in, .animate-fade-in-up, .animate-slide-in-up').forEach(function(el) {
        el.classList.add('animated');
    });
});
