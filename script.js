/**
 * scripts.js for Babu Owino Portfolio
 */

// Tab Switching Logic for Achievements Section
function switchTab(tabId) {
    // Hide all panels
    const panels = document.querySelectorAll('.ach-panel');
    panels.forEach(panel => {
        panel.classList.remove('active');
    });

    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.ach-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected panel
    document.getElementById(tabId).classList.add('active');

    // Add active class to clicked tab
    event.currentTarget.classList.add('active');
}

// Scroll Reveal Logic (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = function (entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once revealed
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px', // trigger slightly before it scrolls into full view
    threshold: 0.1
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

// Attach observer and trigger immediately on load for visible elements
revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Immediately invoke for elements that might already be in the viewport on load
setTimeout(() => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight) {
            el.classList.add('visible');
        }
    });
}, 100);

// Basic Mobile Navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    // Add scroll listener for nav background
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10,14,26,0.98)';
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            nav.style.background = 'rgba(10,14,26,0.92)';
            nav.style.boxShadow = 'none';
        }
    });

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });

        // Close menu on link click
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
            });
        });
    }
});
