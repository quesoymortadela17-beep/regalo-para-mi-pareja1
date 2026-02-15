// Control de música
const backgroundMusic = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', function() {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicBtn.textContent = '🎵 Música ON';
        musicBtn.classList.add('playing');
    } else {
        backgroundMusic.pause();
        musicBtn.textContent = '🎵 Música OFF';
        musicBtn.classList.remove('playing');
    }
});

// Modal de carta
const letterBtn = document.getElementById('letterBtn');
const letterModal = document.getElementById('letterModal');
const closeBtn = document.querySelector('.close');
const closeLetterBtn = document.querySelector('.close-letter-btn');

letterBtn.addEventListener('click', function() {
    letterModal.style.display = 'block';
});

closeBtn.addEventListener('click', function() {
    letterModal.style.display = 'none';
});

closeLetterBtn.addEventListener('click', function() {
    letterModal.style.display = 'none';
});

window.addEventListener('click', function(event) {
    if (event.target == letterModal) {
        letterModal.style.display = 'none';
    }
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animación al scrollear
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});