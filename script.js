// ===================================
// Mobile Menu Toggle
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
});

// ===================================
// Smooth Scroll for Navigation Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// Load Beliefs Accordion
// ===================================
async function loadBeliefs() {
    try {
        const response = await fetch('beliefs-data.json');
        const beliefs = await response.json();
        
        const accordionContainer = document.getElementById('beliefsAccordion');
        
        beliefs.forEach((belief, index) => {
            const beliefItem = document.createElement('div');
            beliefItem.className = 'belief-item';
            
            beliefItem.innerHTML = `
                <button class="belief-header" data-index="${index}">
                    <div class="belief-header-content">
                        <div class="belief-number">${belief.number}</div>
                        <h3 class="belief-title">${belief.title}</h3>
                    </div>
                    <i class="fas fa-chevron-down belief-icon"></i>
                </button>
                <div class="belief-content">
                    <div class="belief-description">
                        <p>${belief.description}</p>
                    </div>
                </div>
            `;
            
            accordionContainer.appendChild(beliefItem);
        });
        
        // Add click event listeners to belief headers
        const beliefHeaders = document.querySelectorAll('.belief-header');
        beliefHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling;
                const icon = this.querySelector('.belief-icon');
                
                // Close all other items
                document.querySelectorAll('.belief-content').forEach(item => {
                    if (item !== content) {
                        item.classList.remove('active');
                    }
                });
                
                document.querySelectorAll('.belief-icon').forEach(item => {
                    if (item !== icon) {
                        item.classList.remove('active');
                    }
                });
                
                // Toggle current item
                content.classList.toggle('active');
                icon.classList.toggle('active');
            });
        });
    } catch (error) {
        console.error('Error loading beliefs:', error);
    }
}

// Load beliefs when DOM is ready
document.addEventListener('DOMContentLoaded', loadBeliefs);

// ===================================
// Current Year in Footer
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// ===================================
// Navbar Background on Scroll
// ===================================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        navbar.style.transition = 'background-color 0.3s ease';
    } else {
        navbar.style.backgroundColor = 'transparent';
    }
});

// ===================================
// Gallery Image Modal (Optional Enhancement)
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                // Create modal
                const modal = document.createElement('div');
                modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                `;
                
                const modalImg = document.createElement('img');
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalImg.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    object-fit: contain;
                `;
                
                modal.appendChild(modalImg);
                document.body.appendChild(modal);
                
                // Close modal on click
                modal.addEventListener('click', function() {
                    document.body.removeChild(modal);
                });
            }
        });
    });
});

// ===================================
// Scroll Reveal Animation (Optional Enhancement)
// ===================================
function revealOnScroll() {
    const elements = document.querySelectorAll('.mission-card, .ministry-card, .schedule-card, .contact-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll reveal
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.mission-card, .ministry-card, .schedule-card, .contact-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
});
