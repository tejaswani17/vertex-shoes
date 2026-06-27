// JavaScript Interactions for VORTEX Sneaker Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Navigation Active State on Scroll (Intersection Observer)
    const sections = document.querySelectorAll('section[id]');
    const navObserverOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    // 3. Cart Logic
    let cartCount = 0;
    const cartBadge = document.querySelector('.cart-badge');
    const addCartBtns = document.querySelectorAll('.btn-add-cart');
    const cartToast = document.getElementById('cart-toast');
    const toastDesc = document.getElementById('toast-desc');
    const toastClose = document.getElementById('toast-close');
    let toastTimeout;

    function showToast(productName) {
        if (!cartToast) return;
        toastDesc.textContent = productName;
        cartToast.classList.add('show');

        // Clear existing timeout if active
        if (toastTimeout) clearTimeout(toastTimeout);

        // Auto-hide toast after 3.5 seconds
        toastTimeout = setTimeout(() => {
            cartToast.classList.remove('show');
        }, 3500);
    }

    if (addCartBtns) {
        addCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                cartCount++;
                if (cartBadge) {
                    cartBadge.textContent = cartCount;
                    // Trigger simple bounce animation
                    cartBadge.style.transform = 'scale(1.3)';
                    setTimeout(() => {
                        cartBadge.style.transform = 'scale(1)';
                    }, 200);
                }

                const productName = btn.getAttribute('data-name') || 'VORTEX Sneaker';
                showToast(productName);
            });
        });
    }

    if (toastClose && cartToast) {
        toastClose.addEventListener('click', () => {
            cartToast.classList.remove('show');
            if (toastTimeout) clearTimeout(toastTimeout);
        });
    }

    // 4. Interactive Customizer Colorway Swapper
    const colorDots = document.querySelectorAll('.color-dot');
    const customizerSection = document.getElementById('customizer');
    const colorwayName = document.getElementById('colorway-name');
    const colorwayDesc = document.getElementById('colorway-desc');
    const customBuyBtn = document.getElementById('custom-buy-btn');

    // Data specs for presets
    const colorwaySpecs = {
        'neon-pulse': {
            name: 'Neon Pulse',
            desc: 'High-visibility lime green paired with electric cyan details. Inspired by night runs through neon-lit streets.',
            price: '$200.00'
        },
        'solar-flare': {
            name: 'Solar Flare',
            desc: 'Aggressive crimson red fused with blazing solar orange. Designed for runners who burn through miles and records.',
            price: '$200.00'
        },
        'nebula-glow': {
            name: 'Nebula Glow',
            desc: 'Deep space purple and cosmic pink details. A vibrant, cosmic statement layout for the high-performing urban explorer.',
            price: '$200.00'
        },
        'stealth-mode': {
            name: 'Stealth Mode',
            desc: 'Monochromatic charcoal gray and matte carbon black. Clean, undercover, and ready for any terrain.',
            price: '$200.00'
        }
    };

    if (colorDots && customizerSection) {
        colorDots.forEach(dot => {
            dot.addEventListener('click', () => {
                // Remove active class from other dots
                colorDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');

                // Update layout theme properties
                const preset = dot.getAttribute('data-color');
                customizerSection.setAttribute('data-preset', preset);

                // Update info text
                if (colorwaySpecs[preset]) {
                    colorwayName.textContent = colorwaySpecs[preset].name;
                    colorwayDesc.textContent = colorwaySpecs[preset].desc;
                    
                    // Update purchase button text description
                    if (customBuyBtn) {
                        customBuyBtn.querySelector('span:first-child').textContent = `Order ${colorwaySpecs[preset].name}`;
                    }
                }
            });
        });
    }

    if (customBuyBtn) {
        customBuyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            if (cartBadge) {
                cartBadge.textContent = cartCount;
            }
            const activePreset = document.querySelector('.color-dot.active').getAttribute('data-color');
            const name = colorwaySpecs[activePreset] ? `Custom VORTEX (${colorwaySpecs[activePreset].name})` : 'Custom VORTEX Sneaker';
            showToast(name);
        });
    }

    // 5. Testimonials Slider
    const slides = document.querySelectorAll('.review-slide');
    const dots = document.querySelectorAll('.reviews-indicator .dot');
    const prevBtn = document.getElementById('review-prev');
    const nextBtn = document.getElementById('review-next');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        if (!slides.length) return;
        
        // Loop controls
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Toggle active slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === currentSlide) slide.classList.add('active');
        });

        // Toggle active dots
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === currentSlide) dot.classList.add('active');
        });
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    }

    if (slides.length) {
        // Dot controls
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'), 10);
                showSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });

        // Prev/Next controls
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
                stopAutoSlide();
                startAutoSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
                stopAutoSlide();
                startAutoSlide();
            });
        }

        // Start slide rotation
        startAutoSlide();

        // Pause rotation on hover
        const reviewsContainer = document.querySelector('.reviews-slider-container');
        if (reviewsContainer) {
            reviewsContainer.addEventListener('mouseenter', stopAutoSlide);
            reviewsContainer.addEventListener('mouseleave', startAutoSlide);
        }
    }

    // 6. Newsletter Subscription Handler
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const formFeedback = document.getElementById('form-feedback');

    if (newsletterForm && formFeedback) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterEmail.value.trim();

            if (!email) return;

            // Simple loading effect
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = 'Submitting your entry...';
            formFeedback.style.opacity = '0.7';

            setTimeout(() => {
                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = '⚡ Welcome to the club! Early access codes sent.';
                formFeedback.style.opacity = '1';
                newsletterEmail.value = '';

                // Fade away success text after 5 seconds
                setTimeout(() => {
                    formFeedback.style.opacity = '0';
                }, 5000);
            }, 1200);
        });
    }
});
