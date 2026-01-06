/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: SlidingForm class for creating responsive sliding animations between login and
             registration forms. Implements smooth transitions and form switching functionality

*/
class SlidingForm {
    constructor() {
        this.container = document.getElementById('form-container');
        if (!this.container) return;
        
        this.loginForm = document.getElementById('login-form');
        this.registerForm = document.getElementById('register-form');
        this.setupToggle();
    }

    setupToggle() {
        const showRegisterBtn = document.getElementById('show-register');
        const showLoginBtn = document.getElementById('show-login');

        if (showRegisterBtn) {
            showRegisterBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.slideToRegister();
            });
        }

        if (showLoginBtn) {
            showLoginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.slideToLogin();
            });
        }
    }

    slideToRegister() {
        this.container.classList.add('register-mode');
        this.loginForm.style.transform = 'translateX(-100%)';
        this.loginForm.style.opacity = '0';
        
        setTimeout(() => {
            this.loginForm.style.display = 'none';
            this.registerForm.style.display = 'block';
            
            setTimeout(() => {
                this.registerForm.style.transform = 'translateX(0)';
                this.registerForm.style.opacity = '1';
            }, 50);
        }, 300);
    }

    slideToLogin() {
        this.container.classList.remove('register-mode');
        this.registerForm.style.transform = 'translateX(100%)';
        this.registerForm.style.opacity = '0';
        
        setTimeout(() => {
            this.registerForm.style.display = 'none';
            this.loginForm.style.display = 'block';
            
            setTimeout(() => {
                this.loginForm.style.transform = 'translateX(0)';
                this.loginForm.style.opacity = '1';
            }, 50);
        }, 300);
    }
}