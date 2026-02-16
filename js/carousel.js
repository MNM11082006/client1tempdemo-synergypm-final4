// ===== ULTRA SIMPLE CAROUSEL =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel if it exists on the page
    const simpleCarousel = document.getElementById('simpleCarousel');
    if (simpleCarousel) {
        initSimpleCarousel();
    }
    
    // ===== UPDATE COPYRIGHT YEAR =====
    updateCopyrightYear();
});

// ===== SIMPLE CAROUSEL FUNCTION =====
function initSimpleCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    let autoInterval = null;
    const delay = 3000; // 1 second between slides
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the current slide
        slides[index].classList.add('active');
        
        // Activate the corresponding dot
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentIndex = index;
    }
    
    // Function to go to next slide
    function nextSlide() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) {
            nextIndex = 0; // Loop back to first slide
        }
        showSlide(nextIndex);
    }
    
    // Function to start auto rotation
    function startAutoRotation() {
        // Clear any existing interval
        if (autoInterval) {
            clearInterval(autoInterval);
        }
        
        // Start new interval - rotate every 1 second
        autoInterval = setInterval(nextSlide, delay);
    }
    
    // Function to stop auto rotation
    function stopAutoRotation() {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
    
    // Initialize the carousel
    function init() {
        // Show first slide
        showSlide(0);
        
        // Add click events to dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                restartAutoRotation();
            });
        });
        
        // Pause on hover
        const carousel = document.querySelector('.simple-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoRotation);
            carousel.addEventListener('mouseleave', startAutoRotation);
        }
        
        // Start auto rotation 1 second after page load
        setTimeout(startAutoRotation, 1000);
    }
    
    // Function to restart auto rotation
    function restartAutoRotation() {
        stopAutoRotation();
        startAutoRotation();
    }
    
    // Initialize the carousel
    init();
}

// ===== UTILITY FUNCTIONS =====
function updateCopyrightYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}