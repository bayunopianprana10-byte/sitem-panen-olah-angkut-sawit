document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme based on system preference or saved preference
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️'; // Sun icon for light mode
    } else {
        themeToggle.textContent = '🌙'; // Moon icon for dark mode
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        }
    });

    // 2. Scroll Reveal Animation (Fade In)
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1 // Triggers when 10% of the element is visible
    });

    fadeInElements.forEach(element => {
        observer.observe(element);
    });
});

// 3. Fungsi untuk mengganti tampilan halaman
function showPage(pageId) {
    // Sembunyikan semua halaman detail
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('detail-kriteria').style.display = 'none';
    document.getElementById('detail-bunga').style.display = 'none';
    document.getElementById('detail-kumbang').style.display = 'none';
    document.getElementById('detail-kavel').style.display = 'none';
    document.getElementById('detail-ancak').style.display = 'none';
    document.getElementById('detail-rotasi').style.display = 'none';
    document.getElementById('detail-taksasi').style.display = 'none';
    document.getElementById('detail-perhitungan').style.display = 'none';
    document.getElementById('detail-panen').style.display = 'none';
    document.getElementById('detail-olah').style.display = 'none';

    // Tampilkan halaman yang diminta
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Gulir ke atas halaman dengan smooth animation
    }
}

// 4. Fungsi menghitung Rasio Bunga Jantan dan Betina (untuk detail-bunga)
function hitungRasioBunga() {
    const betina = parseFloat(document.getElementById('bunga-betina').value);
    const jantan = parseFloat(document.getElementById('bunga-jantan').value);

    // Validasi input
    if (isNaN(betina) || isNaN(jantan) || betina < 0 || jantan < 0) {
        alert("Mohon masukkan input jumlah bunga yang valid.");
        return;
    }

    const totalBunga = betina + jantan;
    let rasioBetina = 0;

    if (totalBunga > 0) {
        rasioBetina = (betina / totalBunga) * 100;
    }

    // Tampilkan hasil
    document.getElementById('output-total-bunga').textContent = totalBunga.toFixed(0);
    document.getElementById('output-rasio-bunga').textContent = rasioBetina.toFixed(2) + '%';
}