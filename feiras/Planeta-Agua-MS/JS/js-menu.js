// ----- JS DO MENU -----
// Gerenciamento do Menu Mobile
const menuToggle = document.getElementById('menu-toggle');
const menuContainer = document.getElementById('menu-container');
const menuLinks = document.querySelectorAll('.menu-nav a');

// Toggle do menu mobile
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    menuContainer.classList.toggle('active');
});

// Scroll para as seções
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Fechar menu mobile se estiver aberto
            menuToggle.classList.remove('active');
            menuContainer.classList.remove('active');
            
            // Scroll
            const headerHeight = 70;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Matheus Manja 