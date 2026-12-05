// NAVBAR MOBILE
const navLinks = document.querySelectorAll('.nav-link');
const navbarCollapse = document.querySelector('#navbarNav');

navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
            collapse.hide();
        }
    });
});

// NAVBAR SCROLL EFFECT
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '8px 0';
    } else {
        navbar.style.padding = '13px 0';
    }
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', function() {
    let currentSection = '';
    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop & window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});
