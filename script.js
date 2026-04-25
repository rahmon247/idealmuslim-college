// ===== LOADING SCREEN MANAGEMENT =====
// Hide loading screen when page is fully loaded
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');

    // Add a small delay for better UX (minimum 1 second display)
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');

            // Remove from DOM after animation completes
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800); // Match the CSS transition duration
        }
    }, 1000); // Minimum display time
});

// ===== MOBILE MENU TOGGLE =====
// Get the hamburger menu and navigation menu elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle the active class on hamburger click
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close the mobile menu when a nav link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
// Handle smooth scrolling when clicking on navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== HERO CTA BUTTON =====
// Make the hero button scroll to admissions section
const heroBtn = document.getElementById('heroBtn');
if (heroBtn) {
    heroBtn.addEventListener('click', () => {
        const admissionsSection = document.getElementById('admissions');
        if (admissionsSection) {
            admissionsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// ===== EMAILJS INITIALIZATION =====
// Initialize EmailJS with your Public Key
// Get your Public Key from: https://dashboard.emailjs.com/admin/account
// Replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
emailjs.init('YOUR_PUBLIC_KEY');

// ===== CONTACT FORM HANDLING WITH EMAILJS =====
// Get the contact form element
const contactForm = document.getElementById('contactForm');

// Handle form submission and send via EmailJS
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form input values
        const userName = document.getElementById('name').value.trim();
        const userEmail = document.getElementById('email').value.trim();
        const userPhone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!userName || !userEmail || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Prepare template parameters for EmailJS
        // These should match the variables in your EmailJS email template
        const templateParams = {
            to_email: 'rahmonlee247@gmail.com', // Recipient email
            from_name: userName, // Sender's name
            from_email: userEmail, // Sender's email
            phone: userPhone || 'Not provided', // Phone number
            message: message, // Message content
            reply_to: userEmail // For reply functionality
        };

        try {
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Send email using EmailJS
            // Service ID and Template ID should be replaced with your actual IDs
            // Get these from: https://dashboard.emailjs.com/admin/services
            const response = await emailjs.send(
                'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
                'YOUR_TEMPLATE_ID',     // Replace with your EmailJS Template ID
                templateParams
            );

            // Show success message if email is sent
            if (response.status === 200) {
                showFormMessage('✓ Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
                contactForm.reset();
            }
        } catch (error) {
            // Show error message if email fails to send
            console.error('EmailJS Error:', error);
            showFormMessage('❌ Failed to send message. Please try again or contact us directly.', 'error');
        } finally {
            // Restore button state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}

// ===== FORM MESSAGE DISPLAY FUNCTION =====
// Display success or error messages on the form
function showFormMessage(messageText, messageType) {
    // Remove existing message if any
    const existingMessage = contactForm.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `form-message form-message-${messageType}`;
    messageElement.textContent = messageText;
    messageElement.style.cssText = `
        padding: 12px 15px;
        margin-bottom: 15px;
        border-radius: 5px;
        font-weight: 500;
        animation: slideIn 0.3s ease-out;
        background-color: ${messageType === 'success' ? '#1B5E20' : '#d32f2f'};
        color: white;
    `;

    // Insert message at the beginning of the form
    contactForm.insertBefore(messageElement, contactForm.firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            messageElement.remove();
        }, 300);
    }, 5000);
}

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
// Highlight the active navigation link based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });

    // Remove active class from all nav links
    navLinks.forEach(link => {
        link.style.color = '#fff';
        link.style.borderBottom = '2px solid transparent';
    });

    // Add active styling to the current section's nav link
    const currentNavLink = document.querySelector(`a[href="#${currentSection}"]`);
    if (currentNavLink) {
        currentNavLink.style.color = '#1565C0';
        currentNavLink.style.borderBottom = '2px solid #1565C0';
    }
});

// ===== NAVBAR SCROLL EFFECT =====
// Change navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = '#1B5E20';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'transparent';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = 'none';
    }
});

// ===== ADD CSS ANIMATION STYLES DYNAMICALLY =====
// Create and inject animation styles that are used for form messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// ===== HELPFUL CONSOLE LOG =====
// Log a message to help developers understand how to customize the site
console.log('%c Ideal Muslim College Website Loaded Successfully!', 'color: #1B5E20; font-size: 16px; font-weight: bold;');
console.log('%c✨ Loading animation active - displays for 1 second minimum.', 'color: #1565C0; font-size: 12px;');
console.log('%c💡 Tip: Replace placeholder images and text with your own content.', 'color: #1565C0; font-size: 12px;');
console.log('%c📧 Form submissions are logged to the console. Connect to a backend service in production.', 'color: #666; font-size: 12px;');
