/* =========================================
   SREE INTERIORS - SCROLL REVEAL & COUNTERS
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Automatically attach scroll-reveal animations to key elements
  const animatedSelectors = [
    '.section-header',
    '.about-image',
    '.about-text',
    '.service-card',
    '.project-card',
    '.testimonial-card',
    '.gallery-item',
    '.perk-card',
    '.process-step',
    '.job-card',
    '.rating-box',
    '.contact-info-panel',
    '.contact-form-panel',
    '.cta-content'
  ];

  const elements = document.querySelectorAll(animatedSelectors.join(','));

  elements.forEach((el, index) => {
    el.classList.add('reveal-item');
    const stagger = (index % 6) + 1;
    el.classList.add(`reveal-delay-${stagger}`);
  });

  // IntersectionObserver to trigger reveal when elements enter viewport
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => revealObserver.observe(el));

  // 2. Animated Number Counters for Stats (e.g., 150+, 10+, 100%)
  const statNumbers = document.querySelectorAll('.stat-item h3, .rating-box h3');

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const originalText = el.textContent.trim();
        const match = originalText.match(/^(\d+(?:\.\d+)?)(.*)$/);

        if (match) {
          const targetVal = parseFloat(match[1]);
          const suffix = match[2];
          const isDecimal = match[1].includes('.');
          const duration = 1400;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentVal = targetVal * eased;

            el.textContent = (isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = originalText;
            }
          }

          requestAnimationFrame(updateCounter);
        }

        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  statNumbers.forEach(stat => counterObserver.observe(stat));
});