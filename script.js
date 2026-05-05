document.addEventListener('DOMContentLoaded', () => {
    // Portfolio Carousel Logic
    const track = document.getElementById('portfolio-track');
    if (!track) return;

    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const nextBtn = document.getElementById('portNextBtn');
    const prevBtn = document.getElementById('portPrevBtn');
    
    if (slides.length === 0) return;

    // We will do a simple translation approach
    // We clone first and last elements for smooth infinite effect
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);
    
    // Add classes so we know they are clones if needed
    firstClone.classList.add('clone');
    lastClone.classList.add('clone');
    
    track.appendChild(firstClone);
    track.insertBefore(lastClone, slides[0]);
    
    const allSlides = Array.from(track.querySelectorAll('.carousel-slide'));
    
    // Start at index 1 because 0 is the lastClone
    let currentSlideIndex = 1;
    let isTransitioning = false;
    
    function updateCarousel(animate = true) {
        if (animate) {
            track.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
            isTransitioning = true;
        } else {
            track.style.transition = 'none';
        }
        
        const slide = allSlides[currentSlideIndex];
        if (!slide) return;
        
        // Calculate offset to center the active slide
        const slideRect = slide.getBoundingClientRect();
        const slideWidth = slideRect.width;
        
        const containerWidth = track.parentElement.getBoundingClientRect().width;
        
        // The distance from the start of the track to the left edge of the current slide
        let offsetLeft = 0;
        for(let i=0; i<currentSlideIndex; i++) {
            offsetLeft += allSlides[i].getBoundingClientRect().width;
        }
        
        const centerOffset = (containerWidth - slideWidth) / 2;
        const finalTransform = -(offsetLeft) + centerOffset;
        
        track.style.transform = `translateX(${finalTransform}px)`;
        
        // Update active class
        allSlides.forEach((s, i) => {
            s.classList.remove('active');
            if (i === currentSlideIndex) {
                s.classList.add('active');
            }
        });
    }

    // Initialize after a tiny delay to ensure CSS is applied
    setTimeout(() => {
        updateCarousel(false);
    }, 100);
    
    window.addEventListener('resize', () => updateCarousel(false));
    
    track.addEventListener('transitionend', () => {
        isTransitioning = false;
        if (allSlides[currentSlideIndex].classList.contains('clone')) {
            track.style.transition = 'none';
            if (currentSlideIndex === 0) {
                currentSlideIndex = allSlides.length - 2;
            } else {
                currentSlideIndex = 1;
            }
            // Recalculate without animation
            setTimeout(() => updateCarousel(false), 10);
        }
    });
    
    function moveToNext() {
        if (isTransitioning) return;
        if (currentSlideIndex >= allSlides.length - 1) return;
        currentSlideIndex++;
        updateCarousel();
    }
    
    function moveToPrev() {
        if (isTransitioning) return;
        if (currentSlideIndex <= 0) return;
        currentSlideIndex--;
        updateCarousel();
    }
    
    nextBtn.addEventListener('click', () => {
        moveToNext();
        resetAutoPlay();
    });
    
    prevBtn.addEventListener('click', () => {
        moveToPrev();
        resetAutoPlay();
    });
    
    // Auto play
    let autoPlayInterval = setInterval(moveToNext, 5000);
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(moveToNext, 5000);
    }
    
    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    track.addEventListener('mouseleave', resetAutoPlay);
});
