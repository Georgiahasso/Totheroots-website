// ============================================================
// To The Roots - Main JavaScript
// ============================================================

// ============================================================
// Mobile Menu Toggle
// ============================================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================================
// Navbar Scroll Effect
// ============================================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(66, 43, 28, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(66, 43, 28, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ============================================================
// Smooth Scroll with Offset for Fixed Navbar
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================================
// Video Modal
// ============================================================
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeModal = document.querySelector('.close-modal');
const playButtons = document.querySelectorAll('.play-video');

playButtons.forEach(button => {
    button.addEventListener('click', () => {
        const videoSrc = button.getAttribute('data-video');
        modalVideo.querySelector('source').src = videoSrc;
        modalVideo.load();
        videoModal.classList.add('active');
        modalVideo.play();
    });
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        videoModal.classList.remove('active');
        modalVideo.pause();
        modalVideo.currentTime = 0;
    });
}

// Close modal when clicking outside video
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        videoModal.classList.remove('active');
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
});

// ============================================================
// Form Submission
// ============================================================
const storyForm = document.getElementById('storyForm');

if (storyForm) {
    storyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            story: document.getElementById('story').value
        };
        
        // TODO: Replace this with your actual form submission logic
        // This could be a backend API, email service, or form service like Formspree
        
        console.log('Form submitted:', formData);
        
        // Show success message (you can customize this)
        alert('Thank you for sharing your story! We will be in touch soon.');
        
        // Reset form
        storyForm.reset();
        
        // Example: Send to a backend endpoint
        // try {
        //     const response = await fetch('/api/submit-story', {
        //         method: 'POST',
        //         headers: {
        //             'Content-Type': 'application/json',
        //         },
        //         body: JSON.stringify(formData)
        //     });
        //     
        //     if (response.ok) {
        //         alert('Thank you for sharing your story!');
        //         storyForm.reset();
        //     } else {
        //         alert('Something went wrong. Please try again.');
        //     }
        // } catch (error) {
        //     console.error('Error:', error);
        //     alert('Something went wrong. Please try again.');
        // }
    });
}

// ============================================================
// Intersection Observer for Fade-in Animations
// ============================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.value-card, .story-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================================
// Parallax Effect for Hero Section (Optional)
// ============================================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============================================================
// Scroll Progress Indicator (Optional Enhancement)
// ============================================================
function createScrollProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #AD4C06, #CB9F4E);
        width: 0%;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Uncomment to enable scroll progress indicator
// createScrollProgressIndicator();

// ============================================================
// Brand Configuration Loading
// ============================================================
// If you're using the brand guide data dynamically
async function loadBrandConfig() {
    try {
        const response = await fetch('brand-config.js');
        // You can use the brand data to dynamically set colors, content, etc.
        console.log('Brand configuration loaded');
    } catch (error) {
        console.log('Brand config not found, using default values');
    }
}

// Uncomment if you want to load brand configuration dynamically
// loadBrandConfig();

// ============================================================
// Console Welcome Message
// ============================================================
console.log('%c To The Roots ', 'background: #422B1C; color: #CB9F4E; font-size: 20px; padding: 10px;');
console.log('%c The Roots That Bind Us ', 'color: #6C6520; font-size: 14px; font-style: italic;');
console.log('Welcome to our website! If you\'re seeing this, you might be interested in our code. Feel free to reach out!');

