// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    let mouseX = 0;
    let mouseY = 0;
    let posX = 0;
    let posY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const updateCursor = () => {
        if (!cursor || !cursorFollower) return;

        const distX = mouseX - posX;
        const distY = mouseY - posY;

        posX += distX * 0.1;
        posY += distY * 0.1;

        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;

        cursorFollower.style.left = `${posX}px`;
        cursorFollower.style.top = `${posY}px`;

        requestAnimationFrame(updateCursor);
    };

    updateCursor();

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .hamburger, .cta-button, .hobby-card, .skill-item');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorFollower) {
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorFollower.style.backgroundColor = 'rgba(37, 99, 235, 0.2)';
            }
        });

        el.addEventListener('mouseleave', () => {
            if (cursorFollower) {
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorFollower.style.backgroundColor = 'transparent';
            }
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks && navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            (!hamburger || !hamburger.contains(e.target))) {
            navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        }
    });

    // DOM Elements
    const sections = document.querySelectorAll('section');
    const socialLinks = document.querySelectorAll('.social-link');
    const navItems = document.querySelectorAll('.nav-links a');

    // Set current year in footer
    const year = new Date().getFullYear();
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = year;
    }

    // Close mobile menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks) navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80, // Adjust for fixed header
                        behavior: 'smooth'
                    });

                    // Update URL without page jump
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    } else {
                        location.hash = href;
                    }
                }
            });
        }
    });

    // Set initial styles for animation
    const animatedElements = document.querySelectorAll(
        '.hobby-card, .about-content > div, .contact-content, .education, .passion'
    );

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Animation function
    const animateOnScroll = () => {
        const elements = document.querySelectorAll(
            '.hobby-card, .about-content > div, .contact-content, .education, .passion'
        );

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial animation check
    animateOnScroll();

    // Add pulse animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        const removePulse = () => {
            ctaButton.classList.remove('pulse');
            ctaButton.removeEventListener('click', removePulse);
        };

        const addPulse = () => {
            ctaButton.classList.add('pulse');
            ctaButton.addEventListener('click', removePulse, { once: true });
        };

        // Add pulse after delay
        const pulseTimer = setTimeout(addPulse, 2000);

        // Clean up timer if component unmounts
        return () => clearTimeout(pulseTimer);
    }

    // Add hover and focus effects to navigation links
    const addLinkEffects = (links, yOffset = '-3px') => {
        links.forEach(link => {
            // Mouse effects
            link.addEventListener('mouseover', () => {
                link.style.transform = `translateY(${yOffset})`;
                if (link.classList.contains('nav-link')) {
                    link.style.color = 'var(--primary-color)';
                }
            });

            link.addEventListener('mouseout', () => {
                if (!link.classList.contains('active')) {
                    link.style.transform = 'translateY(0)';
                    if (link.classList.contains('nav-link')) {
                        link.style.color = '';
                    }
                }
            });

            // Keyboard navigation
            link.addEventListener('focus', () => {
                link.style.outline = '2px solid var(--primary-color)';
                link.style.outlineOffset = '2px';
            });

            link.addEventListener('blur', () => {
                link.style.outline = 'none';
            });
        });
    };

    // Apply effects to navigation and social links
    addLinkEffects(navItems, '-3px');
    addLinkEffects(socialLinks, '-5px');

    // Scroll handling with throttling
    let isScrolling;
    const handleScroll = () => {
        window.clearTimeout(isScrolling);
        isScrolling = setTimeout(() => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });

            // Update active nav items
            navItems.forEach(item => {
                const href = item.getAttribute('href');
                if (href && href !== '#') {
                    item.classList.toggle('active', href === `#${current}`);
                }
            });

            // Trigger animations
            animateOnScroll();
        }, 66); // ~60fps
    };

    // Initial scroll check
    handleScroll();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle browser resize with debounce
    let resizeTimer;
    const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            handleScroll();
        }, 250);
    };

    window.addEventListener('resize', handleResize);

});
