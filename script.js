// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle functionality
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Change hamburger to X icon
        const icon = mobileMenuButton.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.className = 'fas fa-bars text-xl';
        } else {
            icon.className = 'fas fa-times text-xl';
        }
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.querySelector('i').className = 'fas fa-bars text-xl';
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Animate progress bars when they come into view
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.bg-mustard-yellow, .bg-blue-500, .bg-green-500');
                if (progressBar) {
                    progressBar.style.animation = 'progressAnimation 2s ease-in-out';
                }
            }
        });
    }, observerOptions);

    // Observe all cause cards
    document.querySelectorAll('.cause-card').forEach(card => {
        progressObserver.observe(card);
    });

    // Add hover effects to action tiles
    document.querySelectorAll('.action-tile').forEach(tile => {
        tile.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
        });

        tile.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });

    // Add counter animation for donation amounts
    function animateCounters() {
        const counters = document.querySelectorAll('.cause-card');
        
        counters.forEach(counter => {
            const raisedElement = counter.querySelector('.text-mustard-yellow, .text-blue-500, .text-green-500');
            if (raisedElement) {
                const raisedText = raisedElement.textContent;
                const amount = parseInt(raisedText.replace(/[^0-9]/g, ''));
                
                let current = 0;
                const increment = amount / 100;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= amount) {
                        clearInterval(timer);
                        current = amount;
                    }
                    raisedElement.textContent = `$${Math.floor(current).toLocaleString()} raised`;
                }, 20);
            }
        });
    }

    // Trigger counter animation when cause section is visible
    const causeSection = document.querySelector('.py-20.bg-soft-gray');
    if (causeSection) {
        const causeSectionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    causeSectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        causeSectionObserver.observe(causeSection);
    }

    // Add loading states for images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.classList.remove('image-loading');
        });
        
        img.addEventListener('error', function() {
            this.classList.remove('image-loading');
            // You could add a placeholder image here
        });
    });

    // Parallax effect for hero section (desktop only)
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('#home');
            if (hero) {
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Add click tracking for analytics (placeholder)
    document.querySelectorAll('a[href*="donate"]').forEach(link => {
        link.addEventListener('click', function() {
            // Analytics tracking would go here
            console.log('Donate button clicked:', this.href);
        });
    });

    // Form validation (if forms are added later)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Accessibility improvements
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.querySelector('i').className = 'fas fa-bars text-xl';
        }
    });

    // Add focus management for mobile menu
    mobileMenuButton.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });

    // Preload critical images
    const criticalImages = [
        'https://pixabay.com/get/gf44ed4a43572303d2694e00705d2432c8ca9a2fb91ae3d9a85247d85fab082c932fd6b4bf8f1ea0267d18f341d332780fb3983b5b48472b33dd4ee11bd9fefa8_1280.jpg'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Performance optimization: Lazy load non-critical images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('image-loading');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);
