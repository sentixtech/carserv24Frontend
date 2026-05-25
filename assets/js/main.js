/**
 * CarServ24 — Main JavaScript
 * Navbar scroll, animated counters, FAQ accordion, testimonial slider,
 * mobile menu, AOS-like scroll animations
 * Powered by Rynoex Softech PVT LTD
 */

(function () {
    'use strict';

    /* ── Navbar Scroll Effect ── */
    const navbar = document.getElementById('mainNavbar');
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    /* ── Hamburger / Mobile Menu ── */
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileNav.classList.toggle('open');
            document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
        });

        // Close on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ── Animated Number Counters ── */
    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        el.classList.add('counting');

        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = prefix + Math.floor(current).toLocaleString('en-IN') + suffix;
            if (current >= target) {
                el.textContent = prefix + target.toLocaleString('en-IN') + suffix;
                clearInterval(timer);
                el.classList.remove('counting');
            }
        }, 16);
    }

    /* ── IntersectionObserver for counters and fade-in ── */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.2
    };

    /* Counter observer */
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                animateCounter(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-target]').forEach(el => {
        counterObserver.observe(el);
    });

    /* Fade-in observer */
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right').forEach(el => {
        fadeObserver.observe(el);
    });

    /* ── FAQ Accordion ── */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

            // Open clicked if it was closed
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    /* ── Testimonial Slider ── */
    const sliderWrapper = document.querySelector('.slider-wrapper');
    if (sliderWrapper) {
        const track = sliderWrapper.querySelector('.testimonial-track');
        const slides = sliderWrapper.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.slider-dot');
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');
        let current = 0;
        let autoSlide;

        function goTo(index) {
            current = (index + slides.length) % slides.length;
            track.style.transform = `translateX(-${current * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function startAuto() {
            autoSlide = setInterval(() => goTo(current + 1), 5000);
        }

        function resetAuto() {
            clearInterval(autoSlide);
            startAuto();
        }

        if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
        dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));

        // Touch/swipe support
        let touchStartX = 0;
        sliderWrapper.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
        sliderWrapper.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
        }, { passive: true });

        goTo(0);
        startAuto();
    }

    /* ── Workshop Filter ── */
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', () => {
            const city   = document.getElementById('filterCity')?.value;
            const rating = document.getElementById('filterRating')?.value;
            const type   = document.getElementById('filterType')?.value;

            document.querySelectorAll('.workshop-card').forEach(card => {
                const cardCity   = card.dataset.city   || '';
                const cardRating = parseFloat(card.dataset.rating) || 5;
                const cardType   = card.dataset.type   || '';

                const cityMatch   = !city   || cardCity   === city;
                const ratingMatch = !rating || cardRating >= parseFloat(rating);
                const typeMatch   = !type   || cardType   === type;

                card.closest('.workshop-card-wrap').style.display =
                    (cityMatch && ratingMatch && typeMatch) ? '' : 'none';
            });
        });
    }

    /* ── Contact Form ── */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('[type="submit"]');
            const original = btn.innerHTML;
            btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!';
            btn.disabled = true;
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            setTimeout(() => {
                btn.innerHTML = original;
                btn.disabled = false;
                btn.style.background = '';
                contactForm.reset();
            }, 4000);
        });
    }

    /* ── Newsletter Form ── */
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('[type="submit"]');
            const original = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                btn.disabled = false;
                this.reset();
            }, 3500);
        });
    });

    /* ── Smooth active nav link ── */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* ── CSS scroll animation helpers ── */
    const style = document.createElement('style');
    style.textContent = `
        .fade-up   { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-in   { opacity: 0; transition: opacity 0.7s ease; }
        .fade-left { opacity: 0; transform: translateX(-30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-right{ opacity: 0; transform: translateX(30px);  transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.visible, .fade-in.visible, .fade-left.visible, .fade-right.visible {
            opacity: 1; transform: none;
        }
        [data-delay="100"]{ transition-delay: 0.1s; }
        [data-delay="200"]{ transition-delay: 0.2s; }
        [data-delay="300"]{ transition-delay: 0.3s; }
        [data-delay="400"]{ transition-delay: 0.4s; }
        [data-delay="500"]{ transition-delay: 0.5s; }
        [data-delay="600"]{ transition-delay: 0.6s; }
    `;
    document.head.appendChild(style);

})();
