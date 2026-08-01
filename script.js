document.addEventListener('DOMContentLoaded', () => {

    // 1. Theme Switcher (Dark / Light Mode)
    const themeToggles = [document.getElementById('themeToggle'), document.getElementById('mobileThemeToggle')];
    
    themeToggles.forEach(toggle => {
        toggle?.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
        });
    });

    // 2. Mobile Drawer Navigation
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    menuBtn?.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // 3. Typing Effect in Hero Section
    const roles = [
        "DevOps Engineer",
        "Cloud Infrastructure Specialist",
        "Kubernetes & Docker Practitioner",
        "CI/CD Automation Engineer"
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedText = document.getElementById('typedText');

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typedText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        setTimeout(typeEffect, isDeleting ? 40 : 80);
    }

    typeEffect();

    // 4. Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-cyan-500', 'text-white');
                b.classList.add('glass-card', 'text-slate-300');
            });

            btn.classList.add('bg-cyan-500', 'text-white');
            btn.classList.remove('glass-card', 'text-slate-300');

            const category = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Back to Top Button
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.remove('hidden');
        } else {
            backToTop.classList.add('hidden');
        }
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});