// Portfolio Application JavaScript - Fixed Version

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupThemeToggle();
    setupMobileMenu();
    setupSmoothScrolling();
    setupNavigationHighlight();
    setupContactForm();
    
    // Initialize theme on load
    initializeTheme();
}

// Initialize Theme System
function initializeTheme() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme;
    if (savedTheme === 'system') {
        currentTheme = systemPrefersDark ? 'dark' : 'light';
    }
    
    // Apply the theme immediately
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    updateThemeIcon(currentTheme, savedTheme === 'system');
}

// Theme Toggle Functionality - Fixed
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) {
        console.error('Theme toggle button not found');
        return;
    }
    
    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        
        const currentTheme = localStorage.getItem('theme') || 'light';
        const themes = ['light', 'dark', 'system'];
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        const newTheme = themes[nextIndex];
        
        // Save the new theme preference
        localStorage.setItem('theme', newTheme);
        
        // Determine which theme to actually apply
        let themeToApply = newTheme;
        if (newTheme === 'system') {
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            themeToApply = systemPrefersDark ? 'dark' : 'light';
        }
        
        // Apply the theme
        document.documentElement.setAttribute('data-color-scheme', themeToApply);
        updateThemeIcon(themeToApply, newTheme === 'system');
        
        // Show notification
        showNotification(`Theme switched to ${newTheme}`, 'success');
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (localStorage.getItem('theme') === 'system') {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-color-scheme', newTheme);
            updateThemeIcon(newTheme, true);
        }
    });
}

function updateThemeIcon(theme, isSystem = false) {
    const themeIcon = document.querySelector('.theme-toggle__icon');
    if (!themeIcon) return;
    
    if (isSystem) {
        themeIcon.textContent = '🖥️';
    } else if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
}

// Mobile Menu Functionality - Fixed
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (!mobileMenuBtn || !navMenu) {
        console.error('Mobile menu elements not found');
        return;
    }
    
    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const isOpen = navMenu.classList.contains('active');
        
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    function openMenu() {
        navMenu.classList.add('active');
        mobileMenuBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Close menu when clicking on navigation links
    navMenu.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav__link')) {
            closeMenu();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Smooth Scrolling Navigation - Fixed
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    if (navLinks.length === 0) {
        console.error('No navigation links found');
        return;
    }
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                // Show success notification
                showNotification(`Navigated to ${targetElement.querySelector('h2, h3')?.textContent || targetId}`, 'success');
            } else {
                console.error(`Target element not found: ${targetId}`);
                showNotification(`Section "${targetId}" not found`, 'error');
            }
        });
    });
}

// Navigation Highlight Based on Scroll - Fixed
function setupNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    
    if (sections.length === 0 || navLinks.length === 0) {
        console.error('Sections or nav links not found for highlighting');
        return;
    }
    
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 150; // Offset for header
        let activeSection = null;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                activeSection = section.getAttribute('id');
            }
        });
        
        // Update navigation highlights
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && activeSection && href === '#' + activeSection) {
                link.classList.add('active');
            }
        });
    }
    
    // Throttle scroll events for better performance
    let scrollTimeout;
    function onScroll() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(highlightActiveSection, 10);
    }
    
    window.addEventListener('scroll', onScroll);
    
    // Initial highlight
    setTimeout(highlightActiveSection, 100);
}

// Contact Form Handling - Fixed
function setupContactForm() {
    window.handleContactForm = function(event) {
        event.preventDefault();
        
        const form = event.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Validate form
        if (!name || !email || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate processing time
        setTimeout(function() {
            try {
                // Create mailto link with form data
                const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
                const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent from Logesh Rajagopal's Portfolio`
                );
                const mailtoLink = `mailto:hello@surlogu.in?subject=${subject}&body=${body}`;
                
                // Open email client
                window.location.href = mailtoLink;
                
                // Reset form and show success message
                form.reset();
                showNotification('Email client opened successfully! Your message is ready to send.', 'success');
                
                // Update button temporarily
                submitButton.textContent = 'Message Sent!';
                submitButton.style.backgroundColor = 'var(--color-success)';
                
                setTimeout(function() {
                    submitButton.textContent = originalText;
                    submitButton.style.backgroundColor = '';
                    submitButton.disabled = false;
                }, 2000);
                
            } catch (error) {
                console.error('Email error:', error);
                showNotification('Error opening email client. Please copy this email: hello@surlogu.in', 'error');
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        }, 1500);
    };
}

// Resume Download Function - Fixed
window.downloadResume = async function () {
    try {
        showNotification('Preparing resume download...', 'info');

        const response = await fetch('resume.pdf');

        if (!response.ok) throw new Error('Network response was not ok');

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = 'Logesh_Rajagopal_Resume.pdf';
        downloadLink.style.display = 'none';

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

        window.URL.revokeObjectURL(url);

        showNotification('Resume downloaded successfully!', 'success');
    } catch (error) {
        console.error(error);
        showNotification('Failed to download resume.', 'error');
    }
};



// Generate Resume Content
function generateResumeContent() {
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    return `LOGESH RAJAGOPAL
Software Engineer Portfolio
═══════════════════════════════════════════════════════════════════

CONTACT INFORMATION
═══════════════════════════════════════════════════════════════════
Email: hello@surlogu.in
Phone: +91-97863-96442
Location: Chennai, India
LinkedIn: https://linkedin.com/in/surlogu
GitHub: https://github.com/surlogu
Website: https://surlogu.in

═══════════════════════════════════════════════════════════════════

PROFESSIONAL SUMMARY
═══════════════════════════════════════════════════════════════════
Over 5+ years of experience as a Software Engineer with 4+ years at 
Intulogic Pvt Ltd. Specialized in front-end development, DevOps, 
Linux server administration, ERP customization, and medical imaging 
applications.

Proven track record in leading teams and delivering end-to-end 
solutions in the manufacturing and healthcare industries. Expertise 
in building secure, scalable web platforms with a focus on high 
performance and user experience.

TECHNICAL SKILLS
═══════════════════════════════════════════════════════════════════
Frontend Development:
• Angular, React, React Native, Ionic
• TypeScript, JavaScript (ES6+)
• Responsive UI, Component Architecture, Lazy Loading

Backend & Database:
• Python
• MySQL, PostgreSQL

DevOps & Infrastructure:
• Git, GitLab CI/CD, Jenkins, Docker
• AWS, Nginx
• Linux (SSH, Firewalls)

Tools & ERP:
• Frappe, Odoo
• Cornerstone.js
• AI (LLaMA 3.2B)
• Image Processing (OpenCV)

PROFESSIONAL EXPERIENCE
═══════════════════════════════════════════════════════════════════

INTULOGIC PVT LTD | Software Engineer | Mar 2021 - Present

Key Responsibilities & Achievements:
• Led front-end development for complex applications using Angular and React
• Managed development teams, focusing on code quality, performance, and mentoring
• Translated UI/UX designs into scalable, mobile-responsive web applications
• Administered Linux servers with automated backup, firewall configuration, and optimization
• Built and managed CI/CD pipelines using GitLab CI, Jenkins, and Docker
• Deployed and monitored applications on cloud platforms (AWS), ensuring uptime and security
• Customized and deployed ERP solutions tailored for the manufacturing sector
• Developed modules for procurement, manufacturing, sales, and reporting
• Provided training, technical documentation, and long-term support for ERP rollouts
• Developed DICOM-compliant web applications for viewing and processing X-ray and MRI images using cornerstone.js
• Ensured healthcare data compliance and optimized performance for large medical files
• Collaborated with radiologists to enhance UI/UX for clinical workflows
• Developed a Retrieval-Augmented Generation (RAG) AI system using the LLaMA 3.2B model
• Built an image processing pipeline to measure clothing dimensions from photos

───────────────────────────────────────────────────────────────────

SEITHIALAI DIGITAL MEDIA | Webmaster | Jun 2020 - Feb 2021

Key Responsibilities:
• Developed and managed WordPress news website with SEO optimization, hosting, and domain management
• Monitored and improved site performance using Google Analytics, Search Console, PageSpeed Insights, and GTmetrix

EDUCATION & CERTIFICATIONS
═══════════════════════════════════════════════════════════════════

Education:
Bachelor of Technology
SASTRA University | GPA: 7.18

Certifications:
Angular (Intermediate) Certificate | HackerRank

═══════════════════════════════════════════════════════════════════
Generated from: Logesh Rajagopal Portfolio Website
Date: ${currentDate}
Version: Professional Clean Design
═══════════════════════════════════════════════════════════════════`;
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(function(notification) {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    // Set notification styles based on type
    const typeStyles = {
        success: 'background-color: var(--color-success); color: var(--color-btn-primary-text); border: 1px solid var(--color-success);',
        error: 'background-color: var(--color-error); color: var(--color-btn-primary-text); border: 1px solid var(--color-error);',
        info: 'background-color: var(--color-info); color: var(--color-btn-primary-text); border: 1px solid var(--color-info);'
    };
    
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1001;
            min-width: 300px;
            max-width: 400px;
            padding: 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${typeStyles[type] || typeStyles.info}
        ">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;">
                <span style="flex-grow: 1; line-height: 1.4;">${message}</span>
                <button onclick="this.closest('.notification').remove()" style="
                    background: none;
                    border: none;
                    font-size: 18px;
                    cursor: pointer;
                    opacity: 0.8;
                    color: inherit;
                    padding: 0;
                    line-height: 1;
                    flex-shrink: 0;
                ">×</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(function() {
        const notificationElement = notification.querySelector('div');
        notificationElement.style.transform = 'translateX(0)';
    });
    
    // Auto remove after 5 seconds
    setTimeout(function() {
        if (notification && notification.parentNode) {
            const notificationElement = notification.querySelector('div');
            notificationElement.style.transform = 'translateX(100%)';
            setTimeout(function() {
                if (notification && notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    showNotification('An error occurred. Please refresh the page if issues persist.', 'error');
});

// Performance monitoring
window.addEventListener('load', function() {
    if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`✅ Portfolio loaded successfully in ${loadTime}ms`);
        
        // Show a subtle welcome notification
        setTimeout(function() {
            showNotification('Welcome to Logesh Rajagopal\'s Portfolio!', 'success');
        }, 1000);
    }
});

console.log('🚀 Logesh Rajagopal Portfolio - All functionality loaded and ready!');