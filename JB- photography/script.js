document.addEventListener('DOMContentLoaded', function() {
    
    // Get form element
    const contactForm = document.getElementById('contactForm');
    
    // Only run if contact form exists on page
    if (contactForm) {
        
        // Get form fields
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const phoneField = document.getElementById('phone');
        const messageField = document.getElementById('message');
        
        // Get error message elements
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const phoneError = document.getElementById('phoneError');
        const messageError = document.getElementById('messageError');
        
        // Get success message element
        const successMessage = document.getElementById('successMessage');
        
        // Email validation regex pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Form submit event
        contactForm.addEventListener('submit', function(e) {
            // Prevent default form submission
            e.preventDefault();
            
            // Reset all validation states
            resetValidation();
            
            // Validation flag
            let isValid = true;
            
            // Validate Name (required, not empty)
            if (nameField.value.trim() === '') {
                showError(nameField, nameError, 'Please enter your name');
                isValid = false;
            } else {
                showSuccess(nameField);
            }
            
            // Validate Email (required, valid format)
            if (emailField.value.trim() === '') {
                showError(emailField, emailError, 'Please enter your email');
                isValid = false;
            } else if (!emailPattern.test(emailField.value.trim())) {
                showError(emailField, emailError, 'Please enter a valid email address');
                isValid = false;
            } else {
                showSuccess(emailField);
            }
            
            // Validate Message (required, minimum 20 characters)
            if (messageField.value.trim() === '') {
                showError(messageField, messageError, 'Please enter a message');
                isValid = false;
            } else if (messageField.value.trim().length < 20) {
                showError(messageField, messageError, 'Message must be at least 20 characters long');
                isValid = false;
            } else {
                showSuccess(messageField);
            }
            
            // If all validations pass
            if (isValid) {
                // Show success message
                successMessage.classList.add('show');
                
                // Reset form
                contactForm.reset();
                
                // Remove validation classes
                removeValidationClasses();
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.classList.remove('show');
                }, 5000);
                
                // CHANGE: In a real website, you would submit the form data to a server here
                console.log('Form submitted successfully!');
                console.log('Name:', nameField.value);
                console.log('Email:', emailField.value);
                console.log('Phone:', phoneField.value);
                console.log('Message:', messageField.value);
            }
        });
        
        // Function to show error
        function showError(field, errorElement, message) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
        
        // Function to show success
        function showSuccess(field) {
            field.classList.add('is-valid');
            field.classList.remove('is-invalid');
        }
        
        // Function to reset validation
        function resetValidation() {
            // Hide all error messages
            nameError.classList.remove('show');
            emailError.classList.remove('show');
            phoneError.classList.remove('show');
            messageError.classList.remove('show');
            
            // Remove validation classes
            removeValidationClasses();
        }
        
        // Function to remove validation classes
        function removeValidationClasses() {
            nameField.classList.remove('is-valid', 'is-invalid');
            emailField.classList.remove('is-valid', 'is-invalid');
            phoneField.classList.remove('is-valid', 'is-invalid');
            messageField.classList.remove('is-valid', 'is-invalid');
        }
        
        // Real-time validation on blur (when user leaves field)
        nameField.addEventListener('blur', function() {
            if (this.value.trim() !== '') {
                showSuccess(this);
                nameError.classList.remove('show');
            }
        });
        
        emailField.addEventListener('blur', function() {
            if (emailPattern.test(this.value.trim())) {
                showSuccess(this);
                emailError.classList.remove('show');
            }
        });
        
        messageField.addEventListener('blur', function() {
            if (this.value.trim().length >= 20) {
                showSuccess(this);
                messageError.classList.remove('show');
            }
        });
    }
});