/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: FormValidator class for client-side form validation. Validates user input including
             email, phone, dates, and required fields. Displays error messages and success 
             notifications upon form submission

*/
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        if (!this.form) return;
        
        this.setupValidation();
    }

    setupValidation() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                this.submitForm();
            }
        });

        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    validateForm() {
        let isValid = true;
        const inputs = this.form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required`;
        }

        if (field.type === 'email' && value !== '') {
            const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailPattern.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        if (field.type === 'tel' && value !== '') {
            const phonePattern = /^[0-9]{10,15}$/;
            const cleanPhone = value.replace(/[-\s()]/g, '');
            if (!phonePattern.test(cleanPhone)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number (10-15 digits)';
            }
        }

        if (field.type === 'date' && value !== '') {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Date cannot be in the past';
            }
        }

        if (field.type === 'number' && value !== '') {
            const numValue = parseFloat(value);
            const min = parseFloat(field.min);
            const max = parseFloat(field.max);

            if (field.min && numValue < min) {
                isValid = false;
                errorMessage = `Minimum value is ${min}`;
            }
            if (field.max && numValue > max) {
                isValid = false;
                errorMessage = `Maximum value is ${max}`;
            }
        }

        if ((field.type === 'text' || field.tagName === 'TEXTAREA') && value !== '') {
            if (field.minLength && value.length < field.minLength) {
                isValid = false;
                errorMessage = `Minimum length is ${field.minLength} characters`;
            }
            if (field.maxLength && value.length > field.maxLength) {
                isValid = false;
                errorMessage = `Maximum length is ${field.maxLength} characters`;
            }
        }

        this.showError(field, isValid, errorMessage);
        return isValid;
    }

    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    showError(field, isValid, message) {
        let errorElement = field.parentNode.querySelector('.error-message');
        
        if (!isValid) {
            field.classList.add('error');
            field.classList.remove('success');
            
            if (!errorElement) {
                errorElement = document.createElement('span');
                errorElement.className = 'error-message';
                field.parentNode.appendChild(errorElement);
            }
            
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        } else if (field.value.trim() !== '') {
            field.classList.remove('error');
            field.classList.add('success');
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }
    }

    clearError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    submitForm() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        this.showSuccessMessage();
    }

    showSuccessMessage() {
        const overlay = document.createElement('div');
        overlay.className = 'success-overlay';
        overlay.innerHTML = `
            <div class="success-modal">
                <div class="success-icon">✓</div>
                <h2>Registration Successful!</h2>
                <p>Thank you for registering. We'll send you a confirmation email shortly.</p>
                <button class="btn-close" onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        this.form.reset();
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => input.classList.remove('success', 'error'));
        
        setTimeout(() => {
            window.location.href = 'thank-you.html';
        }, 3000);
    }
}