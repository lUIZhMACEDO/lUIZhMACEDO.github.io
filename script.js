// Mobile menu
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const open = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
        if (!siteNav.contains(e.target) && !navToggle.contains(e.target)) {
            siteNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Click a chart to see it bigger
const zoomButtons = document.querySelectorAll('button.zoom');

if (zoomButtons.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-label', 'Enlarged image');
    lightbox.innerHTML = '<img alt="">';
    document.body.appendChild(lightbox);
    const big = lightbox.querySelector('img');

    const close = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    zoomButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const img = btn.querySelector('img');
            big.src = img.src;
            big.alt = img.alt;
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    lightbox.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
    });
}

// Footer year
document.querySelectorAll('.year').forEach((el) => {
    el.textContent = new Date().getFullYear();
});
