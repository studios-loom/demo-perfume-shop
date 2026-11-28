import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animation/gsap';
import { useGSAP } from '../../animation/useGsap';

const essays = [
  { title: 'THE MEMORY OF SMOKE', category: 'MATERIALS / 06 MIN', excerpt: 'On incense, firelight, and the scent that stays in a room after everyone has gone.', body: 'Smoke is a note with a past. It carries the shape of a place: a cedar room at dusk, resin warming slowly over a coal, a coat kept close through winter. In perfumery, its beauty lies in restraint. A little shadow gives warmth somewhere to gather.\n\nWe work with resins that open gradually, allowing the first bright edge to soften into something intimate. The result is not a memory reproduced, but a new one waiting to happen.' },
  { title: 'A STUDY IN SKIN', category: 'RITUAL / 04 MIN', excerpt: 'Why the most personal part of a fragrance is the space between skin and air.', body: 'Fragrance changes as it meets the body. Heat, time, and the small movements of a day alter its edges. This is why we compose for closeness: a scent should invite attention, never demand it.\n\nApply to warm points and give it a moment. The first impression is only the beginning.' },
  { title: 'THE LONG WAY AROUND', category: 'ATELIER / 08 MIN', excerpt: 'A perfumer’s notes on patience, proportion, and knowing when to stop.', body: 'A composition can take months to find its balance. We return to the same materials in different weather, at different hours, learning what each one asks of the others.\n\nThe final adjustment is often subtraction. When every note has room to speak, the fragrance becomes unmistakably itself.' },
];

export function Journal() {
  const root = useRef<HTMLElement>(null); const [selected, setSelected] = useState<number | null>(null);
  useGSAP(() => { gsap.from('.journal-kicker, .journal-title, .journal-row', { y: 24, autoAlpha: 0, duration: .75, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 76%' } }); }, { scope: root });
  useEffect(() => { if (selected === null) return; const key = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); }; window.addEventListener('keydown', key); document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; }; }, [selected]);
  return <section id="journal" ref={root} className="journal-section"><header><p className="journal-kicker">THE JOURNAL — NOTES ON SCENT &amp; MEMORY</p><h2 className="journal-title">DISPATCHES FROM<br />THE INVISIBLE.</h2></header><div className="journal-list">{essays.map((essay, i) => <button className="journal-row" key={essay.title} onClick={() => setSelected(i)}><span className="journal-number">0{i + 1}</span><span className="journal-entry"><small>{essay.category}</small><strong>{essay.title}</strong><span>{essay.excerpt}</span></span><span className="journal-arrow">↗</span></button>)}</div>
    {selected !== null && <div className="reader-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><article className="reader-panel" role="dialog" aria-modal="true" aria-labelledby="reader-title"><button className="reader-close" onClick={() => setSelected(null)} aria-label="Close article">CLOSE ×</button><p className="journal-kicker">{essays[selected].category}</p><h2 id="reader-title">{essays[selected].title}</h2>{essays[selected].body.split('\n\n').map((p) => <p key={p}>{p}</p>)}</article></div>}
  </section>;
}
