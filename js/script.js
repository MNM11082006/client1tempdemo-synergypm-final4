// ===== MOBILE NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.querySelector('.primary-nav');
    const body = document.body;
    
    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking on links
        const navLinks = document.querySelectorAll('.primary-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (primaryNav.classList.contains('active') && 
                !primaryNav.contains(e.target) && 
                !navToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && primaryNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }
    
    function toggleMobileMenu() {
        primaryNav.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Change hamburger icon to X
        const icon = navToggle.querySelector('i');
        if (primaryNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
    
    function closeMobileMenu() {
        primaryNav.classList.remove('active');
        body.classList.remove('menu-open');
        
        // Change X icon back to hamburger
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
    
    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        initContactForm();
    }
    
    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        initFAQAccordion();
    }
    
    // ===== UPDATE COPYRIGHT YEAR =====
    updateCopyrightYear();
});

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const sendAnotherBtn = document.getElementById('sendAnother');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        const requiredFields = contactForm.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#ff6b6b';
            } else {
                field.style.borderColor = '';
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Show success message (demo)
        if (formSuccess) {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
        }
    });
    
    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', () => {
            if (formSuccess) formSuccess.style.display = 'none';
            contactForm.style.display = 'block';
            contactForm.reset();
            
            // Reset any error styles
            const fields = contactForm.querySelectorAll('input, textarea, select');
            fields.forEach(field => {
                field.style.borderColor = '';
            });
        });
    }
}

// ===== FAQ ACCORDION =====
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const toggleBtn = item.querySelector('.faq-toggle');
        const question = item.querySelector('.faq-question');
        
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => toggleFAQ(item));
        }
        
        if (question) {
            question.addEventListener('click', () => toggleFAQ(item));
        }
    });
    
    function toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQs
        faqItems.forEach(faq => {
            if (faq !== item) {
                faq.classList.remove('active');
                updateFAQIcon(faq, false);
            }
        });
        
        // Toggle current FAQ
        if (!isActive) {
            item.classList.add('active');
            updateFAQIcon(item, true);
        } else {
            item.classList.remove('active');
            updateFAQIcon(item, false);
        }
    }
    
    function updateFAQIcon(item, isOpen) {
        const icon = item.querySelector('.faq-toggle i');
        if (icon) {
            icon.className = isOpen ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
        }
    }
}

// ===== UTILITY FUNCTIONS =====
function updateCopyrightYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#" or external link
        if (href === '#' || href.includes('http')) return;
        
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('.site-header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});