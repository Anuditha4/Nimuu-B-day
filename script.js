// script.js - No Music Version

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. INITIALIZE EVERYTHING =====
    initGallery();
    initTypingEffect();
    initScrollAnimations();
    initSurpriseButton();
    initModal();
    initPageTransitions();
    
    // ===== 2. FLOATING HEARTS =====
    createFloatingHearts();
    
    // ===== 3. SPARKLES =====
    createSparkles();
    
    // ===== 4. PARALLAX EFFECT =====
    initParallax();
});

// ===== HEART GALLERY FUNCTION =====
function initGallery() {
    const gallery = document.getElementById('heartGallery');
    
    // Sample images - Replace with your own!
    const images = [
        { src: 'images/image1.jpg', caption: 'Our first date ❤️' },
        { src: 'images/image2.jpg', caption: 'Beautiful smile ✨' },
        { src: 'images/image3.jpg', caption: 'Perfect moment 💫' },
        { src: 'images/image4.jpg', caption: 'Love you 🌹' },
        { src: 'images/image5.jpg', caption: 'My everything 💕' }
    ];
    
    images.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.setAttribute('data-caption', img.caption);
        item.innerHTML = `<img src="${img.src}" alt="Memory ${index + 1}">`;
        gallery.appendChild(item);
    });
}

// ===== TYPING ANIMATION =====
function initTypingEffect() {
    const message = "My dearest love, on your special day, I want you to know that you've made my world brighter just by being in it. Every moment with you feels like a beautiful dream I never want to wake up from. Your smile lights up my darkest days, and your laughter is the sweetest music to my ears. Thank you for being you. Happy birthday, my love! ❤️";
    
    const typingElement = document.getElementById('typing-message');
    let i = 0;
    
    function typeWriter() {
        if (i < message.length) {
            typingElement.innerHTML += message.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    }
    
    // Start typing when section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && i === 0) {
                typeWriter();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(document.querySelector('.message-section'));
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    // Add scroll reveal class to elements
    const elementsToReveal = document.querySelectorAll('.timeline-item, .gallery-item, .section-title');
    elementsToReveal.forEach(el => {
        el.classList.add('scroll-reveal');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add aggressive zoom effect
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.style.animation = 'slideIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                }
            }
        });
    }, { threshold: 0.3 });
    
    elementsToReveal.forEach(item => observer.observe(item));
}

// Add CSS for slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        0% {
            opacity: 0;
            transform: translateX(-100px) scale(0.8);
        }
        100% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
    }
    
    .timeline-item.right {
        animation-name: slideInRight !important;
    }
    
    @keyframes slideInRight {
        0% {
            opacity: 0;
            transform: translateX(100px) scale(0.8);
        }
        100% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
    }
`;
document.head.appendChild(style);

// ===== SURPRISE BUTTON =====
function initSurpriseButton() {
    const btn = document.getElementById('surpriseBtn');
    const finalMessage = document.getElementById('final-message');
    
    btn.addEventListener('click', function() {
        // Add button click effect
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
        
        // Show final message
        finalMessage.classList.remove('hidden');
        
        // Confetti explosion
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ff1493', '#ffd700', '#ff0000', '#ff69b4']
        });
        
        // Multiple confetti bursts from different angles
        setTimeout(() => {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.5, x: 0.2 },
                colors: ['#ff1493', '#ffd700']
            });
        }, 150);
        
        setTimeout(() => {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.5, x: 0.8 },
                colors: ['#ff1493', '#ffd700']
            });
        }, 300);
        
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 120,
                origin: { y: 0.3, x: 0.5 },
                startVelocity: 15,
                colors: ['#ff1493', '#ff69b4', '#ffd700']
            });
        }, 450);
        
        // Add floating hearts after click
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createSingleHeart();
            }, i * 100);
        }
    });
}

// ===== IMAGE MODAL =====
function initModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const captionText = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.close');
    
    // Open modal when image clicked
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            modal.style.display = 'block';
            modalImg.src = img.src;
            captionText.innerHTML = this.getAttribute('data-caption') || 'Beautiful memory ❤️';
            
            // Add animation
            modal.style.animation = 'modalFadeIn 0.3s ease';
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close on outside click
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
}

// ===== FLOATING HEARTS GENERATOR =====
function createFloatingHearts() {
    // Create container for hearts
    const heartContainer = document.createElement('div');
    heartContainer.className = 'heart-container';
    document.body.appendChild(heartContainer);
    
    // Generate hearts every 400ms
    setInterval(() => {
        createSingleHeart();
    }, 400);
}

function createSingleHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = ['❤️', '💖', '💗', '💓', '💕'][Math.floor(Math.random() * 5)];
    heart.className = 'heart-particle';
    
    // Random properties
    const size = Math.random() * 25 + 15;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 4;
    const delay = Math.random() * 2;
    const opacity = Math.random() * 0.5 + 0.3;
    
    heart.style.cssText = `
        position: fixed;
        left: ${left}%;
        bottom: -50px;
        font-size: ${size}px;
        opacity: ${opacity};
        animation: floatUp ${duration}s linear ${delay}s forwards;
        z-index: 999;
        pointer-events: none;
    `;
    
    document.querySelector('.heart-container').appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// ===== SPARKLES GENERATOR =====
function createSparkles() {
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
        sparkle.className = 'sparkle-particle';
        
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        
        sparkle.style.cssText = `
            position: fixed;
            left: ${left}%;
            top: ${top}%;
            font-size: ${Math.random() * 15 + 10}px;
            animation: sparkleFade 1s ease-out forwards;
            z-index: 999;
            pointer-events: none;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }, 300);
}

// ===== PARALLAX SCROLL EFFECT =====
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        const hearts = document.querySelector('.floating-hearts');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        if (hearts) {
            hearts.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Parallax for gallery
        const gallery = document.querySelector('.gallery-section');
        if (gallery) {
            const galleryOffset = gallery.offsetTop;
            if (scrolled > galleryOffset - window.innerHeight) {
                const yPos = (scrolled - (galleryOffset - window.innerHeight)) * 0.2;
                gallery.style.backgroundPositionY = `${yPos}px`;
            }
        }
    });
}

// ===== PAGE TRANSITIONS =====
function initPageTransitions() {
    // Add aggressive transitions to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('zoom-out-section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(section);
    });
    
    // Add blur effect on scroll
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop - 100 && scrollPosition <= sectionBottom - 100) {
                section.style.filter = 'blur(0px)';
                section.style.transform = 'scale(1)';
            } else {
                section.style.filter = 'blur(3px)';
                section.style.transform = 'scale(0.95)';
            }
        });
    });
}

// ===== ADD HOVER SOUND EFFECT (Visual only - no actual sound) =====
// Add visual feedback for clicks
document.querySelectorAll('.gallery-item, .surprise-btn, .timeline-content').forEach(element => {
    element.addEventListener('click', function(e) {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// ===== SCROLL PROGRESS INDICATOR =====
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    // Create progress bar if it doesn't exist
    let progressBar = document.getElementById('scrollProgress');
    if (!progressBar && scrolled > 0) {
        progressBar = document.createElement('div');
        progressBar.id = 'scrollProgress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #ff1493, #ffd700);
            z-index: 10000;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
    }
    
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
});

// ===== WELCOME ALERT (Optional - remove if you don't want) =====
setTimeout(() => {
    console.log('%c✨ Happy Birthday! ✨', 'color: #ff1493; font-size: 20px; font-family: monospace;');
    console.log('%cMade with love ❤️', 'color: #ffd700; font-size: 16px;');
}, 1000);

// ===== ADD RIPPLE EFFECT ON CLICK =====
document.querySelectorAll('button, .gallery-item').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 20, 147, 0.4);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);