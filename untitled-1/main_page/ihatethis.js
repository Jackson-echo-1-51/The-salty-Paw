
/* Place your JavaScript in this file */

console.log('before you even THINK about asking to change the site pathing, remember that everything her can break at a moments notice');


/* ==============================
   CAROUSEL
============================== */

const track = document.querySelector('.track');

if (track && track.children.length > 0) {

    const originalImages = Array.from(track.children);
    const total = originalImages.length;

    // Clone first image
    track.appendChild(originalImages[0].cloneNode(true));

    let index = 0;
    let carouselTimer;

    const slideInterval = 1000;
    const slideDuration = 500;

    function reducedMotion() {
        return document.documentElement.classList.contains('reduce-motion');
    }

    function showSlide(animate = true) {

        const slideWidth = track.parentElement.clientWidth;

        track.style.transition =
            (animate && !reducedMotion())
                ? `transform ${slideDuration}ms ease-in-out`
                : 'none';

        track.style.transform =
            `translateX(-${index * slideWidth}px)`;

    }

    function scheduleNext() {

        clearTimeout(carouselTimer);

        if (!document.hidden) {
            carouselTimer = setTimeout(next, slideInterval);
        }

    }

    function jumpToFirst() {

        // Disable transition
        track.style.transition = 'none';

        // Return to original first image
        index = 0;

        track.style.transform = 'translateX(0px)';

        // Force immediate layout update
        void track.offsetWidth;

        // Schedule next slide
        scheduleNext();

    }

    function next() {

        if (document.hidden) return;

        if (index === total - 1) {

            // Move to cloned first image
            index++;
            showSlide();

            if (reducedMotion()) {
                jumpToFirst();
            }

        } else {

            index++;
            showSlide();

            if (reducedMotion()) {
                scheduleNext();
            }

        }

    }

    // Detect when each slide transition finishes
    track.addEventListener('transitionend', (e) => {

        if (e.propertyName !== 'transform') return;

        if (index === total) {

            // Instantly reset after reaching cloned image
            jumpToFirst();

        } else {

            // Start display timer after transition finishes
            scheduleNext();

        }

    });

    function resetCarousel() {

        clearTimeout(carouselTimer);

        index = 0;

        showSlide(false);

        scheduleNext();

    }

    // Stop when page is hidden
    document.addEventListener('visibilitychange', () => {

        if (document.hidden) {

            clearTimeout(carouselTimer);

        } else {

            resetCarousel();

        }

    });

    // Handle browser restoration
    window.addEventListener('pageshow', resetCarousel);

    // Handle window resizing
    window.addEventListener('resize', () => {
        showSlide(false);
    });

    // Initialize
    resetCarousel();

}

/* CAROUSEL END */




   //ACCESSIBILITY SETTINGS

const root = document.documentElement;
const KEY = 'prefs';

// Load saved preferences
const load = () => {

    try {
        return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
        return {};
    }

};


const save = (p) => {

    try {
        localStorage.setItem(KEY, JSON.stringify(p));
    } catch {}

};

let prefs = load();

const classMap = {
    contrast: 'high-contrast',
    reduceMotion: 'reduce-motion',
    dyslexia: 'dyslexia-font',
};

function apply() {

    root.style.setProperty('--font-scale', prefs.fontScale ?? 1);

    for (const [key, cls] of Object.entries(classMap)) {

        root.classList.toggle(cls, !!prefs[key]);

        const btn = document.querySelector(`[data-action="${key}"]`);

        if (btn) {
            btn.setAttribute('aria-pressed', String(!!prefs[key]));
        }

    }

}

const toggle = document.getElementById('toggle');
const panel = document.getElementById('panel');

if (toggle && panel) {

    toggle.addEventListener('click', () => {

        const open = toggle.getAttribute('aria-expanded') === 'true';

        toggle.setAttribute('aria-expanded', String(!open));
        panel.hidden = open;

    });

    panel.addEventListener('click', (e) => {

        const action = e.target.dataset.action;

        if (!action) return;

        if (action === 'font-up') {

            prefs.fontScale = Math.min((prefs.fontScale ?? 1) + 0.1, 1.5);

        } else if (action === 'font-down') {

            prefs.fontScale = Math.max((prefs.fontScale ?? 1) - 0.1, 0.8);

        } else if (action === 'reset') {

            prefs = {};

        } else {

            prefs[action] = !prefs[action];

        }

        save(prefs);
        apply();

    });

    panel.addEventListener('keydown', (e) => {

        if (e.key === 'Escape') {

            toggle.click();
            toggle.focus();

        }

    });

}

apply();


   //HAMBURGER MENU

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');

function poof() {

    if (!navbar || !hamburger) return;

    const isOpen = navbar.classList.toggle('open');

    hamburger.classList.toggle('active');

    hamburger.setAttribute('aria-expanded', String(isOpen));

}

/* HAMBURGER MENU END */
