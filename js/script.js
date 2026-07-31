document.addEventListener("DOMContentLoaded", () => {
    const floatingBadges = document.querySelectorAll('.hero-right .floating-badge');

    floatingBadges.forEach((badge, index) => {
        const delay = index * 0.8; 
        const duration = 4 + (index % 2) * 0.8; 

        // Terapkan animasi via inline style
        badge.style.animation = `floatAnimation ${duration}s ease-in-out ${delay}s infinite`;
    });
});