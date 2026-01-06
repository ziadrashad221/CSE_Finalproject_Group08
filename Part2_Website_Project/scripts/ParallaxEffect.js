/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: ParallaxEffect class for implementing parallax scrolling effect. Elements move at
             different speeds based on scroll position to create depth and visual interest
*/
class ParallaxEffect {
    constructor() {
        this.parallaxElements = document.querySelectorAll('.parallax');
        if (this.parallaxElements.length > 0) {
            this.setupParallax();
        }
    }

    setupParallax() {
        window.addEventListener('scroll', () => {
            this.updateParallax();
        });

        this.updateParallax();
    }

    updateParallax() {
        const scrolled = window.pageYOffset;

        this.parallaxElements.forEach((el) => {
            const speed = el.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }
}