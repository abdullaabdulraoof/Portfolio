import { useEffect } from 'react';

export function useScrollChoreography() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const sections = Array.from(document.querySelectorAll('section[id]:not(#home)'));
    const staggerChildren = Array.from(document.querySelectorAll('.stagger-child'));

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      sections.forEach((el) => el.classList.add('sec-entered'));
      staggerChildren.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sec-entered');
            entry.target.querySelectorAll('.stagger-child').forEach((ch) => ch.classList.add('is-in'));
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    sections.forEach((s) => secObs.observe(s));

    const childObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            childObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    staggerChildren.forEach((el) => childObs.observe(el));

    // Parallax for hero & section sprites
    const heroSection = document.getElementById('home');
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('.scroll-parallax'));
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      const sy = window.scrollY || document.documentElement.scrollTop;
      const vh = window.innerHeight || 800;

      if (heroSection && sy < vh * 1.1) {
        const heroShift = Math.min(36, sy * 0.12);
        const heroFade = Math.max(0.72, 1 - (sy / (vh * 1.6)) * 0.28);
        heroSection.style.transform = `translate3d(0, ${heroShift.toFixed(1)}px, 0)`;
        heroSection.style.opacity = heroFade.toFixed(3);
      }

      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const y = Math.max(-16, Math.min(16, centerOffset * -22));
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();

    return () => {
      revealObs.disconnect();
      secObs.disconnect();
      childObs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
