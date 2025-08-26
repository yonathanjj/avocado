// assets/js/home.js

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // --- HERO ANIMATION (UNCHANGED) ---
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  let mm = gsap.matchMedia();
  mm.add("(min-width: 769px)", () => {
    tl.from('#hero-text-top', { duration: 1.2, y: 80, opacity: 0, delay: 0.2 })
      .from('#hero-card', { duration: 1.2, x: -80, opacity: 0 }, "-=1.0")
      .from('#hero-text-bottom', { duration: 1.2, y: 80, opacity: 0 }, "-=1.0")
      .to('#hero-arrow path', { duration: 2.0, strokeDashoffset: 0, ease: 'power2.inOut' }, "-=1.5");
  });
  mm.add("(max-width: 768px)", () => {
    tl.from('.hero-text-mobile', { duration: 1.2, y: 50, opacity: 0, delay: 0.2 })
      .from('#hero-card', { duration: 1.2, y: 50, opacity: 0 }, "-=1.0");
  });

  // --- NEW SECTION SCROLL ANIMATIONS ---

  // What We Do Section
  gsap.from(".what-we-do-section .section-header > *", {
    scrollTrigger: { trigger: ".what-we-do-section", start: "top 80%", toggleActions: "play none none reverse" },
    opacity: 0, y: 40, duration: 1, stagger: 0.2, ease: "power3.out"
  });

  // Cool animation for Process/Steps text
  const processSteps = document.querySelectorAll(".process-step");
  processSteps.forEach(step => {
      gsap.from(step.querySelector(".process-content").children, {
          scrollTrigger: { trigger: step, start: "top 85%", toggleActions: "play none none reverse" },
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
      });
  });

  // --- SWIPER.JS FOR LATEST STORIES CAROUSEL ---
  const storiesSwiper = new Swiper('.stories-swiper', {
    slidesPerView: 1.2,
    spaceBetween: 20,
    navigation: {
      nextEl: '.stories-next',
      prevEl: '.stories-prev',
    },
    breakpoints: {
      640: { slidesPerView: 2.5, spaceBetween: 30 },
      1024: { slidesPerView: 3.5, spaceBetween: 30 },
    }
  });

  // Trusted By Section
  gsap.from(".trusted-by-title, .logos-container img", {
    scrollTrigger: { trigger: ".trusted-by-section", start: "top 85%", toggleActions: "play none none reverse" },
    opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: "power3.out"
  });

});