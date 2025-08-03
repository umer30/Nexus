// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const service = formData.get('service');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !service || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        font-weight: 500;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Add close button styles
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button functionality
    closeBtn.addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Initialize ScrollReveal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if ScrollReveal is loaded
    if (typeof ScrollReveal !== 'undefined') {
        console.log('ScrollReveal loaded successfully.');
        
        ScrollReveal().reveal('.hero-content', {
            delay: 200,
            distance: '50px',
            origin: 'bottom',
            duration: 1000,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.hero-image', {
            delay: 400,
            distance: '50px',
            origin: 'right',
            duration: 1000,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.section-title', {
            delay: 200,
            distance: '30px',
            origin: 'top',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.section-subtitle', {
            delay: 300,
            distance: '30px',
            origin: 'top',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.service-card', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            interval: 200,
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.about-text', {
            delay: 200,
            distance: '30px',
            origin: 'left',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.about-image', {
            delay: 400,
            distance: '30px',
            origin: 'right',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.tech-category', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            interval: 200,
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.graphic-service', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            interval: 200,
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.team-member', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            interval: 200,
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.contact-info', {
            delay: 200,
            distance: '30px',
            origin: 'left',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.contact-form', {
            delay: 400,
            distance: '30px',
            origin: 'right',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.privacy-content', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });

        ScrollReveal().reveal('.footer-section', {
            delay: 200,
            distance: '30px',
            origin: 'bottom',
            interval: 200,
            duration: 800,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });
    } else {
        console.error('ScrollReveal failed to load. Check CDN.');
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styles
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace('+', ''));
        const increment = target / 200;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            counter.textContent = Math.floor(current) + (target >= 100 ? '+' : '');
            
            if (current >= target) {
                counter.textContent = target + (target >= 100 ? '+' : '');
                clearInterval(timer);
            }
        }, 10);
    });
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect on page load
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        heroTitle.style.opacity = '1';
        
        // Start typing effect after a short delay
        setTimeout(() => {
            typeWriter(heroTitle, originalText.replace(/<[^>]*>/g, ''), 50);
        }, 500);
    }
});

// Smooth scroll animations with better performance
let ticking = false;

function updateScrollAnimations() {
    const scrolled = window.pageYOffset;
    
    // Add subtle parallax only to hero background without affecting layout
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        const speed = scrolled * 0.1;
        hero.style.backgroundPosition = `center ${speed}px`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollAnimations);
        ticking = true;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Initialize page with loading state
document.addEventListener('DOMContentLoaded', () => {
    // Show page immediately to prevent blank screen
    document.body.classList.add('loaded');
    
    // Verify Font Awesome is loaded by checking if icons render
    setTimeout(() => {
        const testIcon = document.querySelector('.fas, .fab, .far');
        if (testIcon) {
            const iconStyle = window.getComputedStyle(testIcon);
            if (iconStyle.fontFamily.includes('Font Awesome')) {
                console.log('Font Awesome loaded successfully!');
            } else {
                console.warn('Font Awesome may not be loaded properly.');
            }
        }
    }, 1000);
});

// Team member data
const teamData = {
    abdul: {
        name: "Abdul Hanan",
        role: "Graphic Designer & Video Editor",
        photo: "images/abdul_hanan.jpg",
        content: `
            <p><strong>🎨🎬 Abdul Hanan – Graphic Designer & Video Editor at Nexus Solution</strong></p>
            <p>Introducing Abdul Hanan, the creative powerhouse behind all the visual content at Nexus Solution. As our in-house Graphic Designer and Video Editor, Abdul blends creativity, storytelling, and technical precision to craft visuals that not only look beautiful but also leave a lasting impact.</p>
            <p>With over 4 years of hands-on experience, Abdul has a proven ability to turn ideas into powerful visual narratives — whether it's a social media campaign, a brand identity, or a high-energy promotional video.</p>
            
            <h4>🖌️ Graphic Design Expertise:</h4>
            <p><strong>Tools:</strong> Adobe Photoshop, Illustrator, Canva, Figma</p>
            <p><strong>Design Types:</strong> Logos, brand identity kits, posters, social media creatives, infographics</p>
            <p><strong>Style:</strong> Clean, modern, brand-aligned designs with a strategic visual approach</p>
            <p><strong>Projects:</strong> Designed over 200+ graphics for clients across various industries, including tech, healthcare, fashion, and real estate</p>
            
            <h4>🎞️ Video Editing Expertise:</h4>
            <p><strong>Tools:</strong> Adobe Premiere Pro, After Effects, CapCut Pro, Filmora</p>
            <p><strong>Editing Types:</strong> Reels, YouTube content, ads, explainer videos, cinematic montages</p>
            <p><strong>Skills:</strong> Seamless transitions, motion graphics, color grading, sound syncing</p>
            <p><strong>Projects:</strong> Edited 100+ videos, helping brands boost engagement and reach across platforms</p>
            
            <h4>🚀 Creative Highlights:</h4>
            <ul>
                <li>Developed complete brand kits for startups and small businesses</li>
                <li>Edited viral short-form content for social media influencers and entrepreneurs</li>
                <li>Known for blending brand messaging with visual flair to deliver scroll-stopping content</li>
                <li>Collaborates closely with the marketing and design teams to ensure visual consistency across all channels</li>
            </ul>
            
            <h4>💬 Abdul's Creative Philosophy:</h4>
            <p><em>"Every design should speak — and every video should tell a story. I believe in creating visuals that don't just look good, but make people feel something."</em></p>
        `
    },
    fasseh: {
        name: "Fasseh Faisal",
        role: "Digital Marketing Specialist",
        photo: "images/fasseh_faisal.jpg",
        content: `
            <p><strong>📈 Fasseh Faisal – Digital Marketing Specialist at Nexus Solution</strong></p>
            <p>Meet Fasseh Faisal, the strategic mind behind the online success of our clients at Nexus Solution. As our dedicated Digital Marketing Specialist, Fasseh brings a powerful blend of creativity, analytics, and marketing knowledge to every campaign he touches. With over 4 years of experience, he has helped numerous businesses grow their digital presence, boost engagement, and drive meaningful results.</p>
            <p>Fasseh doesn't just run campaigns — he builds strategies that convert.</p>
            
            <h4>💼 Expertise:</h4>
            <p><strong>Digital Advertising:</strong> Facebook Ads, Instagram Ads, Google Ads (Search & Display)</p>
            <p><strong>SEO & SEM:</strong> On-page SEO, keyword research, content optimization, and traffic analysis</p>
            <p><strong>Social Media Marketing:</strong> Strategy, content planning, engagement boosting</p>
            <p><strong>Email Marketing:</strong> Campaign setup, automation, and performance tracking</p>
            <p><strong>Analytics:</strong> Google Analytics, Meta Insights, audience behavior tracking</p>
            <p><strong>Tools:</strong> Meta Business Suite, Google Ads Manager, Mailchimp, Hootsuite, Canva</p>
            
            <h4>🚀 Campaign Highlights:</h4>
            <ul>
                <li>Scaled ad campaigns delivering 3x ROI for e-commerce and service-based businesses</li>
                <li>Increased website traffic by 40%+ through SEO optimization strategies</li>
                <li>Boosted social media engagement and follower growth through content-led campaigns</li>
                <li>Successfully managed marketing funnels — from awareness to conversion</li>
            </ul>
            
            <h4>🎯 Fasseh's Approach:</h4>
            <p><em>"Marketing isn't just about visibility — it's about value. I focus on connecting the right audience with the right message, at the right time."</em></p>
            <p>Known for his deep understanding of digital trends and performance metrics, Fasseh ensures that every brand under Nexus Solution doesn't just stay visible — it thrives in the digital space.</p>
        `
    },
    khizar: {
        name: "Khizar Shahid",
        role: "Shopify Developer",
        photo: "images/khizar_shahid.jpg",
        content: `
            <p><strong>🛒 Khizar Shahid – Shopify Developer at Nexus Solution</strong></p>
            <p>Meet Khizar Shahid, the eCommerce expert behind powerful, high-converting online stores at Nexus Solution. As our dedicated Shopify Developer, Khizar specializes in building sleek, functional, and user-friendly Shopify stores that don't just look good — they sell.</p>
            <p>With over 4 years of hands-on experience in Shopify development, Khizar has helped brands around the world launch, optimize, and grow their online presence through smart design, custom development, and performance-driven features.</p>
            
            <h4>💼 Expertise:</h4>
            <ul>
                <li>Shopify Store Setup & Development</li>
                <li>Custom Theme Design & Liquid Programming</li>
                <li>Product & Collection Management</li>
                <li>Custom Features & Shopify App Integrations</li>
                <li>Speed Optimization & Store Performance Tuning</li>
                <li>Payment Gateway & Shipping Configuration</li>
                <li>Dropshipping Store Development</li>
            </ul>
            
            <h4>🚀 What Sets Khizar Apart:</h4>
            <ul>
                <li>Developed and launched 30+ successful Shopify stores for international clients</li>
                <li>Creates conversion-focused layouts to boost sales and user engagement</li>
                <li>Implements mobile-first, responsive designs that work flawlessly across devices</li>
                <li>Expert in tailoring Shopify features to meet unique client goals</li>
                <li>Provides ongoing store maintenance, performance tracking, and support</li>
            </ul>
            
            <h4>💡 Khizar's Approach:</h4>
            <p><em>"An online store should be more than just beautiful — it should be seamless, fast, and built to convert. I focus on creating Shopify experiences that are as functional as they are stunning."</em></p>
            <p>Khizar works closely with the design, marketing, and development teams at Nexus Solution to ensure every store is aligned with the brand's vision and optimized for results.</p>
        `
    },
    muskan: {
        name: "Muskan Israr",
        role: "WordPress Developer",
        photo: "images/muskan_israr.jpg",
        content: `
            <p><strong>💻 Muskan Israr – WordPress Developer at Nexus Solution</strong></p>
            <p>Meet Muskan Israr, the backbone of our website development team at Nexus Solution. As our skilled WordPress Developer, Muskan specializes in building dynamic, responsive, and user-friendly websites that help businesses establish a strong digital presence.</p>
            <p>With over 4 years of professional experience in WordPress development, she brings a sharp eye for design, deep technical knowledge, and a strong sense of user experience. Muskan's websites are not only beautiful on the front end — they're fast, secure, SEO-friendly, and easy to manage.</p>
            
            <h4>💼 Expertise:</h4>
            <ul>
                <li>Custom WordPress Theme Development & Customization</li>
                <li>Elementor, WPBakery, and Other Page Builders</li>
                <li>WooCommerce Setup & Product Management</li>
                <li>Plugin Integration & Troubleshooting</li>
                <li>Responsive Design & Cross-Browser Compatibility</li>
                <li>Speed Optimization & SEO Best Practices</li>
                <li>Blog, Business, Portfolio, and E-Commerce Sites</li>
            </ul>
            
            <h4>🛠️ Project Highlights:</h4>
            <ul>
                <li>Built 30+ WordPress websites for international clients in industries like fashion, healthcare, real estate, tech, and education</li>
                <li>Designed and optimized WooCommerce stores with smooth checkout experiences</li>
                <li>Customized complex plugins and built tailored functionalities for unique client needs</li>
                <li>Known for pixel-perfect design implementation and clean, maintainable code</li>
            </ul>
            
            <h4>💬 Muskan's Philosophy:</h4>
            <p><em>"A great website should not just look good — it should work beautifully. I believe in building websites that are functional, fast, secure, and aligned with the client's goals."</em></p>
            <p>Muskan works closely with our UI/UX designers, marketers, and SEO experts to ensure that every WordPress site we deliver at Nexus Solution is conversion-focused and client-ready from day one.</p>
        `
    },
    saad: {
        name: "Saad Zaheer",
        role: "Lead UI/UX Designer",
        photo: "images/saad_zaheer.jpg",
        content: `
            <p><strong>🎨 Saad Zaheer – Lead UI/UX Designer at Nexus Solution</strong></p>
            <p>Meet Saad Zaheer, the creative force behind the user experiences we craft at Nexus Solution. With a sharp eye for detail and a deep understanding of modern design principles, Saad brings over 4 years of experience in designing intuitive, aesthetically pleasing, and user-centered digital interfaces.</p>
            <p>At Nexus Solution, Saad leads the UI/UX design process — from wireframes and prototypes to full visual design systems — ensuring every product we deliver not only looks stunning but also performs flawlessly across all devices.</p>
            
            <h4>💼 Expertise:</h4>
            <p><strong>Tools:</strong> Figma, Adobe XD, Sketch, InVision, Photoshop, Illustrator</p>
            <p><strong>Design Systems:</strong> Responsive UI, mobile-first design, design tokens, and scalable components</p>
            <p><strong>UX Practices:</strong> User journey mapping, wireframing, prototyping, usability testing</p>
            <p><strong>UI Design:</strong> Clean, modern layouts, typography, color theory, iconography</p>
            <p><strong>Collaboration:</strong> Works closely with developers and clients to ensure seamless integration and satisfaction</p>
            
            <h4>📌 Projects & Achievements:</h4>
            <ul>
                <li>Designed over 50+ web and mobile interfaces for startups, agencies, and enterprise clients</li>
                <li>Spearheaded the redesign of multiple client platforms, resulting in up to 35% improvement in user retention</li>
                <li>Developed design systems used across multiple product teams for consistency and scalability</li>
                <li>Known for his ability to blend creativity with strategy, transforming ideas into beautiful digital experiences</li>
            </ul>
            
            <h4>💬 Saad's Approach:</h4>
            <p><em>"Good design is invisible. It guides, connects, and empowers users without getting in their way. My goal is to make every interaction smooth, purposeful, and engaging."</em></p>
        `
    },
    shaista: {
        name: "Shaista Jameel",
        role: "Web Developer",
        photo: "images/abdul_hanan.jpg", // Using placeholder as no image was provided for Shaista
        content: `
            <p><strong>💻 Shaista Jameel – Web Developer at Nexus Solution</strong></p>
            <p>Introducing Shaista Jameel, a skilled and forward-thinking Web Developer at Nexus Solution, known for turning innovative ideas into fast, functional, and user-focused digital experiences. With a passion for clean code and modern design principles, Shaista brings both technical expertise and creativity to every web project.</p>
            <p>With over 4 years of hands-on experience, she has developed a wide range of responsive, high-performing websites that are not only visually appealing but also optimized for speed, accessibility, and cross-device compatibility.</p>
            
            <h4>🔧 Technical Expertise:</h4>
            <p><strong>Frontend:</strong> HTML5, CSS3, JavaScript, Bootstrap, jQuery</p>
            <p><strong>Backend:</strong> PHP, MySQL (basic integrations & custom features)</p>
            <p><strong>Frameworks/CMS:</strong> WordPress, Shopify (collaborative integration)</p>
            <p><strong>Tools:</strong> Git, Visual Studio Code, Figma (for implementation), Adobe XD</p>
            <p><strong>Website Types:</strong> Business websites, portfolios, blogs, landing pages</p>
            
            <h4>🚀 Project Highlights:</h4>
            <ul>
                <li>Successfully built and launched 25+ websites for clients in industries such as health, eCommerce, education, real estate, and tech</li>
                <li>Expert in creating pixel-perfect designs from mockups or UI/UX wireframes</li>
                <li>Skilled at integrating APIs, contact forms, animations, and custom functionality</li>
                <li>Known for clean, maintainable code and on-time project delivery</li>
            </ul>
            
            <h4>🌟 Shaista's Development Approach:</h4>
            <p><em>"A website should feel seamless and look smart. I focus on developing clean, responsive, and engaging websites that serve both the brand and the user experience."</em></p>
            <p>Shaista works closely with our designers, marketers, and Shopify/WordPress developers to ensure each website aligns with the client's vision, is optimized for performance, and leaves a lasting impression.</p>
        `
    }
};

// Modal functionality
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('teamModal');
    const modalPhoto = document.getElementById('modalPhoto');
    const modalName = document.getElementById('modalName');
    const modalRole = document.getElementById('modalRole');
    const modalContent = document.getElementById('modalContent');
    const closeBtn = document.querySelector('.close');
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    
    // Open modal
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const memberId = this.getAttribute('data-member');
            const memberData = teamData[memberId];
            
            if (memberData) {
                modalPhoto.src = memberData.photo;
                modalPhoto.alt = memberData.name;
                modalName.textContent = memberData.name;
                modalRole.textContent = memberData.role;
                modalContent.innerHTML = memberData.content;
                
                modal.classList.add('show');
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scroll
    }
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});

console.log('Nexus Solution website loaded successfully!');
