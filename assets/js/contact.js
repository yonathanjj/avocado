document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    // --- Header Animation ---
    gsap.from('.page-header > *', {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // --- General Fade-in Animation for Sections ---
    const sections = document.querySelectorAll('.contact-info, .contact-form-card, .faq-section');
    sections.forEach(section => {
        gsap.from(section.querySelectorAll('.info-block, h2, form > *, .faq-item'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
    });

    // --- FAQ Accordion Functionality ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            // Close all items first for a classic accordion behavior
            faqItems.forEach(i => i.classList.remove('active'));
            // If the clicked item wasn't already open, open it
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });
});