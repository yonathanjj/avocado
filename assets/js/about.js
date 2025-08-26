document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Section Animations ---
    gsap.from('.hero-content > *', { opacity: 0, y: 30, duration: 1.2, stagger: 0.2, ease: 'power3.out', delay: 0.5 });
    gsap.to('.hero-background video', { scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }, scale: 1.1 });

    // --- General Fade-in Animation for Sections ---
    const sections = document.querySelectorAll('.change-section, .progress-section, .films-section, .stories-section');
    sections.forEach(section => {
        const elements = section.querySelectorAll('.section-title, .grid-3 > *, .progress-item, .stories-header');
        gsap.from(elements, { scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' }, opacity: 0, y: 50, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    });

    // --- Climate CTA Parallax Background ---
    gsap.to('.climate-background img', { scrollTrigger: { trigger: '.climate-cta', start: 'top bottom', end: 'bottom top', scrub: true }, yPercent: -15 });

    // --- Stories Carousel Navigation ---
    const carousel = document.querySelector('.stories-carousel');
    const prevButton = document.querySelector('.carousel-btn.prev');
    const nextButton = document.querySelector('.carousel-btn.next');

    if (carousel && prevButton && nextButton) {
        nextButton.addEventListener('click', () => {
            const cardWidth = carousel.querySelector('.story-card').offsetWidth;
            const scrollAmount = cardWidth + 30; // 30 is the gap
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevButton.addEventListener('click', () => {
            const cardWidth = carousel.querySelector('.story-card').offsetWidth;
            const scrollAmount = cardWidth + 30; // 30 is the gap
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    // --- Generic Modal Functionality ---
    const openModalTriggers = document.querySelectorAll('[data-modal-target]');

    openModalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.dataset.modalTarget;
            const modal = document.getElementById(modalId);
            if (modal) {
                openModal(modal);
            }
        });
    });

    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        const closeModalTriggers = modal.querySelectorAll('.close-modal');
        closeModalTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => closeModal(modal));
        });

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });
    }

    function closeModal(modal) {
        const iframe = modal.querySelector('iframe');
        if (iframe) {
            const iframeSrc = iframe.src;
            iframe.src = iframeSrc;
        }

        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});