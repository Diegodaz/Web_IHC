console.log('🎮 Iniciando...');

let currentSlide = 0;
const totalSlides = 4;
let isAnimating = false;

const slides = document.querySelectorAll('.carousel-slide');
const navDots = document.querySelectorAll('.nav-dot');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const toast = document.getElementById('toast');

console.log('Slides:', slides.length);

function updateButtons() {
    if (prevBtn) prevBtn.style.display = currentSlide === 0 ? 'none' : 'flex';
    if (nextBtn) nextBtn.style.display = currentSlide === totalSlides - 1 ? 'none' : 'flex';
}

function goToSlide(index) {
    if (isAnimating || index === currentSlide || index < 0 || index >= totalSlides) return;
    
    console.log('Slide:', index);
    isAnimating = true;
    
    slides[currentSlide].classList.remove('active');
    navDots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    navDots[currentSlide].classList.add('active');
    
    updateButtons();
    
    if (toast) {
        toast.textContent = `Sección ${currentSlide + 1} de ${totalSlides}`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
    
    setTimeout(() => { isAnimating = false; }, 600);
}

function next() { if (currentSlide < totalSlides - 1) goToSlide(currentSlide + 1); }
function prev() { if (currentSlide > 0) goToSlide(currentSlide - 1); }

if (prevBtn) prevBtn.addEventListener('click', prev);
if (nextBtn) nextBtn.addEventListener('click', next);

navDots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

document.addEventListener('keydown', (e) => {
    if (isAnimating) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev();
});

let lastScrollTime = 0;
document.addEventListener('wheel', (e) => {
    if (isAnimating) return;
    const now = Date.now();
    if (now - lastScrollTime < 1000) return;
    if (Math.abs(e.deltaY) > 10) {
        e.deltaY > 0 ? next() : prev();
        lastScrollTime = now;
    }
}, { passive: true });

let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    if (isAnimating) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
}, { passive: true });

const procesoModal = document.getElementById('procesoModal');
if (procesoModal) {
    const modalData = {
        1: { title: 'Creación de Idea', description: 'Desarrollo del concepto inicial del juego basado en el ciclo día/noche.', duration: '2 semanas', team: 'Diego & Sergio', image: './assets/images/screenshots/1.png' },
        2: { title: 'Bocetos', description: 'Creación de los primeros diseños visuales del huerto.', duration: '1 semana', team: 'Diego & Sergio', image: './assets/images/screenshots/2.jpeg' },
        3: { title: 'Maqueta Física', description: 'Construcción de un diorama físico.', duration: '1 semana', team: 'Diego & Sergio', image: './assets/images/screenshots/3.jpeg' },
        4: { title: 'Primer Prototipo', description: 'Implementación del primer prototipo funcional.', duration: '3 semanas', team: 'Diego & Sergio', image: './assets/images/screenshots/4.jpeg' },
        5: { title: 'Prototipo Final', description: 'Desarrollo del prototipo final. Actualmente en fase de pruebas.', duration: 'En progreso', team: 'Diego & Sergio', progress: 75 }
    };
    
    document.querySelectorAll('.expand-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const step = e.target.closest('.proceso-card').dataset.step;
            const data = modalData[step];
            if (!data) return;
            
            document.getElementById('modalNumber').textContent = `0${step}`;
            document.getElementById('modalTitle').textContent = data.title;
            document.getElementById('modalDescription').textContent = data.description;
            document.getElementById('modalDuration').textContent = data.duration;
            document.getElementById('modalTeam').textContent = data.team;
            
            const modalImage = document.getElementById('modalImage');
            if (data.image) {
                modalImage.innerHTML = `<img src="${data.image}" alt="${data.title}" style="width: 100%; border-radius: 10px; margin: 1rem 0;">`;
            } else {
                modalImage.innerHTML = '';
            }
            
            const modalProgress = document.getElementById('modalProgress');
            if (data.progress) {
                modalProgress.style.display = 'block';
                document.getElementById('modalProgressBar').style.width = `${data.progress}%`;
            } else {
                modalProgress.style.display = 'none';
            }
            
            procesoModal.classList.add('active');
        });
    });
    
    const closeModal = () => procesoModal.classList.remove('active');
    procesoModal.querySelector('.modal-close')?.addEventListener('click', closeModal);
    procesoModal.querySelector('.modal-overlay')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && procesoModal.classList.contains('active')) closeModal();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateButtons();
    setTimeout(() => {
        if (toast) {
            toast.textContent = '¡Bienvenido! Usa las flechas para navegar';
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }
    }, 1000);
    console.log('✅ Listo');
});

// ...existing code...

function goToSlide(index) {
    if (isAnimating || index === currentSlide || index < 0 || index >= totalSlides) return;
    
    console.log('Slide:', index);
    isAnimating = true;
    
    slides[currentSlide].classList.remove('active');
    navDots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    navDots[currentSlide].classList.add('active');
    
    // Activar animaciones
    setTimeout(() => {
        const activeSlide = slides[currentSlide];
        const animatedElements = activeSlide.querySelectorAll('.fade-in-up, .slide-title-animate, .animate-card');
        animatedElements.forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.1}s`;
        });
    }, 100);
    
    updateButtons();
    
    if (toast) {
        toast.textContent = `Sección ${currentSlide + 1} de ${totalSlides}`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
    
    setTimeout(() => { isAnimating = false; }, 800);
}

// ...existing code...