// Navigation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Highlight active section in navigation
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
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

    // Navbar shadow on scroll
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
    }

    window.addEventListener('scroll', function() {
        updateActiveNav();
        updateNavbar();
        animateOnScroll();
    });

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Expand/Collapse Level Details
    const expandButtons = document.querySelectorAll('.expand-btn');
    const detailedContents = document.querySelectorAll('.detailed-content');
    const closeButtons = document.querySelectorAll('.close-btn');

    expandButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (targetContent) {
                targetContent.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            detailedContents.forEach(content => {
                content.classList.remove('active');
            });
            document.body.style.overflow = 'auto';
        });
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            detailedContents.forEach(content => {
                content.classList.remove('active');
            });
            document.body.style.overflow = 'auto';
        }
    });

    // Close when clicking outside
    detailedContents.forEach(content => {
        content.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Scroll animations
    function animateOnScroll() {
        const elements = document.querySelectorAll('.level-card, .component-card, .kit-card, .library-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Initial animations
    const cards = document.querySelectorAll('.level-card, .component-card, .kit-card, .library-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Trigger initial animation check
    setTimeout(animateOnScroll, 100);

    // Level card hover effects
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // Component cards animation
    const componentCards = document.querySelectorAll('.component-card');
    componentCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.component-icon');
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.component-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Kit cards animation
    const kitCards = document.querySelectorAll('.kit-card');
    kitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.kit-header i');
            icon.style.transform = 'rotate(360deg) scale(1.2)';
            icon.style.transition = 'transform 0.5s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.kit-header i');
            icon.style.transform = 'rotate(0deg) scale(1)';
        });
    });

    // Timeline item animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Floating icons animation in hero
    const floatingIcons = document.querySelectorAll('.floating-icon');
    const iconIntervals = [];
    
    floatingIcons.forEach(icon => {
        // Add random movement
        const intervalId = setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            const currentTransform = window.getComputedStyle(icon).transform;
            
            if (currentTransform !== 'none') {
                icon.style.transform = `${currentTransform} translate(${randomX}px, ${randomY}px)`;
            }
        }, 3000);
        
        iconIntervals.push(intervalId);
    });
    
    // Cleanup intervals on page unload
    window.addEventListener('beforeunload', function() {
        iconIntervals.forEach(intervalId => clearInterval(intervalId));
    });

    // Scroll indicator hide on scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });

    // Comparison list items animation
    const comparisonItems = document.querySelectorAll('.comparison-list li');
    comparisonItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease';
        item.style.transitionDelay = `${index * 0.05}s`;
    });

    const comparisonObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.comparison-list li');
                items.forEach(item => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                });
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.pros-card, .cons-card').forEach(card => {
        comparisonObserver.observe(card);
    });

    // Library cards stagger animation
    const libraryCards = document.querySelectorAll('.library-card');
    const libraryObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
            }
        });
    }, { threshold: 0.1 });

    libraryCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        libraryObserver.observe(card);
    });

    // Resource cards hover effect
    const resourceCards = document.querySelectorAll('.resource-card');
    resourceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1.3)';
            icon.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1)';
        });
    });

    // Add parallax effect to hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero && scrolled < window.innerHeight) {
            floatingIcons.forEach((icon, index) => {
                const speed = 0.5 + (index * 0.1);
                icon.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }
    });

    // Code example copy functionality (if needed in future)
    const codeExamples = document.querySelectorAll('.code-example');
    codeExamples.forEach(example => {
        example.style.position = 'relative';
        example.style.cursor = 'pointer';
        
        example.addEventListener('click', function() {
            const code = this.querySelector('code').textContent;
            
            // Try using clipboard API with fallback
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(code).then(() => {
                    showCopiedMessage(this);
                }).catch(err => {
                    console.warn('Clipboard API failed:', err);
                    fallbackCopyText(code);
                });
            } else {
                // Fallback for older browsers or non-HTTPS
                fallbackCopyText(code);
            }
        });
    });
    
    function showCopiedMessage(element) {
        const message = document.createElement('div');
        message.textContent = 'Copied!';
        message.style.position = 'absolute';
        message.style.top = '10px';
        message.style.right = '10px';
        message.style.background = '#10b981';
        message.style.color = 'white';
        message.style.padding = '5px 10px';
        message.style.borderRadius = '5px';
        message.style.fontSize = '12px';
        element.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 2000);
    }
    
    function fallbackCopyText(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            console.log('Text copied using fallback method');
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }
        document.body.removeChild(textArea);
    }

    // Feature list items animation
    const featureLists = document.querySelectorAll('.feature-list');
    featureLists.forEach(list => {
        const items = list.querySelectorAll('li');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.4s ease';
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('li');
                items.forEach(item => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                });
            }
        });
    }, { threshold: 0.5 });

    featureLists.forEach(list => {
        featureObserver.observe(list);
    });

    // Add pulsing effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease';
        });
        
        button.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });

    // Section title animation
    const sectionTitles = document.querySelectorAll('.section-title');
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.5 });

    sectionTitles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';
        title.style.transition = 'all 0.6s ease';
        titleObserver.observe(title);
    });

    // Add loading effect on page load
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Keyboard navigation for detailed content
    document.addEventListener('keydown', function(e) {
        const activeContent = document.querySelector('.detailed-content.active');
        
        if (activeContent) {
            if (e.key === 'ArrowRight') {
                // Navigate to next content
                const allContents = Array.from(detailedContents);
                const currentIndex = allContents.indexOf(activeContent);
                const nextIndex = (currentIndex + 1) % allContents.length;
                
                activeContent.classList.remove('active');
                allContents[nextIndex].classList.add('active');
            } else if (e.key === 'ArrowLeft') {
                // Navigate to previous content
                const allContents = Array.from(detailedContents);
                const currentIndex = allContents.indexOf(activeContent);
                const prevIndex = (currentIndex - 1 + allContents.length) % allContents.length;
                
                activeContent.classList.remove('active');
                allContents[prevIndex].classList.add('active');
            }
        }
    });

    console.log('🚀 Laravel Learning Platform Loaded Successfully!');
});
