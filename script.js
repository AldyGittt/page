// VIP Diosss TL — landing page interactions
// 1) Smooth scroll for in-page anchor links
// 2) Scroll-reveal animation for perk cards

document.addEventListener('DOMContentLoaded', () => {

  // --- Smooth scroll for links marked with data-scroll ---
  document.querySelectorAll('a[data-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // --- Scroll-reveal for perk cards ---
  const cards = document.querySelectorAll('.perk-card');

  if ('IntersectionObserver' in window && cards.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // slight stagger so cards don't pop in all at once
            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, i * 90);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));
  } else {
    // fallback: no IntersectionObserver support, just show them
    cards.forEach((card) => card.classList.add('is-visible'));
  }

});