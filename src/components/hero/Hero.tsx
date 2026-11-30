import { useRef } from 'react';
import { useGSAP } from '../../animation/useGsap';
import { gsap, ScrollTrigger } from '../../animation/gsap';
import { motion } from '../../animation/motion';
import { useBag } from '../../app/BagContext';
import { bottlePose } from './bottlePose';

export function Hero() {
  const bag = useBag();
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const intro = gsap.timeline({ defaults: { ease: motion.ease.cinematic }, paused: reduced });
    intro.fromTo('.hero-light', { autoAlpha: 0, scale: 0.75 }, { autoAlpha: 1, scale: 1, duration: 1.8 })
      .fromTo(bottlePose, { scale: 0.91, x: 0.4 }, { scale: 1, x: 0.28, duration: 1.6 }, '-=1.15')
      .fromTo('.hero-copy > *', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.13 }, '-=0.65')
      .fromTo('.hero-nav', { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.75 }, '-=0.7');
    if (reduced) gsap.set(['.hero-light', '.hero-copy > *', '.hero-nav'], { clearProps: 'all' });
    const moveBottle = gsap.quickTo(bottlePose, 'x', { duration: 0.7, ease: 'power2.out' });
    const scaleBottle = gsap.quickTo(bottlePose, 'scale', { duration: 0.7, ease: 'power2.out' });
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom top',
      scrub: reduced ? false : 1.2,
      onUpdate: ({ progress, isActive }) => {
        if (progress > 0.005 && intro.isActive()) intro.progress(1);
        if (!intro.isActive() && (isActive || progress === 0)) {
          scaleBottle(1 + progress * 0.13);
          moveBottle(0.28 + progress * 0.15);
        }
        gsap.set('.hero-copy', { autoAlpha: Math.max(0, 1 - progress * 1.4) });
      },
      onLeave: () => {
        moveBottle.tween.kill();
        scaleBottle.tween.kill();
      },
    });
    return () => { intro.kill(); trigger.kill(); };
  }, { scope: root });

  return <section className="hero" ref={root}>
    <div className="hero-backdrop" />
    <div className="hero-light" />
    <nav className="hero-nav" aria-label="Main navigation">
      <a className="hero-wordmark" href="#main-content">ÉLIXIR<span>.</span></a>
      <div className="hero-links"><a href="#collection">COLLECTION</a><a href="#story">OUR STORY</a><a href="#journal">JOURNAL</a></div>
      <button className="hero-bag" onClick={() => bag.setOpen(true)} aria-label={`Open acquisition bag, ${bag.count} items`}>BAG <span>{String(bag.count).padStart(2, '0')}</span></button>
    </nav>
    <div className="hero-copy"><p className="hero-kicker">EXTRAIT DE PARFUM &nbsp;·&nbsp; PARIS</p><h1>THE ART OF<br />BEING REMEMBERED.</h1><p className="hero-support">Fragrance is not what you wear.<br />It is what you leave behind.</p><a className="hero-cta" href="#collection">DISCOVER THE COLLECTION <span>↗</span></a></div>
    <p className="hero-edition">NO. 01 <span>—</span> THE SIGNATURE</p>
    <a className="hero-scroll" href="#next" aria-label="Scroll to discover"><span>SCROLL TO DISCOVER</span><i /></a>
  </section>;
}
