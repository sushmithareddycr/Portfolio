/**
 * Portfolio Website JavaScript
 * Handles interactive features including hamburger menu, form validation,
 * and smooth scrolling functionality
 * 
 * DEBUG MODE: Set to true to enable detailed console logging
 */

const DEBUG_MODE = true;

function debugLog(category, message, data = null) {
    if (DEBUG_MODE) {
        const timestamp = new Date().toLocaleTimeString();
        console.log(`[${timestamp}] [${category}] ${message}`, data || '');
    }
}

function debugError(category, message, error = null) {
    console.error(`[ERROR] [${category}] ${message}`, error || '');
}

// Log when script loads
debugLog('INIT', 'Portfolio script loaded successfully');
debugLog('INIT', 'DEBUG_MODE:', DEBUG_MODE);

// ============================================
// HAMBURGER MENU TOGGLE FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    debugLog('DOM', 'DOM Content Loaded - Initializing event listeners');
    
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (!hamburger || !navMenu) {
        debugError('HAMBURGER', 'Hamburger menu elements not found in DOM');
        console.warn('Hamburger or nav menu element is missing');
        return;
    }
    
    debugLog('HAMBURGER', 'Hamburger menu elements found', { hamburger, navMenu });
    
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function(e) {
        debugLog('HAMBURGER', 'Hamburger clicked');
        navMenu.classList.toggle('active');
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        debugLog('HAMBURGER', 'Menu toggled', { isExpanded: !isExpanded });
    });

    // Close menu when a nav link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    debugLog('HAMBURGER', 'Navigation links found:', navLinks.length);
    
    navLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            debugLog('HAMBURGER', `Nav link ${index} clicked: ${this.textContent}`);
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            debugLog('HAMBURGER', 'Closing menu: click outside detected');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // ============================================
    // SMOOTH SCROLLING FOR NAVIGATION LINKS
    // ============================================
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    debugLog('SCROLL', 'Smooth scroll links found:', smoothScrollLinks.length);
    
    smoothScrollLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            debugLog('SCROLL', `Smooth scroll link ${index} clicked: ${href}`);
            
            // Skip if it's just '#'
            if (href === '#') {
                debugLog('SCROLL', 'Skipping hash-only link');
                return;
            }
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                debugLog('SCROLL', 'Target element found, scrolling to:', href);
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                debugError('SCROLL', `Target element not found: ${href}`);
            }
        });
    });

    // ============================================
    // PROJECT FILTERING FUNCTIONALITY
    // ============================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    debugLog('FILTER', 'Filter elements initialized', { 
        buttons: filterButtons.length, 
        cards: projectCards.length 
    });
    
    function filterProjects(category) {
        debugLog('FILTER', `Filtering projects by category: ${category}`);
        let visibleCount = 0;
        
        projectCards.forEach((card, index) => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'block';
                card.classList.add('fade-in');
                visibleCount++;
                debugLog('FILTER', `Card ${index} (${cardCategory}) shown`);
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
                debugLog('FILTER', `Card ${index} (${cardCategory}) hidden`);
            }
        });
        
        debugLog('FILTER', `Filtering complete - ${visibleCount} projects visible`);
    }
    
    filterButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            debugLog('FILTER', `Filter button ${index} clicked: ${this.textContent}`);
            
            // Update active state
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            // Filter projects
            const category = this.getAttribute('data-filter');
            debugLog('FILTER', `Applying filter: ${category}`);
            filterProjects(category);
        });
    });

    // ============================================
    // LIGHTBOX FUNCTIONALITY
    // ============================================
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    debugLog('LIGHTBOX', 'Lightbox elements initialized', { 
        modal: !!lightboxModal,
        image: !!lightboxImage,
        close: !!lightboxClose,
        prev: !!lightboxPrev,
        next: !!lightboxNext
    });
    
    let currentImageIndex = 0;
    let projectImages = [];
    
    function initLightbox() {
        projectImages = Array.from(document.querySelectorAll('.project-image:not([style*="display: none"])'));
        debugLog('LIGHTBOX', `Initialized with ${projectImages.length} images`);
        
        projectImages.forEach((image, index) => {
            image.addEventListener('click', function(e) {
                e.preventDefault();
                debugLog('LIGHTBOX', `Image ${index} clicked, opening lightbox`);
                currentImageIndex = index;
                openLightbox(image);
            });
        });
    }
    
    function openLightbox(image) {
        try {
            const article = image.closest('.project-card');
            if (!article) {
                debugError('LIGHTBOX', 'Parent article not found');
                return;
            }
            
            const title = article.querySelector('h3').textContent;
            const description = article.querySelector('p').textContent;
            
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            
            lightboxModal.classList.add('active');
            lightboxModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            
            debugLog('LIGHTBOX', `Lightbox opened - Image: ${title}`, { index: currentImageIndex });
        } catch (error) {
            debugError('LIGHTBOX', 'Error opening lightbox', error);
        }
    }
    
    function closeLightbox() {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        debugLog('LIGHTBOX', 'Lightbox closed');
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % projectImages.length;
        debugLog('LIGHTBOX', `Next image: ${currentImageIndex}`);
        openLightbox(projectImages[currentImageIndex]);
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + projectImages.length) % projectImages.length;
        debugLog('LIGHTBOX', `Previous image: ${currentImageIndex}`);
        openLightbox(projectImages[currentImageIndex]);
    }
    
    // Close lightbox events
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    const backdrop = document.querySelector('.lightbox-backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', closeLightbox);
    }
    
    // Navigation in lightbox
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPrevImage);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightboxModal.classList.contains('active')) {
            if (e.key === 'ArrowRight') {
                debugLog('LIGHTBOX', 'Arrow Right pressed');
                showNextImage();
            }
            if (e.key === 'ArrowLeft') {
                debugLog('LIGHTBOX', 'Arrow Left pressed');
                showPrevImage();
            }
            if (e.key === 'Escape') {
                debugLog('LIGHTBOX', 'Escape pressed');
                closeLightbox();
            }
        }
    });
    
    // Initialize lightbox on page load
    initLightbox();

    // ============================================
    // FORM VALIDATION WITH REAL-TIME FEEDBACK
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('form-message');
    
    debugLog('FORM', 'Form validation elements initialized', {
        form: !!contactForm,
        name: !!nameInput,
        email: !!emailInput,
        subject: !!subjectInput,
        message: !!messageInput
    });
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    /**
     * Validate name field
     */
    function validateName(value) {
        const trimmed = value.trim();
        if (trimmed === '') {
            return { valid: false, message: 'Name is required' };
        }
        if (trimmed.length < 2) {
            return { valid: false, message: 'Name must be at least 2 characters' };
        }
        if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
            return { valid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
        }
        return { valid: true, message: '' };
    }
    
    /**
     * Validate email field
     */
    function validateEmail(value) {
        const trimmed = value.trim();
        if (trimmed === '') {
            return { valid: false, message: 'Email is required' };
        }
        if (!emailRegex.test(trimmed)) {
            return { valid: false, message: 'Please enter a valid email address' };
        }
        return { valid: true, message: '' };
    }
    
    /**
     * Validate subject field
     */
    function validateSubject(value) {
        const trimmed = value.trim();
        if (trimmed === '') {
            return { valid: false, message: 'Subject is required' };
        }
        if (trimmed.length < 3) {
            return { valid: false, message: 'Subject must be at least 3 characters' };
        }
        if (trimmed.length > 100) {
            return { valid: false, message: 'Subject cannot exceed 100 characters' };
        }
        return { valid: true, message: '' };
    }
    
    /**
     * Validate message field
     */
    function validateMessage(value) {
        const trimmed = value.trim();
        if (trimmed === '') {
            return { valid: false, message: 'Message is required' };
        }
        if (trimmed.length < 10) {
            return { valid: false, message: 'Message must be at least 10 characters' };
        }
        if (trimmed.length > 500) {
            return { valid: false, message: 'Message cannot exceed 500 characters' };
        }
        return { valid: true, message: '' };
    }
    
    /**
     * Update field validation state
     */
    function updateFieldValidation(input, validation) {
        const fieldName = input.id;
        const errorElement = document.getElementById(`${fieldName}-error`);
        const successElement = document.getElementById(`${fieldName}-success`);
        
        debugLog('FORM', `Validating field: ${fieldName}`, { valid: validation.valid });
        
        if (validation.valid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            if (errorElement) errorElement.classList.remove('show');
            if (successElement) successElement.classList.add('show');
        } else {
            input.classList.add('invalid');
            input.classList.remove('valid');
            if (errorElement) {
                errorElement.textContent = validation.message;
                errorElement.classList.add('show');
            }
            if (successElement) successElement.classList.remove('show');
        }
    }
    
    /**
     * Real-time validation on input
     */
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            const validation = validateName(this.value);
            updateFieldValidation(this, validation);
        });
        
        nameInput.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                const validation = validateName(this.value);
                updateFieldValidation(this, validation);
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const validation = validateEmail(this.value);
            updateFieldValidation(this, validation);
        });
        
        emailInput.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                const validation = validateEmail(this.value);
                updateFieldValidation(this, validation);
            }
        });
    }
    
    if (subjectInput) {
        subjectInput.addEventListener('blur', function() {
            const validation = validateSubject(this.value);
            updateFieldValidation(this, validation);
        });
        
        subjectInput.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                const validation = validateSubject(this.value);
                updateFieldValidation(this, validation);
            }
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            const validation = validateMessage(this.value);
            updateFieldValidation(this, validation);
        });
        
        messageInput.addEventListener('input', function() {
            // Update character count
            const charCount = this.value.length;
            const charCountElement = document.getElementById('message-count');
            if (charCountElement) {
                charCountElement.textContent = charCount;
            }
            
            // Real-time validation
            if (this.classList.contains('invalid')) {
                const validation = validateMessage(this.value);
                updateFieldValidation(this, validation);
            }
        });
    }
    
    /**
     * Form submission with validation
     */
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            debugLog('FORM', 'Form submission initiated');
            
            // Clear previous message
            formMessage.classList.remove('success', 'error');
            formMessage.textContent = '';
            
            // Validate all fields
            const nameValidation = validateName(nameInput.value);
            const emailValidation = validateEmail(emailInput.value);
            const subjectValidation = validateSubject(subjectInput.value);
            const messageValidation = validateMessage(messageInput.value);
            
            debugLog('FORM', 'Validation results', {
                name: nameValidation.valid,
                email: emailValidation.valid,
                subject: subjectValidation.valid,
                message: messageValidation.valid
            });
            
            // Update all field states
            updateFieldValidation(nameInput, nameValidation);
            updateFieldValidation(emailInput, emailValidation);
            updateFieldValidation(subjectInput, subjectValidation);
            updateFieldValidation(messageInput, messageValidation);
            
            // Check if all fields are valid
            if (nameValidation.valid && emailValidation.valid && subjectValidation.valid && messageValidation.valid) {
                debugLog('FORM', 'Form validation passed - showing success message');
                // All fields are valid
                formMessage.classList.add('success');
                formMessage.textContent = '✓ Thank you! Your message has been sent successfully. I will get back to you soon.';
                
                // Reset form
                setTimeout(() => {
                    contactForm.reset();
                    // Clear validation states
                    nameInput.classList.remove('valid');
                    emailInput.classList.remove('valid');
                    subjectInput.classList.remove('valid');
                    messageInput.classList.remove('valid');
                    document.querySelectorAll('.success-message').forEach(el => el.classList.remove('show'));
                    debugLog('FORM', 'Form reset after successful submission');
                }, 1000);
            } else {
                // Show error message
                debugLog('FORM', 'Form validation failed - showing errors');
                formMessage.classList.add('error');
                formMessage.textContent = '✗ Please fix the errors above and try again.';
                
                // Focus on first invalid field
                if (!nameValidation.valid) {
                    nameInput.focus();
                    debugLog('FORM', 'Focus set to name field');
                }
                else if (!emailValidation.valid) {
                    emailInput.focus();
                    debugLog('FORM', 'Focus set to email field');
                }
                else if (!subjectValidation.valid) {
                    subjectInput.focus();
                    debugLog('FORM', 'Focus set to subject field');
                }
                else if (!messageValidation.valid) {
                    messageInput.focus();
                    debugLog('FORM', 'Focus set to message field');
                }
            }
        });
    }

    // ============================================
    // SCROLL TO TOP BUTTON (Optional Enhancement)
    // ============================================
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // ACTIVE NAVIGATION LINK INDICATOR
    // ============================================
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ============================================
    // FORM INPUT FOCUS ENHANCEMENT
    // ============================================
    const formInputs = document.querySelectorAll('input, textarea');
    
    formInputs.forEach(input => {
        // Add focus class for styling
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    // ============================================
    // PAGE LOAD ANIMATION
    // ============================================
    document.body.style.opacity = '0';
    
    window.addEventListener('load', function() {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    });

});

/**
 * Utility function to validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Utility function to fetch JSON data (for future API integration)
 * @param {string} url - URL to fetch
 * @param {function} callback - Callback function
 */
function fetchData(url, callback) {
    fetch(url)
        .then(response => response.json())
        .then(data => callback(data))
        .catch(error => console.error('Error fetching data:', error));
}

/**
 * Log page analytics (optional)
 * Can be extended to send data to analytics service
 */
function logPageView(pageName) {
    if (typeof window.gtag !== 'undefined') {
        window.gtag('event', 'page_view', {
            page_title: pageName,
            page_path: window.location.pathname
        });
    } else {
        console.log('Page view logged:', pageName);
    }
}

// Log initial page view
logPageView(document.title);
