
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, 
                    behavior: 'smooth'
                });
                
                if (window.innerWidth <= 768) {
                    const menuButton = document.querySelector('.header__menu-button');
                    const nav = document.querySelector('.header__nav');
                    
                    if (menuButton && nav) {
                        menuButton.setAttribute('aria-expanded', 'false');
                        nav.classList.remove('header__nav--active');
                        document.body.style.overflow = '';
                    }
                }
            }
        });
    });
};


// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initHeaderScroll();
    initMobileMenuClose();
    initSmoothScroll();
});