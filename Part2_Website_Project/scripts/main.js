/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: Main JavaScript initialization file. Initializes all classes, sets up event listeners,
             handles navigation highlighting, smooth scrolling, mobile menu, and scroll animations.
             Coordinates all JavaScript functionality across the website

*/
let eventManager;
let formValidator;
let budgetCalculator;
let slidingForm;
let parallaxEffect;

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('events-container')) {
        eventManager = new EventManager();
    }

    if (document.getElementById('registration-form')) {
        formValidator = new FormValidator('registration-form');
    }

    if (document.getElementById('budget-calculator')) {
        budgetCalculator = new BudgetCalculator();
    }

    if (document.getElementById('form-container')) {
        slidingForm = new SlidingForm();
    }

    parallaxEffect = new ParallaxEffect();

    setupActiveNavigation();
    setupSmoothScrolling();
    setupMobileMenu();
});

function setupActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('main-navigation');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});