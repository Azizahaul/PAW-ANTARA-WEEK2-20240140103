document.addEventListener("DOMContentLoaded", function() {
    // Efek Teks Bergetar / Scramble saat hover
    const title = document.querySelector('.hero h1');
    title.addEventListener('mouseover', () => {
        title.style.color = "#ecc94b";
        title.style.transition = "0.3s";
    });
    title.addEventListener('mouseout', () => {
        title.style.color = "white";
    });

    // Efek Scroll Reveal (Elemen muncul saat di-scroll)
    window.addEventListener('scroll', () => {
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            if(rect.top < window.innerHeight - 100) {
                card.style.opacity = "1";
                card.style.transform = "translateX(0)";
            }
        });
    });
    
    // Inisialisasi posisi awal (hidden)
    document.querySelectorAll('.glass-card').forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateX(-50px)";
        card.style.transition = "1s ease-out";
    });
});