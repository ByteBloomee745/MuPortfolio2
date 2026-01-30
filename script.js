document.addEventListener('DOMContentLoaded', function() {
    // Curseur personnalisé (désactivé sur tactile)
    const cursor = document.querySelector('.custom-cursor');
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (cursor && !isTouch) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    } else if (cursor) {
        cursor.style.display = 'none';
    }

    // Activer le curseur au survol des éléments interactifs
    if (cursor && !isTouch) {
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .icon-circle, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open', navMenu.classList.contains('active'));
        });
        document.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenuBtn && navMenu) {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(26, 10, 30, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backgroundColor = 'rgba(26, 10, 30, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Intersection Observer for section animations
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll('section').forEach(section => observer.observe(section));

    // Flip cards: clic ou touche pour retourner (mobile + accessibilité)
    document.querySelectorAll('.flip-card').forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('flipped');
        });
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.classList.toggle('flipped');
            }
        });
    });
    
    // Form submission (mailto)
    const contactForm = document.getElementById('messageForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            if (!name || !email || !message) return;
            const subject = `Portfolio - Message de ${name}`;
            const body = `${message}%0D%0A%0D%0A---%0D%0ANom: ${name}%0D%0AEmail: ${email}`;
            window.location.href = `mailto:elkhonsihlal@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
            const successMsg = document.createElement('div');
            successMsg.className = 'form-success';
            successMsg.textContent = 'Ouverture de votre client mail...';
            successMsg.setAttribute('role', 'status');
            this.appendChild(successMsg);
            setTimeout(() => {
                successMsg.style.opacity = '0';
                setTimeout(() => successMsg.remove(), 500);
            }, 3000);
            this.reset();
        });
    }
    
    // Terminal typing effect
    const terminalLine = document.querySelector('.terminal-line .command');
    if (terminalLine) {
        const commands = ['whoami', 'status --developer', 'skills --list', 'projects --show-all'];
        let currentCommand = 0;
        let currentChar = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function type() {
            const fullCommand = commands[currentCommand];
            
            if (isDeleting) {
                terminalLine.textContent = fullCommand.substring(0, currentChar - 1);
                currentChar--;
                typingSpeed = 50;
            } else {
                terminalLine.textContent = fullCommand.substring(0, currentChar + 1);
                currentChar++;
                typingSpeed = 100 + Math.random() * 50; // Random speed for more natural effect
            }
            
            if (!isDeleting && currentChar === fullCommand.length) {
                isDeleting = true;
                typingSpeed = 1500 + Math.random() * 1000; // Random pause
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentCommand = (currentCommand + 1) % commands.length;
                typingSpeed = 500 + Math.random() * 500; // Random pause
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing effect after a delay
        setTimeout(type, 1000);
    }
    
    // Projects filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-tech').includes(filter)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Profile image dots navigation
    const profileDots = document.querySelectorAll('.profile-nav-dots .dot');
    profileDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            // Remove active class from all dots
            profileDots.forEach(d => d.classList.remove('active'));
            // Add active class to clicked dot
            this.classList.add('active');
            // Here you would change the profile image based on the dot clicked
            // For now we'll just log the index
            console.log('Dot clicked:', index);
        });
    });
    
    // Set current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    
    // Add glitch effect to section titles randomly
    const sectionTitles = document.querySelectorAll('.section-title');
    
    function randomGlitch() {
        sectionTitles.forEach(title => {
            if (Math.random() > 0.7) { // 30% chance to glitch
                title.classList.add('glitch');
                setTimeout(() => {
                    title.classList.remove('glitch');
                }, 200 + Math.random() * 300);
            }
        });
        
        setTimeout(randomGlitch, 3000 + Math.random() * 2000);
    }
    
    // Start random glitch effect
    randomGlitch();
    
    // Create floating particles
    function createParticles() {
        const hero = document.querySelector('.hero-particles');
        if (!hero) return;
        
        const particleCount = window.innerWidth < 768 ? 20 : 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random properties
            const size = Math.random() * 5 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 10 + Math.random() * 20;
            const color = Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)';
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.background = color;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            hero.appendChild(particle);
        }
    }
    
    // Initialize particles
    createParticles();

    // Effets de particules au survol (léger, pour ne pas surcharger)
    let particleTimeout;
    document.addEventListener('mousemove', (e) => {
        if (particleTimeout) return;
        particleTimeout = setTimeout(() => {
            if (Math.random() > 0.85) {
                const particle = document.createElement('div');
                particle.className = 'particle particle-temp';
                particle.style.left = e.clientX + 'px';
                particle.style.top = e.clientY + 'px';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.backgroundColor = Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)';
                document.body.appendChild(particle);
                setTimeout(() => {
                    particle.style.opacity = '0';
                    particle.style.transform = 'scale(2)';
                    setTimeout(() => particle.remove(), 500);
                }, 800);
            }
            particleTimeout = null;
        }, 100);
    });

    // Tooltips sur les compétences
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('span');
            tooltip.className = 'skill-tooltip';
            tooltip.setAttribute('role', 'tooltip');
            tooltip.textContent = 'Maîtrise';
            this.style.position = 'relative';
            this.appendChild(tooltip);
        });
        item.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.skill-tooltip');
            if (tooltip) tooltip.remove();
        });
    });
});
