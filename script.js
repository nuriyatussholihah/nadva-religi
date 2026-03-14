document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navBtnIcon = mobileBtn.querySelector('i');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            navBtnIcon.classList.remove('fa-bars');
            navBtnIcon.classList.add('fa-times');
        } else {
            navBtnIcon.classList.remove('fa-times');
            navBtnIcon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navBtnIcon.classList.remove('fa-times');
            navBtnIcon.classList.add('fa-bars');
        });
    });

    // Theme Toggle Logic Removed (Forced Dark Mode)

    // Scroll effect for navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Hero Slider Logic
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 0) {
        let currentSlide = 0;
        
        // Function to change slide
        const nextSlide = () => {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        };

        // Change slide every 5 seconds (5000ms)
        setInterval(nextSlide, 5000);
    }

    // ts-particles Sparkles Effect Initialization
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            fullScreen: { enable: false },
            fpsLimit: 120,
            particles: {
                number: {
                    value: 100, // Density of sparkles
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#ffffff" // Sparkle color
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: { min: 0.1, max: 1 },
                    animation: {
                        enable: true,
                        speed: 3, // Blinking speed
                        sync: false
                    }
                },
                size: {
                    value: { min: 0.5, max: 2.5 },
                    animation: {
                        enable: true,
                        speed: 5,
                        sync: false
                    }
                },
                move: {
                    enable: true,
                    speed: 0.3, // Slow movement
                    direction: "none",
                    random: true,
                    straight: false,
                    outModes: {
                        default: "out"
                    }
                }
            },
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: "bubble" // Slightly enlarge on hover
                    }
                },
                modes: {
                    bubble: {
                        distance: 250,
                        duration: 2,
                        size: 4,
                        opacity: 1
                    }
                }
            },
            detectRetina: true
        });
    }

    // Glowing Effect Logic for Service Cards
    const glowingWrappers = document.querySelectorAll('.glowing-wrapper');
    
    glowingWrappers.forEach(wrapper => {
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            
            // Calculate mouse position relative to the element
            const x = ((e.clientX - rect.left) / wrapper.offsetWidth) * 100;
            const y = ((e.clientY - rect.top) / wrapper.offsetHeight) * 100;
            
            // Set CSS variables for the radial gradient mask
            wrapper.style.setProperty('--mouse-x', `${x}%`);
            wrapper.style.setProperty('--mouse-y', `${y}%`);
        });

        wrapper.addEventListener('mouseenter', () => {
            wrapper.style.setProperty('--active', '1');
        });

        wrapper.addEventListener('mouseleave', () => {
            wrapper.style.setProperty('--active', '0');
        });
    });

    // Scroll Reveal Animation (Vapour Effect)
    const revealWrappers = document.querySelectorAll('.reveal-wrapper');
    
    if (revealWrappers.length > 0) {
        const revealOptions = {
            threshold: 0.15, // Trigger when 15% of the element is visible
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add visible class to trigger the CSS child animations
                    entry.target.classList.add('visible');
                } else {
                    // Remove visible class when out of view so it animates again next time
                    entry.target.classList.remove('visible');
                }
            });
        }, revealOptions);

        revealWrappers.forEach(wrapper => {
            revealOnScroll.observe(wrapper);
        });
    }

    // Scrollspy (Active Nav Link Highlighting)
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    const scrollSpyOptions = {
        threshold: 0.15, // Lowered threshold for very tall sections on mobile
        rootMargin: "-40% 0px -40% 0px" // Only trigger when a section passes through the middle 20% of the screen
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove active class from all links
                navItems.forEach(link => {
                    link.classList.remove('active');
                    // If the link's href matches the section id, add the active class
                    if (link.getAttribute('href').includes(id)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });

    // Gallery Auto-Scroll & Manual Drag Logic
    const gallerySlider = document.querySelector('.gallery-slider');
    if (gallerySlider) {
        let isDown = false;
        let startX;
        let scrollLeft;
        let isHovered = false;

        // Manual Drag Scrolling
        gallerySlider.addEventListener('mousedown', (e) => {
            isDown = true;
            gallerySlider.style.cursor = 'grabbing';
            startX = e.pageX - gallerySlider.offsetLeft;
            scrollLeft = gallerySlider.scrollLeft;
        });

        gallerySlider.addEventListener('mouseleave', () => {
            isDown = false;
            gallerySlider.style.cursor = 'grab';
            isHovered = false; // Resume auto-scroll if mouse leaves completely
        });

        gallerySlider.addEventListener('mouseup', () => {
            isDown = false;
            gallerySlider.style.cursor = 'grab';
        });

        gallerySlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - gallerySlider.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            gallerySlider.scrollLeft = scrollLeft - walk;
        });

        // Pause Auto-Scroll on Hover or Touch
        gallerySlider.addEventListener('mouseenter', () => isHovered = true);
        gallerySlider.addEventListener('touchstart', () => isHovered = true, {passive: true});
        gallerySlider.addEventListener('touchend', () => {
            // Resume auto scroll 2 seconds after touch ends
            setTimeout(() => { if (!isDown) isHovered = false; }, 2000);
        }, {passive: true});

        // Infinite Auto-Scroll Loop
        const autoScroll = () => {
            if (!isHovered && !isDown) {
                gallerySlider.scrollLeft += 1; // Scroll speed

                // Seamlessly Reset Scroll when hitting the halfway point (since items are duplicated)
                // We use scrollWidth / 2 roughly. Using a slight buffer ensures smoothness.
                if (gallerySlider.scrollLeft >= (gallerySlider.scrollWidth / 2) - 10) {
                    gallerySlider.scrollLeft = 0;
                }
            }
            requestAnimationFrame(autoScroll);
        };
        
        // Start the loop
        requestAnimationFrame(autoScroll);
    }
});
