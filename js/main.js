// =========================================================
// Smooth Scroll for Navigation Links
// =========================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 88;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =========================================================
// Active Navigation on Scroll
// =========================================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav a:not(.cta-btn)');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });

    // Add scrolled class to header
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// =========================================================
// Contact Form Submission Handler
// =========================================================
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Show success message (in production, this would submit to a backend)
    alert(`Thank you ${name}! We'll get back to you at ${email} soon.`);

    // Reset form
    e.target.reset();
});

// =========================================================
// Intersection Observer for Scroll Animations
// =========================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service items and portfolio items
document.querySelectorAll('.service-item, .portfolio-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// =========================================================
// Mobile hamburger menu toggle
// - Toggles .active on the button and nav
// - Adds body.menu-open to prevent background scroll when open
// - Closes the menu when a nav link is clicked
// =========================================================
(() => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    const body = document.body;
    // Close button inside the mobile nav overlay (added for small screens)
    const navClose = document.querySelector('.nav-close');

    if (!mobileBtn || !nav) return; // nothing to do if elements missing

    // initialize accessible state
    mobileBtn.setAttribute('aria-expanded', 'false');
    // Toggle open/close and update ARIA attributes
    mobileBtn.addEventListener('click', () => {
        const isOpen = mobileBtn.classList.toggle('active');
        nav.classList.toggle('active', isOpen);
        body.classList.toggle('menu-open', isOpen);
        // Update aria-expanded and label for screen readers
        mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        mobileBtn.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    // Close nav when any link is clicked (useful on mobile)
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                mobileBtn.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
    });

    // If a dedicated close button exists in the nav, wire it to close the mobile menu
    if (navClose) {
        // Clicking this button will close the overlay and restore accessible state
        navClose.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            nav.classList.remove('active');
            body.classList.remove('menu-open');
            mobileBtn.setAttribute('aria-expanded', 'false');
            mobileBtn.setAttribute('aria-label', 'Open navigation');
            // return focus to the hamburger for keyboard users
            mobileBtn.focus();
        });
    }
})();