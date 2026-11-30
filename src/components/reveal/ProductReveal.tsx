import { useRef } from 'react';
import { useGSAP } from '../../animation/useGsap';
import { gsap, ScrollTrigger } from '../../animation/gsap';
import { bottlePose } from '../hero/bottlePose';

const scenes = [
  { title: 'MORE THAN A FRAGRANCE.', copy: '', className: 'reveal-approach' },
  { title: 'CRAFTED TO BE FELT.', copy: 'Every detail has a purpose. Every note leaves an impression.', className: 'reveal-material' },
  { title: 'AN INVISIBLE SIGNATURE.', copy: 'An expression of character, captured in every drop.', className: 'reveal-essence' },
  { title: 'LEAVE SOMETHING BEHIND.', copy: '', className: 'reveal-climax' },
];

export function ProductReveal() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=3600', scrub: reduce ? false : 1.35, pin: true, anticipatePin: 1 } });
    scenes.forEach((_scene, i) => {
      const panel = `.reveal-panel-${i}`;
      if (i === 0) {
        tl.fromTo(bottlePose, { scale: 1.13, rotation: 0, x: 0.43, y: 0 }, { scale: 0.88, rotation: 0.16, x: 0.12, y: 0, duration: 1, immediateRender: false }, i);
      } else {
        tl.to(bottlePose, { scale: i === 1 ? 1.12 : i === 2 ? 0.98 : 0.88, rotation: i === 1 ? 0.38 : i === 2 ? 0.72 : 0.04, x: i === 1 ? 0.24 : i === 2 ? 0.05 : 0.12, y: i === 2 ? 0.12 : 0, duration: 1 }, i);
      }
      tl.to('.reveal-light', { opacity: i === 2 ? 0.95 : 0.5 + i * 0.12, duration: 0.7 }, i);
      if (i > 0) tl.to(`.reveal-panel-${i - 1}`, { autoAlpha: 0, y: -30, duration: 0.45 }, i - 0.15);
      tl.fromTo(panel, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.5 }, i + 0.15);
      if (i === 2) tl.to('.reveal-liquid', { autoAlpha: 1, scale: 1, rotation: 12, duration: 0.9 }, i + 0.1);
      if (i === 3) tl.to('.reveal-liquid', { autoAlpha: 0, scale: 1.3, duration: 0.6 }, i + 0.1);
    });
    if (reduce) gsap.set('.reveal-panel-0', { autoAlpha: 1 });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    return () => { tl.scrollTrigger?.kill(); window.removeEventListener('load', refresh); };
  }, { scope: root });

  return <section ref={root} className="product-reveal" aria-label="Discover the signature fragrance">
    <div className="reveal-environment"><div className="reveal-light" /><div className="reveal-liquid" aria-hidden="true"><i /><i /><i /></div></div>
    {scenes.map((scene, i) => <div key={scene.className} className={`reveal-panel reveal-panel-${i} ${scene.className}`}><p className="reveal-index">ÉLIXIR — THE SIGNATURE / 0{i + 1}</p><h2>{scene.title}</h2>{scene.copy && <p className="reveal-copy">{scene.copy}</p>}{i === 3 && <a href="#collection" className="hero-cta">EXPLORE THE COLLECTION <span>↗</span></a>}</div>)}
    <span className="reveal-scroll-label">SCROLL TO EXPERIENCE</span>
  </section>;
}
