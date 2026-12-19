import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initScrollSystem(): void {
  const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]');

  const applyTheme = (theme: string | undefined) => {
    if (theme === 'editorial' || theme === 'daylight' || theme === 'street') {
      document.body.dataset.theme = theme;
    }
  };

  // 1. Narrative 3-World Theme Switching (active across mobile & desktop)
  chapters.forEach((chapter) => {
    const theme = chapter.dataset.chapter;
    if (!theme) return;

    ScrollTrigger.create({
      trigger: chapter,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => applyTheme(theme),
      onEnterBack: () => applyTheme(theme),
    });
  });

  // 2. Desktop-only Lenis smooth scroll + GSAP reveal motion via matchMedia
  let activeLenis: Lenis | null = null;
  const mm = gsap.matchMedia();

  mm.add(
    '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
    () => {
      const lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        syncTouch: false,
      });
      activeLenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      // Subtle desktop entrance reveals (zero CLS: transform/opacity only)
      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      revealItems.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      return () => {
        gsap.ticker.remove(onTick);
        lenis.destroy();
        activeLenis = null;
      };
    }
  );

  // 3. Smooth anchor navigation that respects Lenis on desktop & native OS scroll on mobile
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;

    const destination = document.querySelector<HTMLElement>(hash);
    if (!destination) return;

    event.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (activeLenis && !prefersReduced) {
      activeLenis.scrollTo(destination, { offset: -20 });
    } else {
      destination.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  });

  // 4. Refresh ScrollTrigger once self-hosted @fontsource faces finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  } else {
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }
}
