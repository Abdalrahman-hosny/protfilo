// ============================================
// Scroll Position Reset & Loading Screen
// ============================================

// Force scroll to top on refresh/back-forward cache
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
});

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        document.body.classList.add('loaded');
        document.body.style.overflow = 'auto';
    }
}

// Immediate check if page already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(hideLoadingScreen, 500);
}

// Try multiple methods to ensure loading screen disappears
window.addEventListener('load', function() {
    setTimeout(hideLoadingScreen, 1000);
});

// Fallback if DOMContentLoaded fires first
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(hideLoadingScreen, 1500);
});

// Emergency fallback - hide after max 2.5 seconds (reduced from 3)
setTimeout(function() {
    hideLoadingScreen();
}, 2500);

// Also hide if user interacts (immediate)
let userInteracted = false;
document.addEventListener('click', function() {
    if (!userInteracted) {
        userInteracted = true;
        hideLoadingScreen();
    }
}, { once: true });

document.addEventListener('keydown', function() {
    if (!userInteracted) {
        userInteracted = true;
        hideLoadingScreen();
    }
}, { once: true });

document.addEventListener('mousemove', function() {
    if (!userInteracted) {
        userInteracted = true;
        setTimeout(hideLoadingScreen, 500);
    }
}, { once: true });

// ============================================
// Navigation Scroll Effect
// ============================================

const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top-btn');
let lastScroll = 0;

function updateScrollUI() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (scrollTopBtn) {
        if (currentScroll > 120) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }

    lastScroll = currentScroll;
}

window.addEventListener('scroll', updateScrollUI);
window.addEventListener('load', updateScrollUI);
window.addEventListener('pageshow', updateScrollUI);

document.addEventListener('DOMContentLoaded', updateScrollUI);

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getInstance(navbarCollapse).hide();
            }
        }
    });
});

// ============================================
// Advanced 3D Canvas Background
// ============================================

function init3DCanvas() {
    const canvas = document.getElementById('canvas-3d');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        alpha: true,
        antialias: true 
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Create multiple animated spheres
    const spheres = [];
    const sphereCount = 5;
    
    for (let i = 0; i < sphereCount; i++) {
        const geometry = new THREE.SphereGeometry(1 + Math.random(), 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: i % 2 === 0 ? 0x0ea5e9 : 0x8b5cf6,
            transparent: true,
            opacity: 0.4 + Math.random() * 0.3,
            shininess: 100,
            emissive: i % 2 === 0 ? 0x0ea5e9 : 0x8b5cf6,
            emissiveIntensity: 0.2
        });
        
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        sphere.userData = {
            speed: 0.01 + Math.random() * 0.02,
            rotationSpeed: 0.01 + Math.random() * 0.02
        };
        scene.add(sphere);
        spheres.push(sphere);
    }

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x0ea5e9, 1.5, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8b5cf6, 1.5, 100);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(0, 10, 5);
    scene.add(directionalLight);

    camera.position.z = 8;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        spheres.forEach((sphere, index) => {
            sphere.rotation.x += sphere.userData.rotationSpeed;
            sphere.rotation.y += sphere.userData.rotationSpeed;
            
            // Floating effect
            sphere.position.y += Math.sin(Date.now() * 0.001 + index) * 0.01;
            sphere.position.x += Math.cos(Date.now() * 0.001 + index) * 0.01;
            
            // Mouse interaction
            sphere.position.x += (mouseX * 0.5 - sphere.position.x) * 0.05;
            sphere.position.y += (mouseY * 0.5 - sphere.position.y) * 0.05;
        });
        
        // Rotate camera slightly
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);
        
        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Initialize 3D canvas when page loads
function init3DWhenReady() {
    if (typeof THREE !== 'undefined') {
        init3DCanvas();
    } else {
        // Retry if Three.js not loaded yet
        setTimeout(init3DWhenReady, 100);
    }
}

window.addEventListener('load', () => {
    setTimeout(init3DWhenReady, 500);
});

// Fallback initialization
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(init3DWhenReady, 1000);
});

// ============================================
// Particles Effect
// ============================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${2 + Math.random() * 3}px;
            height: ${2 + Math.random() * 3}px;
            background: ${Math.random() > 0.5 ? '#0ea5e9' : '#8b5cf6'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${0.3 + Math.random() * 0.5};
            animation: floatParticle ${5 + Math.random() * 5}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            box-shadow: 0 0 10px ${Math.random() > 0.5 ? '#0ea5e9' : '#8b5cf6'};
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add particle animation to CSS dynamically
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
            opacity: 1;
        }
    }
`;
document.head.appendChild(particleStyle);

function createParticlesWhenReady() {
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        createParticles();
    } else {
        setTimeout(createParticlesWhenReady, 100);
    }
}

window.addEventListener('load', () => {
    setTimeout(createParticlesWhenReady, 300);
});

// Fallback
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createParticlesWhenReady, 500);
});

// ============================================
// AOS Animation Initialization
// ============================================

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1200,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 100,
        delay: 0,
        mirror: false
    });
}

// ============================================
// Progress Bar Animation
// ============================================

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar-3d');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width') || progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width + '%';
                }, 200);
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => observer.observe(bar));
}

window.addEventListener('load', animateProgressBars);

// ============================================
// Contact Cards Animation
// ============================================

document.querySelectorAll('.contact-card-3d').forEach(card => {
    card.addEventListener('click', function() {
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// ============================================
// Current Year in Footer
// ============================================

const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// ============================================
// Advanced Parallax Effect
// ============================================

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    const profileImage = document.querySelector('.profile-image-container-3d');
    
    if (heroSection && scrolled < window.innerHeight) {
        const parallaxValue = scrolled * 0.3;
        if (profileImage) {
            profileImage.style.transform = `translateY(${parallaxValue}px) rotateY(${scrolled * 0.1}deg)`;
        }
    }
    
    // Parallax for sections
    document.querySelectorAll('section').forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const parallax = (window.innerHeight - rect.top) * 0.1;
            section.style.transform = `translateY(${parallax * 0.1}px)`;
        }
    });
});

// ============================================
// 3D Card Tilt Effect
// ============================================

document.querySelectorAll('.glass-card-3d, .skill-card-3d, .feature-card-3d').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// ============================================
// Active Navigation Link Highlighting
// ============================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ============================================
// Smooth Page Transitions
// ============================================

document.body.style.opacity = '0';
window.addEventListener('load', function() {
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '1';
});

// ============================================
// Skill Tags Animation
// ============================================

document.querySelectorAll('.skill-tag-3d').forEach((tag, index) => {
    tag.style.animationDelay = `${index * 0.1}s`;
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) rotateX(10deg) scale(1.15)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0) scale(1)';
    });
});

// ============================================
// Icon Rotation on Hover
// ============================================

document.querySelectorAll('.feature-icon-3d, .timeline-icon-3d, .contact-icon-3d, .cert-icon-3d').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// ============================================
// Text Reveal Animation
// ============================================

function revealText() {
    const texts = document.querySelectorAll('.hero-title-3d, .section-title-3d');
    texts.forEach(text => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 1s ease-out';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(text);
    });
}

window.addEventListener('load', revealText);

// ============================================
// Console Welcome Message
// ============================================

console.log('%c👋 Hello!', 'font-size: 20px; font-weight: bold; color: #0ea5e9;');
console.log('%cPortfolio by Abdalrahman Hosny', 'font-size: 14px; color: #8b5cf6;');
console.log('%cFrontend Developer | React.js & Angular Specialist', 'font-size: 12px; color: #cbd5e1;');
console.log('%cBuilt with ❤️ using HTML, CSS, JavaScript & Three.js', 'font-size: 11px; color: #64748b;');

// ============================================
// Performance Optimization
// ============================================

// Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll-heavy functions
const throttledScroll = throttle(() => {
    highlightActiveSection();
}, 100);

window.addEventListener('scroll', throttledScroll);

// ============================================
// Intersection Observer for Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.glass-card-3d, .skill-card-3d, .feature-card-3d, .timeline-item-3d').forEach(el => {
    observer.observe(el);
});
