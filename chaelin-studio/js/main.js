/**
 * Chaelin Studio - Main Javascript
 * Handles GSAP Animations, Custom Cursor, and Page Transitions
 */

document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // initCursor();
    initPageTransition();
    initMagneticButtons();
    setTimeout(() => {
        initHeroAnimations();
        initScrollReveals();
        initCounters();
    }, 500); // Give transition time to fade
});

/**
 * Custom Cursor Logic
 */
function initCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');
    
    if(!cursorDot || !cursorGlow) return;

    // Follow mouse
    window.addEventListener('mousemove', (e) => {
        // Dot follows instantly for precision
        gsap.set(cursorDot, { x: e.clientX, y: e.clientY });
        // Glow trails much faster so it doesn't feel sluggish
        gsap.to(cursorGlow, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
    });

    // Hover effect on clickable elements
    const interactables = document.querySelectorAll('a, button, input, textarea, .magnetic-btn-wrap');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}

/**
 * Page Transition (Preloader)
 */
function initPageTransition() {
    const transitionEl = document.querySelector('.page-transition');
    const logoEl = document.querySelector('.transition-logo');
    
    if(!transitionEl) return;

    const tl = gsap.timeline();
    tl.to(logoEl, { opacity: 1, duration: 0.5 })
      .to(logoEl, { opacity: 0, duration: 0.5, delay: 0.3 })
      .to(transitionEl, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.2");
}

/**
 * Magnetic Buttons
 */
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn-wrap');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const h = rect.width / 2;
            const w = rect.height / 2;
            
            const x = e.clientX - rect.left - h;
            const y = e.clientY - rect.top - w;
            
            const inner = btn.querySelector('.btn-primary') || btn.querySelector('.btn-ghost') || btn.querySelector('a');
            
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power2.out" });
            if(inner) gsap.to(inner, { x: x * 0.1, y: y * 0.1, duration: 0.4, ease: "power2.out" });
        });
        
        btn.addEventListener('mouseleave', () => {
            const inner = btn.querySelector('.btn-primary') || btn.querySelector('.btn-ghost') || btn.querySelector('a');
            gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
            if(inner) gsap.to(inner, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
        });
    });
}

/**
 * Hero Animations
 */
function initHeroAnimations() {
    // Nav Dropdown
    gsap.to('nav', { y: 0, duration: 1, ease: "power3.out" });

    // Split text for hero headline
    const headline = document.querySelector('.hero-headline');
    if (headline && typeof SplitType !== 'undefined') {
        const split = new SplitType(headline, { types: 'lines, words, chars' });
        
        gsap.from(split.chars, {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.02,
            ease: "power4.out",
            delay: 0.8
        });
    } else {
        // Fallback if SplitType fails to load
        gsap.from('.hero-headline', { y: 50, opacity: 0, duration: 1, delay: 0.8 });
    }

    gsap.from('.hero-eyebrow, .hero-sub, .hero-actions', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 1.2
    });

    gsap.from('.hero-stats > div', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 1.6
    });

    // Hero Parallax background
    const heroBg = document.querySelector('.hero-bg');
    if(heroBg) {
        gsap.to(heroBg, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }
}

/**
 * Scroll Reveals
 */
function initScrollReveals() {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        // Find titles and elements to reveal within section
        const title = sec.querySelector('.section-title');
        const eyebrow = sec.querySelector('.section-eyebrow');
        const content = sec.querySelectorAll('.about-body, .service-card, .why-list li, .testimonial-card, .service-detail-row');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sec,
                start: "top 80%",
                toggleActions: "play none none none" // Only play once
            }
        });

        if(eyebrow) tl.from(eyebrow, { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" }, 0);
        if(title) tl.from(title, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.2);
        
        if(content.length > 0) {
            tl.from(content, { 
                y: 30, 
                opacity: 0, 
                duration: 0.8, 
                stagger: 0.1, 
                ease: "power2.out" 
            }, 0.4);
        }
    });
}

/**
 * Stats Counter Animation
 */
function initCounters() {
    const stats = document.querySelectorAll('.stat-num');
    stats.forEach(stat => {
        // Extract number
        const text = stat.innerText;
        const numMatch = text.match(/\d+/);
        if(!numMatch) return;
        
        const targetNum = parseInt(numMatch[0]);
        const suffix = text.replace(numMatch[0], '');
        
        const obj = { val: 0 };
        
        gsap.to(obj, {
            val: targetNum,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: stat,
                start: "top 85%"
            },
            onUpdate: function() {
                // If it's a 360, animate up to 360.
                stat.innerHTML = Math.ceil(obj.val) + '<span>' + suffix + '</span>';
            }
        });
    });
}
