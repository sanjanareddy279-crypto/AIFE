document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // -------------------------------------------------------------
    // TYPEWRITER EFFECT
    // -------------------------------------------------------------
    const typewriterEl = document.getElementById('typewriter');
    if (typewriterEl) {
        const toRotate = JSON.parse(typewriterEl.getAttribute('data-rotate'));
        const period = parseInt(typewriterEl.getAttribute('data-period'), 10) || 2000;
        let loopNum = 0;
        let isDeleting = false;
        let txt = '';
        
        function tick() {
            const i = loopNum % toRotate.length;
            const fullTxt = toRotate[i];
            
            if (isDeleting) {
                txt = fullTxt.substring(0, txt.length - 1);
            } else {
                txt = fullTxt.substring(0, txt.length + 1);
            }
            
            typewriterEl.innerHTML = `<span class="wrap">${txt}</span>`;
            
            let delta = 200 - Math.random() * 100;
            if (isDeleting) { delta /= 2; }
            
            if (!isDeleting && txt === fullTxt) {
                delta = period;
                isDeleting = true;
            } else if (isDeleting && txt === '') {
                isDeleting = false;
                loopNum++;
                delta = 500;
            }
            
            setTimeout(tick, delta);
        }
        
        setTimeout(tick, 500);
    }

    // -------------------------------------------------------------
    // MOBILE MENU TOGGLE
    // -------------------------------------------------------------
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerMenu && navMenu) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // -------------------------------------------------------------
    // NAVBAR SCROLL & ACTIVE LINK HANDLER
    // -------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        // Navbar glass effect padding decrease on scroll
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(8, 11, 17, 0.9)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.padding = '0';
            navbar.style.backgroundColor = 'rgba(8, 11, 17, 0.7)';
            navbar.style.boxShadow = 'none';
        }

        // Active Link tracking
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active');
                } else {
                    correspondingLink.classList.remove('active');
                }
            }
        });
    });

    // -------------------------------------------------------------
    // SCROLL REVEAL (Intersection Observer)
    // -------------------------------------------------------------
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window && scrollRevealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once animated, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        scrollRevealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        scrollRevealElements.forEach(el => el.classList.add('active'));
    }

    // -------------------------------------------------------------
    // SKILLS GRID FILTER
    // -------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Trigger tiny reflow & fade in transition
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // -------------------------------------------------------------
    // CONTACT FORM HANDLER & TOAST NOTIFICATION
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Submit Button loading animation state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const submitBtnText = submitBtn.querySelector('span');
            const originalText = submitBtnText.textContent;
            
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending...';

            // Simulate server network request delay
            setTimeout(() => {
                // Reset Button
                submitBtn.disabled = false;
                submitBtnText.textContent = originalText;

                // Show Success Toast Notification
                toast.classList.add('show');
                
                // Clear Form Fields
                contactForm.reset();

                // Hide Toast Notification after 4 seconds
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
                
                // Logging context for debugging/verification
                console.log('Mock Form Submitted Successfully:', { name, email, subject, message });
            }, 1200);
        });
    }
});
