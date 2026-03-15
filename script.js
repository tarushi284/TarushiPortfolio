document.addEventListener('DOMContentLoaded', () => {

    /* --- Modern Scroll Reveal Animation --- */
    // Remove default block reveal from sections, we will animate individual cards instead
    document.querySelectorAll('section.reveal').forEach(sec => {
        sec.classList.remove('reveal');
    });

    // Target specific elements to elegantly reveal
    const elementsToReveal = document.querySelectorAll(
        '.hover-card, .mb-12 > div > *, .mb-10 > *, .text-center > *, .max-w-4xl > div'
    );
    
    elementsToReveal.forEach((el) => {
        el.classList.add('reveal');
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observerHandle) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Once active, we remove the element from observer to save performance
                observerHandle.unobserve(entry.target);

                // Crucial: Clear the transition delay after animation finishes 
                // so that hover effects (like card scaling) remain instant, not delayed.
                setTimeout(() => {
                    entry.target.style.transitionDelay = '0s';
                }, 1200);
            }
        });
    }, observerOptions);

    // Add staggered delay to elements grouped together
    document.querySelectorAll('.grid, .space-y-4, .space-y-6, .mb-12, .mb-10, .text-center').forEach(container => {
        let delay = 0;
        Array.from(container.children).forEach(child => {
            if(child.classList.contains('reveal')) {
                child.style.transitionDelay = `${delay}s`;
                delay += 0.15; // 150ms stagger per child
            } else if (child.hasChildNodes()) {
                // Check one level deep for title groupings where standard children may wrap the text
                Array.from(child.children).forEach(grandchild => {
                    if (grandchild.classList.contains('reveal')) {
                        grandchild.style.transitionDelay = `${delay}s`;
                        delay += 0.15;
                    }
                });
            }
        });
    });

    // Begin observation
    document.querySelectorAll('.reveal').forEach((el) => {
        observer.observe(el);
    });

    /* --- Mobile Navigation Toggle --- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    /* --- Smooth Scrolling for Navbar Links --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // close mobile menu if open
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    /* --- Contact Form Handling --- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Just simulate form submission for demo
            const submitBtn = document.getElementById('form-submit-btn');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerText = 'Message Sent!';
                submitBtn.classList.add('bg-green-500');
                submitBtn.classList.remove('bg-primary-600', 'hover:bg-primary-700');
                contactForm.reset();

                // Show toast notification popup
                const toast = document.getElementById('toast-notification');
                if (toast) {
                    toast.classList.remove('translate-y-32', 'opacity-0');
                    toast.classList.add('translate-y-0', 'opacity-100');
                    
                    // Hide toast after 4 seconds
                    setTimeout(() => {
                        toast.classList.remove('translate-y-0', 'opacity-100');
                        toast.classList.add('translate-y-32', 'opacity-0');
                    }, 4000);
                }

                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.classList.remove('bg-green-500');
                    submitBtn.classList.add('bg-primary-600', 'hover:bg-primary-700');
                    submitBtn.disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    /* --- Dark Mode Toggle --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');

    // Check local storage or system preference
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        if (themeToggleIcon) themeToggleIcon.classList.replace('bx-moon', 'bx-sun');
    } else {
        document.documentElement.classList.remove('dark');
        if (themeToggleIcon) themeToggleIcon.classList.replace('bx-sun', 'bx-moon');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            // Toggle icon
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
                themeToggleIcon.classList.replace('bx-sun', 'bx-moon');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
                themeToggleIcon.classList.replace('bx-moon', 'bx-sun');
            }
        });
    }

    /* --- Custom Pointer JS --- */
    const pointerDot = document.createElement('div');
    pointerDot.id = 'pointer-dot';
    document.body.appendChild(pointerDot);

    const pointerRing = document.createElement('div');
    pointerRing.id = 'pointer-ring';
    document.body.appendChild(pointerRing);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        pointerDot.style.left = `${mouseX}px`;
        pointerDot.style.top = `${mouseY}px`;
    });

    function animatePointer() {
        ringX += (mouseX - ringX) * 0.15; // easing
        ringY += (mouseY - ringY) * 0.15;
        pointerRing.style.left = `${ringX}px`;
        pointerRing.style.top = `${ringY}px`;
        requestAnimationFrame(animatePointer);
    }
    animatePointer();

    // Hover effect for interactive elements
    const interactables = document.querySelectorAll('a, button, input, textarea, select, .bx, .cursor-pointer');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => pointerRing.classList.add('hover'));
        el.addEventListener('mouseleave', () => pointerRing.classList.remove('hover'));
    });
});
