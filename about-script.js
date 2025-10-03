document.addEventListener('DOMContentLoaded', function() {
    initFooterYear();
    initSmoothScrolling();
    initMilestoneAnimations();
    initCookieConsent();
});

// Footer Year
function initFooterYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Milestone Animations
function initMilestoneAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-content');
    if (!timelineItems.length) return;
    
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    function animateTimelineItems() {
        timelineItems.forEach(item => {
            if (isInViewport(item) && !item.classList.contains('animate')) {
                item.classList.add('animate');
            }
        });
    }
    
    window.addEventListener('scroll', animateTimelineItems);
    
    animateTimelineItems();
}