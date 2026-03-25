// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Add Reveal Animation Classes
    // Add the 'reveal' class to sections/elements we want to animate on scroll
    const revealElements = [
        document.querySelector('.hero-content'),
        document.querySelector('.hero-image-wrapper'),
        document.querySelector('.problem-section'),
        document.querySelector('.solution-section'),
        ...document.querySelectorAll('.offer-card'),
        document.querySelector('.transformation-card'),
        ...document.querySelectorAll('.testimonial-card'),
        ...document.querySelectorAll('.step-item'),
        document.querySelector('.cta-container')
    ];

    revealElements.forEach(el => {
        if (el) el.classList.add('reveal');
    });

    // 3. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Element triggers when 15% is visible
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        if (el) revealOnScroll.observe(el);
    });

    // 4. Smooth Scrolling for Anchor Links (Mobile/Fallback)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
