// Welcome Message dengan nama
document.addEventListener('DOMContentLoaded', function() {
    // Set nama pengguna (bisa diganti dengan input user atau dari database)
    const userName = 'John Doe'; // Ganti dengan nama yang diinginkan
    document.getElementById('userName').textContent = userName;

    // Hamburger menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Form validation and submission
    const messageForm = document.getElementById('messageForm');
    const formResult = document.getElementById('formResult');

    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            displayFormResults();
            messageForm.reset();
            // Scroll ke hasil form
            formResult.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Real-time validation
    document.getElementById('name').addEventListener('input', validateName);
    document.getElementById('email').addEventListener('input', validateEmail);
    document.getElementById('interest').addEventListener('change', validateInterest);
    document.getElementById('message').addEventListener('input', validateMessage);
});

// Scroll to section function
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Form validation functions
function validateForm() {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isInterestValid = validateInterest();
    const isMessageValid = validateMessage();

    return isNameValid && isEmailValid && isInterestValid && isMessageValid;
}

function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    const nameValue = nameInput.value.trim();

    if (nameValue === '') {
        nameError.textContent = 'Name is required';
        nameInput.style.borderColor = '#dc3545';
        return false;
    } else if (nameValue.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        nameInput.style.borderColor = '#dc3545';
        return false;
    } else {
        nameError.textContent = '';
        nameInput.style.borderColor = '#28a745';
        return true;
    }
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === '') {
        emailError.textContent = 'Email is required';
        emailInput.style.borderColor = '#dc3545';
        return false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.style.borderColor = '#dc3545';
        return false;
    } else {
        emailError.textContent = '';
        emailInput.style.borderColor = '#28a745';
        return true;
    }
}

function validateInterest() {
    const interestInput = document.getElementById('interest');
    const interestError = document.getElementById('interestError');
    const interestValue = interestInput.value;

    if (interestValue === '') {
        interestError.textContent = 'Please select an interest';
        interestInput.style.borderColor = '#dc3545';
        return false;
    } else {
        interestError.textContent = '';
        interestInput.style.borderColor = '#28a745';
        return true;
    }
}

function validateMessage() {
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    const messageValue = messageInput.value.trim();

    if (messageValue === '') {
        messageError.textContent = 'Message is required';
        messageInput.style.borderColor = '#dc3545';
        return false;
    } else if (messageValue.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        messageInput.style.borderColor = '#dc3545';
        return false;
    } else {
        messageError.textContent = '';
        messageInput.style.borderColor = '#28a745';
        return true;
    }
}

// Display form results
function displayFormResults() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const interest = document.getElementById('interest').value;
    const message = document.getElementById('message').value;

    // Format interest text
    const interestText = {
        'web-design': 'Web Design',
        'development': 'Development',
        'consultation': 'Consultation',
        'collaboration': 'Collaboration'
    }[interest] || interest;

    document.getElementById('resultName').textContent = name;
    document.getElementById('resultEmail').textContent = email;
    document.getElementById('resultInterest').textContent = interestText;
    document.getElementById('resultMessage').textContent = message;

    formResult.style.display = 'block';
}

// Add smooth scrolling for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});