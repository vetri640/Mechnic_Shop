// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
        
        // Trigger initial animations for hero section
        const initialElements = document.querySelectorAll('.hero .reveal-up');
        initialElements.forEach(el => el.classList.add('active'));
    }, 800);
});

// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.custom-cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Follower has a slight delay handled by CSS transition, but we set position here
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// Add hover states for cursor
const hoverElements = document.querySelectorAll('a, button, .magnetic, .service-card, .gallery-item');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Magnetic Elements Logic (SaaS micro-interaction)
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const position = el.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        
        // Move element slightly towards cursor
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
        // Reset element position
        el.style.transform = 'translate(0px, 0px)';
    });
});

// Sticky Floating Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Overlay
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const closeMenuBtn = document.querySelector('.close-menu-btn');
const mobileOverlay = document.querySelector('.mobile-menu-overlay');
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

mobileMenuBtn.addEventListener('click', () => {
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
});

function closeMenu() {
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeMenuBtn.addEventListener('click', closeMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Advanced Intersection Observer for Scroll Reveals
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target); // Only reveal once
        }
    });
}, observerOptions);

const revealElements = document.querySelectorAll('.reveal-up:not(.hero .reveal-up), .reveal-left, .reveal-right, .reveal-scale');
revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            // Header offset for floating nav
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Mock Form Submission
const serviceForm = document.getElementById('serviceForm');
const formSuccess = document.getElementById('formSuccess');

if (serviceForm) {
    serviceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Button loading state mock
        const btn = serviceForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Executing...';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            formSuccess.style.display = 'block';
            serviceForm.reset();
            
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}
