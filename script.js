// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navUl = document.querySelector('nav ul');
hamburger.addEventListener('click', () => {
    navUl.classList.toggle('active');
});
// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});
// GSAP animations
gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });
});
// Typewriter effect for Welcome text
function typeWriter(elementId, text, speed) {
    let i = 0;
    function type() {
        if (i < text.length) {
            document.getElementById(elementId).innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}
// Trigger typewriter effect for Welcome text when section is in view
ScrollTrigger.create({
    trigger: '#home',
    start: 'top 80%',
    onEnter: () => {
        if (!document.getElementById('welcome-text').innerHTML) {
            typeWriter('welcome-text', 'Welcome to Gemy Portfolio', 100);
        }
    }
});
// Typewriter effect for Frontend Developer text
ScrollTrigger.create({
    trigger: '#about',
    start: 'top 80%',
    onEnter: () => {
        if (!document.getElementById('frontend-text').innerHTML) {
            typeWriter('frontend-text', 'Frontend Developer', 100);
        }
    }
});
// Particle animation for each section
function createParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = [];
    const particleCount = window.innerWidth <= 768 ? 50 : 100;
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: Math.random() * 2 - 1,
            vy: Math.random() * 2 - 1
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(100, 255, 218, 0.3)';
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}
['home-canvas', 'about-canvas', 'skills-canvas', 'projects-canvas', 'contact-canvas'].forEach(createParticles);
// Resize canvas on window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        document.querySelectorAll('.canvas-container').forEach(canvas => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
        // Reinitialize particles on resize for better performance
        ['home-canvas', 'about-canvas', 'skills-canvas', 'projects-canvas', 'contact-canvas'].forEach(createParticles);
    }, 100);
});