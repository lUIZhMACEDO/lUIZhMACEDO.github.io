// Typing effect
const typingPhrases = ["Data Analyst", "Data Engineer"];
const typingText = document.querySelector('.typing-text');
let phraseIndex = 0;
let i = 0;

function typeWriter() {
    const text = typingPhrases[phraseIndex];
    if (i < text.length) {
        typingText.textContent = text.substring(0, i + 1);
        i++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(eraseText, 2000);
    }
}

function eraseText() {
    const text = typingPhrases[phraseIndex];
    if (i > 0) {
        typingText.textContent = text.substring(0, i - 1);
        i--;
        setTimeout(eraseText, 50);
    } else {
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        setTimeout(typeWriter, 500);
    }
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    if (typingText) {
        typingText.textContent = ''; // Clear any existing text
        typeWriter();
    }
});


// Three.js Particle Effect for Hero Section
function initParticles() {
    const canvas = document.getElementById('data-particles');
    if (!canvas || typeof THREE === 'undefined') {
        // Fallback: basic 2D particles if Three.js not loaded
        initParticlesFallback();
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 300;
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const spread = 20;

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spread;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
        positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
        velocities.push({
            x: (Math.random() - 0.5) * 0.005,
            y: (Math.random() - 0.5) * 0.005,
            z: (Math.random() - 0.5) * 0.005
        });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0x06d6a0,
        size: 0.05,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Connection lines
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x06d6a0,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending
    });

    camera.position.z = 8;

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    function animate() {
        requestAnimationFrame(animate);

        const pos = geometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            pos[i * 3] += velocities[i].x;
            pos[i * 3 + 1] += velocities[i].y;
            pos[i * 3 + 2] += velocities[i].z;

            // Wrap particles
            for (let j = 0; j < 3; j++) {
                if (pos[i * 3 + j] > spread / 2) pos[i * 3 + j] = -spread / 2;
                if (pos[i * 3 + j] < -spread / 2) pos[i * 3 + j] = spread / 2;
            }
        }
        geometry.attributes.position.needsUpdate = true;

        // Respond to mouse
        points.rotation.x += (mouseY * 0.1 - points.rotation.x) * 0.02;
        points.rotation.y += (mouseX * 0.1 - points.rotation.y) * 0.02;
        points.rotation.z += 0.0003;

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Fallback 2D particles (for pages without Three.js)
function initParticlesFallback() {
    const canvas = document.getElementById('data-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.speedX; p.y += p.speedY;
            if (p.x > canvas.width) p.x = 0; if (p.x < 0) p.x = canvas.width;
            if (p.y > canvas.height) p.y = 0; if (p.y < 0) p.y = canvas.height;
            ctx.fillStyle = `rgba(6, 214, 160, ${p.opacity})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        });
        particles.forEach((p, i) => {
            particles.slice(i + 1).forEach(q => {
                const d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d < 150) {
                    ctx.strokeStyle = `rgba(6, 214, 160, ${0.1 * (1 - d / 150)})`;
                    ctx.lineWidth = 1; ctx.beginPath();
                    ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                }
            });
        });
        requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
}

// Mobile Navigation
const menuIcon = document.querySelector('.menu-icon');
const mobileMenu = document.querySelector('.mobile-menu');

if (menuIcon && mobileMenu) {
    menuIcon.addEventListener('click', () => {
        mobileMenu.classList.toggle('menu-active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuIcon.contains(e.target)) {
            mobileMenu.classList.remove('menu-active');
        }
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Page transition animation
function initPageTransition() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease-in';

    window.addEventListener('load', () => {
        setTimeout(() => { document.body.style.opacity = '1'; }, 100);
    });

    // Fade out on internal link clicks
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('http') && !link.getAttribute('target')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.body.style.opacity = '0';
                setTimeout(() => { window.location.href = href; }, 300);
            });
        }
    });
}

// Custom cursor was removed on purpose; the default browser cursor is used

// Enhanced scroll animations with staggered reveals
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.project-card, .about-content, .about-block, .skill-item, ' +
        '.stat-card-large, .chart-card, .projects h2, .data-stats-section'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    animatedElements.forEach((element, index) => {
        if (!element.classList.contains('skill-item') && !element.classList.contains('about-block')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(40px)';
            element.style.transition = `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${(index % 4) * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${(index % 4) * 0.1}s`;
        }
        observer.observe(element);
    });
}

// 3D Tilt Effect for Project Cards
function initCardTilt() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -6;
            const rotateY = (x - centerX) / centerX * 6;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
            card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 30px rgba(6, 214, 160, 0.2)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
            card.style.boxShadow = '';
            card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
        });
    });
}

// Hero Parallax on Mouse Move
function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image img');
    if (!hero || !heroImage) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        heroImage.style.transform = `translate(${x * 15}px, ${y * 15}px)`;
        heroImage.style.transition = 'transform 0.15s ease-out';
    });

    hero.addEventListener('mouseleave', () => {
        heroImage.style.transform = 'translate(0, 0)';
        heroImage.style.transition = 'transform 0.4s ease-out';
    });
}

// Lightbox functionality
function initLightbox() {
    const imageWrappers = document.querySelectorAll('.image-wrapper');
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<span class="close-lightbox">&times;</span><img class="lightbox-content" src="" alt="">';
    document.body.appendChild(lightbox);
    
    const lightboxImg = lightbox.querySelector('.lightbox-content');
    const closeBtn = lightbox.querySelector('.close-lightbox');
    
    imageWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            const img = wrapper.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}

// Add animation class to elements when they come into view
document.addEventListener('DOMContentLoaded', () => {
    // Initialize page transition
    initPageTransition();

    // Initialize navbar scroll effect
    initNavbarScroll();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize lightbox
    if (document.querySelector('.image-wrapper')) {
        initLightbox();
    }

    // Initialize card tilt
    initCardTilt();

    // Initialize hero parallax
    initHeroParallax();

    // Particle background
    if (document.getElementById('data-particles')) {
        initParticles();
    }
});
