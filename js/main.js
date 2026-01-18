// EcoTech Professional Website - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        offset: 100,
        once: true
    });

    // --- Navigation & Mobile Menu ---
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    const navLink = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when link is clicked
    navLink.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            updateActiveLink();
        });
    });

    // --- Active Navigation Link ---
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPos >= sectionTop - 100 && scrollPos < sectionTop + sectionHeight - 100) {
                navLink.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`a[href="#${section.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // --- Theme Toggle ---
    const themeBtn = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeBtn.querySelector('i');

    // Check local storage for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeBtn.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            body.removeAttribute('data-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- Counter Animation for KPI Cards ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                
                if (!counter.classList.contains('animated')) {
                    animateCounter(counter, target);
                    counter.classList.add('animated');
                }
            }
        });
    }, observerOptions);

    // Observe all counters
    document.querySelectorAll('.counter').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Counter animation function
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.ceil(current).toLocaleString();
            }
        }, 30);
    }

    // Animate stat numbers
    const statNums = document.querySelectorAll('.stat-num');
    statNums.forEach(stat => {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    const target = +entry.target.getAttribute('data-count');
                    animateStatNumber(entry.target, target);
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);

        observer.observe(stat);
    });

    // Stat number animation
    function animateStatNumber(element, target) {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.ceil(current);
            }
        }, 15);
    }

    // --- Video Modal ---
    const videoModal = document.getElementById('videoModal');
    const modalIframe = document.getElementById('modalIframe');

    window.openModal = function(videoId) {
        videoModal.classList.add('active');
        modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    };

    window.closeModal = function() {
        videoModal.classList.remove('active');
        modalIframe.src = '';
    };

    // Close modal on outside click
    if (videoModal) {
        videoModal.addEventListener('click', function(e) {
            if (e.target === videoModal) {
                closeModal();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                company: formData.get('company'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Validate form
            if (!data.name || !data.email || !data.message || !data.subject) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // Show thank you modal
            showThankYouModal(data);
            
            // Reset form
            contactForm.reset();
        });
    }

    // --- Thank You Modal ---
    function showThankYouModal(data) {
        const modal = document.getElementById('thankYouModal');
        const customerName = document.getElementById('customerName');
        const customerEmail = document.getElementById('customerEmail');
        
        // Update modal with customer info
        customerName.textContent = data.name;
        customerEmail.textContent = data.email;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close thank you modal
    const closeThankYouModal = document.getElementById('closeThankYouModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const thankYouModal = document.getElementById('thankYouModal');
    
    if (closeThankYouModal) {
        closeThankYouModal.addEventListener('click', function() {
            thankYouModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            thankYouModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && thankYouModal && thankYouModal.classList.contains('active')) {
            thankYouModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal when clicking outside
    if (thankYouModal) {
        thankYouModal.addEventListener('click', function(e) {
            if (e.target === thankYouModal) {
                thankYouModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 16px 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#EF5350' : '#2196F3'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInUp 0.3s ease;
            font-weight: 600;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutDown 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Add keyboard support for video cards ---
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const videoId = this.onclick.toString().match(/'([^']*)'/)[1];
                openModal(videoId);
            }
        });
    });

    // --- Navbar scroll effect ---
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
    });

    // Add CSS animation for slideIn/slideOut
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                transform: translateY(100px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        @keyframes slideOutDown {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(100px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // --- Initialize everything on page load ---
    console.log('EcoTech website loaded successfully!');
});
