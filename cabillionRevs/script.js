document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize variables
    let currentIndex = 0;
    const track = document.querySelector('.gallery-track');
    const slides = document.querySelectorAll('.gallery-slide');
    const dotsContainer = document.getElementById('galleryDots');
    const totalSlides = slides.length;
    
    // Automatically generate dots based on number of slides
    function generateDots() {
        dotsContainer.innerHTML = ''; // Clear existing dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.className = 'dot';
            if (i === 0) dot.classList.add('active');
            dot.onclick = function() { currentSlide(i); };
            dotsContainer.appendChild(dot);
        }
    }
    
    // Call generateDots when page loads
    generateDots();
    
    // Get all dots after they're generated
    const dots = document.querySelectorAll('.dot');
    
    // Function to move slides (left/right arrows)
    window.moveSlide = function(direction) {
        currentIndex += direction;
        
        // Loop back to end if going before first slide
        if (currentIndex < 0) {
            currentIndex = totalSlides - 1;
        } 
        // Loop back to start if going after last slide
        else if (currentIndex >= totalSlides) {
            currentIndex = 0;
        }
        
        updateSlider();
    }
    
    // Function to go to specific slide (dot navigation)
    window.currentSlide = function(index) {
        currentIndex = index;
        updateSlider();
    }
    
    // Update slider position and active dot
    function updateSlider() {
        // Move the track to show current slide
        const offset = -currentIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
        
        // Update active dot indicator
        const allDots = document.querySelectorAll('.dot');
        allDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Auto-play functionality (changes slide every 5 seconds)
    let autoPlayInterval = setInterval(() => {
        moveSlide(1);
    }, 5000);
    
    // Pause auto-play when mouse hovers over gallery
    const gallerySlider = document.querySelector('.gallery-slider');
    if (gallerySlider) {
        gallerySlider.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        // Resume auto-play when mouse leaves gallery
        gallerySlider.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                moveSlide(1);
            }, 5000);
        });
    }
    
    // Keyboard navigation (Arrow keys)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            moveSlide(-1);
        }
        if (e.key === 'ArrowRight') {
            moveSlide(1);
        }
    });
    
    // Touch/Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (gallerySlider) {
        gallerySlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        gallerySlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left - next slide
            moveSlide(1);
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right - previous slide
            moveSlide(-1);
        }
    }
    
    console.log(`Gallery initialized with ${totalSlides} slides`);
});