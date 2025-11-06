document.addEventListener('DOMContentLoaded', function() {

    // Initialize Animate on Scroll
    AOS.init({
        duration: 1000, // values from 0 to 3000, with step 50ms
        once: true,     // whether animation should happen only once - while scrolling down
    });

    // --- Sticky Header on Scroll ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu (Hamburger) ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // --- Hero Slider ---
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroNav = document.querySelector('.hero-nav');
    let currentHeroSlide = 0;
    let heroSliderInterval;

    // Define background images for each slide
    const heroBackgrounds = [
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070",
        "https://images.unsplash.com/photo-1556760544-74068565f05c?q=80&w=2070",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2070"
    ];

    heroSlides.forEach((slide, index) => {
        slide.style.backgroundImage = `url('${heroBackgrounds[index]}')`;
        // Create nav dots
        const dot = document.createElement('div');
        dot.classList.add('hero-nav-dot');
        dot.addEventListener('click', () => {
            setHeroSlide(index);
            resetHeroInterval();
        });
        heroNav.appendChild(dot);
    });

    const heroNavDots = document.querySelectorAll('.hero-nav-dot');

    function setHeroSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroNavDots.forEach(dot => dot.classList.remove('active'));

        heroSlides[index].classList.add('active');
        heroNavDots[index].classList.add('active');
        currentHeroSlide = index;
    }

    function nextHeroSlide() {
        const nextIndex = (currentHeroSlide + 1) % heroSlides.length;
        setHeroSlide(nextIndex);
    }

    function resetHeroInterval() {
        clearInterval(heroSliderInterval);
        heroSliderInterval = setInterval(nextHeroSlide, 8000);
    }

    // Initialize first slide and interval
    setHeroSlide(0);
    heroSliderInterval = setInterval(nextHeroSlide, 8000); // Change slide every 8 seconds


    // --- Testimonial Slider ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentSlide = 0;

    function showSlide(index) {
        // Remove active and exit classes from all slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'exit');
            // Set up for the next transition
            if (i === currentSlide && i !== index) {
                slide.classList.add('exit');
            }
        });

        // Add active class to the new current slide
        slides[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }

    function prevSlide() {
        let newIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(newIndex);
    }

    // Event Listeners for slider buttons
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-play the slider
    setInterval(nextSlide, 7000); // Change slide every 7 seconds

    // Initialize the slider
    showSlide(0);

});
