// --- 1. Button Based Interaction & onClick Event ---
const themeBtn = document.getElementById('theme-btn');

// Using the strict 'onclick' event handler requirement
themeBtn.onclick = function() {
    document.body.classList.toggle('dark-mode');
    
    // Change button text based on state
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Light Mode';
    } else {
        themeBtn.textContent = 'Toggle Theme';
    }
};

// --- 2. onMouse Events (mouseover / mouseout) ---
const interactiveBtn = document.getElementById('interactive-btn');

interactiveBtn.onmouseover = function() {
    this.style.backgroundColor = '#e74c3c'; // Turns red on hover
    this.textContent = 'Mouse is over me!';
};

interactiveBtn.onmouseout = function() {
    this.style.backgroundColor = '#3498db'; // Reverts to blue
    this.textContent = 'Hover Over Me!';
};

// --- 3. Form Validation ---
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.onsubmit = function(event) {
    // Prevent the page from refreshing on submit
    event.preventDefault(); 
    
    // Fetch input values
    const nameValue = document.getElementById('name').value.trim();
    const emailValue = document.getElementById('email').value.trim();
    
    // Validation Logic
    if (nameValue === '' || emailValue === '') {
        formMessage.textContent = 'Error: Both Name and Email are required!';
        formMessage.style.color = 'red';
    } else if (!emailValue.includes('@') || !emailValue.includes('.')) {
        formMessage.textContent = 'Error: Please enter a valid email address.';
        formMessage.style.color = 'red';
    } else {
        formMessage.textContent = 'Success: Your message has been sent!';
        formMessage.style.color = 'green';
        
        // Clear the form fields after successful validation
        contactForm.reset(); 
    }
};