// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            const offset = document.querySelector('.navbar').offsetHeight;
            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: 'smooth'
            });
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// ===================================
// Mobile Menu Toggle
// ===================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));

document.addEventListener('click', e => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// ===================================
// Active Nav Link on Scroll
// ===================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    const scrollY = window.scrollY;
    const navH = document.querySelector('.navbar').offsetHeight;

    sections.forEach(sec => {
        const top = sec.offsetTop - navH - 120;
        const bottom = top + sec.offsetHeight;

        if (scrollY >= top && scrollY < bottom) {
            const id = sec.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav, { passive: true });

// ===================================
// Navbar subtle shadow on scroll
// ===================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.25)';
    } else {
        navbar.style.boxShadow = '0 1px 0 rgba(255,255,255,0.05)';
    }
}, { passive: true });

// ===================================
// Fade-in on Scroll (Intersection Observer)
// ===================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.event-card, .highlight-card, .community-card, .menu-category').forEach(el => {
    el.classList.add('fade-in');
    fadeObserver.observe(el);
});
