/**
 * PLUX Clínica Dental
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons
    lucide.createIcons();

    // 2. Custom Cursor
    initCustomCursor();

    // 3. Navbar & Mobile Menu
    initNavbar();

    // 4. Scroll Reveal (Intersection Observer)
    initScrollReveal();

    // Testimonial slider removed since Upgrade 5 Uses CSS Grid

    // 6. FAQ Accordion
    initAccordion();

    // 7. Gallery Lightbox
    initLightbox();

    // 8. Contact Form
    initContactForm();

    // 9. Scroll to Top
    initScrollTop();

    // 10. Hero Animation
    initHeroAnimation();

    // 11. Global CountUp
    initCountUp();

    // 12. 3D Tilt Effect
    initTiltEffect();

    // 13. Process Tabs
    initProcessTabs();

    // 14. Ripple Effect
    initRippleEffect();
});

/* ----------------------------------------------------
   14. RIPPLE EFFECT (UPGRADE 8)
   ---------------------------------------------------- */
function initRippleEffect() {
    const buttons = document.querySelectorAll('.ripple-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple');

            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove()
            }, 600);
        });
    });
}

/* ----------------------------------------------------
   13. PROCESS TABS INTERACTIVITY
   ---------------------------------------------------- */
function initProcessTabs() {
    const tabs = document.querySelectorAll('.process-tab');
    const panels = document.querySelectorAll('.process-panel');

    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            // Add active
            tab.classList.add('active');
            const targetId = `process-tab-${tab.dataset.tab}`;
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });
}

/* ----------------------------------------------------
   12. 3D TILT EFFECT (TREATMENT CARDS)
   ---------------------------------------------------- */
function initTiltEffect() {
    document.querySelectorAll('.treatment-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            card.style.transition = 'transform 500ms ease, box-shadow 400ms ease';
        });
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none'; // Elimina retardo en el tracking del mouse
        });
    });
}

/* ----------------------------------------------------
   10. HERO WORD ANIMATION
   ---------------------------------------------------- */
function initHeroAnimation() {
    const lines = document.querySelectorAll('#hero-h1 div');
    if (!lines.length) return;

    let delayCounter = 400; // start delay

    lines.forEach(line => {
        const text = line.innerText;
        line.innerHTML = '';
        const words = text.split(' ');

        words.forEach(word => {
            const span = document.createElement('span');
            span.innerText = word + ' ';
            span.classList.add('word-anim');
            span.style.animationDelay = `${delayCounter}ms`;
            line.appendChild(span);
            // Increment 200ms por palabra según requerimiento
            delayCounter += 200;
        });
    });
}

/* ----------------------------------------------------
   11. GLOBAL COUNT-UP
   ---------------------------------------------------- */
function initCountUp() {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                if (target.classList.contains('counted')) return; // Animado solo 1 vez

                const endVal = parseInt(target.getAttribute('data-target') || 0);
                const duration = 2000; // 2000ms según requirimiento
                let startTime = null;

                target.classList.add('counted');

                const step = (currentTime) => {
                    if (!startTime) startTime = currentTime;
                    const progress = Math.min((currentTime - startTime) / duration, 1);

                    // easeOutQuart
                    const ease = 1 - Math.pow(1 - progress, 4);
                    target.innerText = Math.floor(ease * endVal);

                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    } else {
                        target.innerText = endVal;
                    }
                };

                window.requestAnimationFrame(step);
            }
        });
    }, { threshold: 0.3 }); // Activar un poco antes para mejor efecto

    counters.forEach(counter => observer.observe(counter));
}

/* ----------------------------------------------------
   2. CUSTOM CURSOR
   ---------------------------------------------------- */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    // Only active on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
        cursor.style.display = 'none';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Hover effects on cursor
    const hoverables = document.querySelectorAll('a, button, .masonry-item, select, input, textarea');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Magnetic Buttons (UPGRADE 8)
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
            // Clean up inline transform to allow CSS hover effects to take over if needed
            setTimeout(() => {
                if (!btn.matches(':hover')) {
                    btn.style.transform = '';
                }
            }, 100);
        });
    });
}

/* ----------------------------------------------------
   3. NAVBAR & MOBILE MENU
   ---------------------------------------------------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');
    const body = document.body;
    const scrollProgress = document.getElementById('scroll-progress'); // UPGRADE 8

    // Scroll Effect & Progress Bar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // UPGRADE 8: Update Progress Bar
        if (scrollProgress) {
            const scrollPx = document.documentElement.scrollTop;
            const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
            scrollProgress.style.width = scrolled;
        }
    });

    // Mobile Menu Toggle
    function toggleMenu() {
        menuBtn.classList.toggle('active');
        drawer.classList.toggle('active');
        body.style.overflow = drawer.classList.contains('active') ? 'hidden' : '';
    }

    menuBtn.addEventListener('click', toggleMenu);

    drawerLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
}

/* ----------------------------------------------------
   4. SCROLL REVEAL (Intersection Observer)
   ---------------------------------------------------- */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Reveal only once
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}


/* ----------------------------------------------------
   6. FAQ ACCORDION
   ---------------------------------------------------- */
function initAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items (optional)
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
}

/* ----------------------------------------------------
   7. GALLERY LIGHTBOX
   ---------------------------------------------------- */
function initLightbox() {
    const images = Array.from(document.querySelectorAll('.masonry-item img'));
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || images.length === 0) return;

    const lbImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lb-prev');
    const nextBtn = document.querySelector('.lb-next');

    let currentImgIndex = 0;
    const imagesSrc = images.map(img => img.src);

    function openLightbox(index) {
        currentImgIndex = index;
        if (lbImg) lbImg.src = imagesSrc[currentImgIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { if (lbImg) lbImg.src = ''; }, 300);
    }

    function lbNext() {
        currentImgIndex = (currentImgIndex + 1) % imagesSrc.length;
        if (lbImg) lbImg.src = imagesSrc[currentImgIndex];
    }

    function lbPrev() {
        currentImgIndex = (currentImgIndex - 1 + imagesSrc.length) % imagesSrc.length;
        if (lbImg) lbImg.src = imagesSrc[currentImgIndex];
    }

    images.forEach((img, index) => {
        img.closest('.masonry-item').addEventListener('click', () => openLightbox(index));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', lbNext);
    if (prevBtn) prevBtn.addEventListener('click', lbPrev);

    // Click outside to close
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') lbNext();
        if (e.key === 'ArrowLeft') lbPrev();
    });
}

/* ----------------------------------------------------
   8. CONTACT FORM
   ---------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, select, textarea');
    const successMsg = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');

    // Remove invalid class on input
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.parentElement.classList.remove('invalid');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                input.parentElement.classList.remove('invalid');
            }
        });

        if (isValid) {
            // Simulate sending API
            submitBtn.querySelector('span').textContent = 'Enviando...';
            submitBtn.style.opacity = '0.7';
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                successMsg.classList.add('active');
                form.reset();
                submitBtn.querySelector('span').textContent = 'Enviar mensaje';
                submitBtn.style.opacity = '1';
                setTimeout(() => {
                    successMsg.classList.remove('active');
                    submitBtn.style.pointerEvents = 'auto';
                }, 5000);
            }, 1000);
        }
    });
}

/* ----------------------------------------------------
   9. SCROLL TO TOP
   ---------------------------------------------------- */
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
