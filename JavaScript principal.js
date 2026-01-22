// Menu mobile toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');
    
    if (menuToggle && navMobile) {
        menuToggle.addEventListener('click', function() {
            navMobile.classList.toggle('active');
            
            // Animation du burger
            const spans = menuToggle.querySelectorAll('span');
            if (navMobile.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fermer le menu lors du clic sur un lien
        const navLinks = navMobile.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMobile.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// Smooth scroll pour les ancres (si besoin)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#top') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Formulaire de contact - pré-remplissage d'exemple
const exampleButton = document.querySelector('.fill-example');
if (exampleButton) {
    exampleButton.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('[name="nom"]').value = 'Jean Dupont';
        document.querySelector('[name="email"]').value = 'jean.dupont@exemple.fr';
        document.querySelector('[name="activite"]').value = 'Plomberie - artisan';
        document.querySelector('[name="delai"]').value = '1-2 mois';
        document.querySelector('[name="message"]').value = "Bonjour,\n\nJe suis plombier installé à Lyon depuis 10 ans. J'ai actuellement une page Facebook mais pas de site web.\n\nJe souhaite un site vitrine avec :\n- Présentation de mes services\n- Galerie de réalisations\n- Zone d'intervention\n- Formulaire de contact\n\nBudget : environ 1500-2000€\nDélai : flexible, idéalement d'ici 2 mois\n\nMerci !";
    });
}