const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Toggle Menu and Hamburger Animation
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('open');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('open');
    });
});

// Optional: Active link logic on click
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Ek function banaye jo check kare
const scrollReveal = () => {
    const elements = document.querySelectorAll('.reveal');
    
    elements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top; // Element ki position check karo
        const windowHeight = window.innerHeight; // Screen ki height
        
        // Agar element screen ke andar aa gaya hai
        if (elementTop < windowHeight - 50) {
            el.classList.add('active');
        }
    });
};

// Jab scroll karen tab function chalao
window.addEventListener('scroll', scrollReveal);

// Pehli baar page load hone par bhi chalao taaki hero section dikh jaye
window.addEventListener('load', scrollReveal);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

// Saare cards aur title ko observe karo
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));


const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => projectObserver.observe(el));

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Card reveal animation
            entry.target.classList.add('active');
            
            // Progress bar animation
            const progressBar = entry.target.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.width = progressBar.getAttribute('data-width');
            }
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-card').forEach((card) => {
    skillObserver.observe(card);
});

// resume section 
const resumeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => {
    resumeObserver.observe(el);
});