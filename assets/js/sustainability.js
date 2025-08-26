document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Animation ---
    gsap.from('.hero-content > *', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 0.5 });
    gsap.from('.scroll-indicator', { opacity: 0, y: -20, duration: 1, ease: 'power3.out', delay: 1 });

    // --- General Fade-in Animation for Sections ---
    const sections = document.querySelectorAll('.intro-text, .ghg-section, .accountability-section, .ways-section, .beyond-section');
    sections.forEach(section => {
        const elements = section.querySelectorAll('h2, h3, h4, p, ul, .chart-container, .card-grid');
        gsap.from(elements, {
            scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' },
            opacity: 0, y: 50, duration: 0.8, stagger: 0.15, ease: 'power3.out'
        });
    });

    // --- GHG Donut Chart Initialization ---
    const ctx = document.getElementById('ghgDonutChart');
    if (ctx) {
        const ghgChartData = {
            labels: [
                'Scope 1: Direct Emissions',
                'Scope 2: Market-Based',
                'Scope 3: Employee Travel',
                'Scope 3: Transportation',
                'Scope 3: Purchased Goods and Services'
            ],
            datasets: [{
                label: 'GHG Emissions',
                data: [1364, 117, 670, 13043, 163242],
                backgroundColor: ['#55C6A9', '#2D68A8', '#F0C65A', '#C8BFE5', '#EA6A78'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        };

        let chartInstance;

        ScrollTrigger.create({
            trigger: '.chart-container',
            start: 'top 80%',
            onEnter: () => {
                if (!chartInstance) { // Initialize chart only once
                    chartInstance = new Chart(ctx, {
                        type: 'doughnut',
                        data: ghgChartData,
                        options: {
                            cutout: '75%',
                            responsive: true,
                            maintainAspectRatio: true,
                            plugins: {
                                legend: { display: false },
                                tooltip: {
                                    callbacks: {
                                        label: function(context) {
                                            let label = context.label || '';
                                            if (label) {
                                                label += ': ';
                                            }
                                            if (context.parsed !== null) {
                                                label += new Intl.NumberFormat().format(context.parsed) + ' MT CO₂e';
                                            }
                                            return label;
                                        }
                                    }
                                }
                            },
                            animation: {
                                animateScale: true,
                                animateRotate: true
                            }
                        }
                    });
                }
            },
        });
    }

    // --- Generic Modal Functionality ---
    const openModalTriggers = document.querySelectorAll('[data-modal-target]');
    openModalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.dataset.modalTarget;
            const modal = document.getElementById(modalId);
            if (modal) openModal(modal);
        });
    });

    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        const closeModalTriggers = modal.querySelectorAll('.close-modal');
        closeModalTriggers.forEach(trigger => trigger.addEventListener('click', () => closeModal(modal)));
        modal.addEventListener('click', (event) => {
            if (event.target === modal) closeModal(modal);
        });
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});