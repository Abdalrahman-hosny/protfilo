// ============================================
// Theme Toggle System
// ============================================

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const themeIconMobile = document.getElementById('theme-icon-mobile');
const html = document.documentElement;
const body = document.body;

// Get saved theme or default to dark
let currentTheme = localStorage.getItem('theme') || 'dark';

// Apply theme on load
function applyTheme(theme) {
    if (theme === 'light') {
        html.setAttribute('data-theme', 'light');
        body.setAttribute('data-theme', 'light');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        if (themeIconMobile) {
            themeIconMobile.classList.remove('fa-moon');
            themeIconMobile.classList.add('fa-sun');
        }
    } else {
        html.removeAttribute('data-theme');
        body.removeAttribute('data-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        if (themeIconMobile) {
            themeIconMobile.classList.remove('fa-sun');
            themeIconMobile.classList.add('fa-moon');
        }
    }
    localStorage.setItem('theme', theme);
    currentTheme = theme;
}

// Initialize theme
applyTheme(currentTheme);

// Toggle theme on button click
function wireToggle(btn) {
    if (!btn) return;
    btn.addEventListener('click', () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        btn.style.transform = 'scale(0.92)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
    });
}

wireToggle(themeToggle);
wireToggle(themeToggleMobile);

// Smooth transition for theme changes
const themeTransitionStyle = document.createElement('style');
themeTransitionStyle.textContent = `
    * {
        transition: background-color 0.5s ease, 
                    color 0.5s ease, 
                    border-color 0.5s ease,
                    box-shadow 0.5s ease !important;
    }
    
    /* Exclude certain elements from transition */
    canvas,
    .hero-profile-image,
    .hero-image-glow,
    .hero-image-border,
    .particle {
        transition: none !important;
    }
`;
document.head.appendChild(themeTransitionStyle);

// Export for use in other scripts
window.themeSystem = {
    getTheme: () => currentTheme,
    setTheme: (theme) => applyTheme(theme),
    toggle: () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }
};

