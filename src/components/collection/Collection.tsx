import { useRef, useState } from 'react';
import { gsap } from '../../animation/gsap';
import { useGSAP } from '../../animation/useGsap';
import { fragrances, formatPrice } from '../../content/fragrances';
import { useBag, useEdition } from '../../app/BagContext';
import { CollectionBottles } from './CollectionBottles';

export function Collection() {
  const root = useRef<HTMLElement>(null);
  const edition = useEdition();
  const active = Math.max(0, fragrances.findIndex((f) => f.id === edition.edition));
  const [monogram, setMonogram] = useState('');
  const [consult, setConsult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const bag = useBag();
  const item = fragrances[active];
  useGSAP(() => {
    gsap.from('.collection-heading, .collection-stage, .collection-copy', { autoAlpha: 0, y: 24, duration: .9, stagger: .13, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
  }, { scope: root });
  const select = (index: number) => {
    if (index === active) return;
    gsap.to('.collection-details', { autoAlpha: 0, y: 10, duration: .18, onComplete: () => { edition.setEdition(fragrances[index].id); gsap.fromTo('.collection-details', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power2.out' }); } });
  };
  return <section id="collection" ref={root} className="collection-section">
    <header className="collection-heading"><p className="collection-kicker">THE COLLECTION</p><h2>THREE SIGNATURES<br />OF PRESENCE.</h2></header>
    <div className="collection-layout">
      <div className="collection-stage" style={{ '--edition-glow': item.accent } as React.CSSProperties}>
        <div className="collection-halo" />
        <CollectionBottles active={active} onSelect={select} />
        <span className="collection-edition-mark">ÉLIXIR · {item.number} / {item.name}</span>
      </div>
      <div className="collection-copy">
        <nav className="edition-tabs" aria-label="Choose a fragrance">{fragrances.map((fragrance, i) => <button key={fragrance.id} aria-pressed={active === i} className={active === i ? 'is-active' : ''} onClick={() => select(i)}>{fragrance.number} / {fragrance.name}</button>)}</nav>
        <div className="collection-details" aria-live="polite">
          <div className="collection-meta">
            <p className="collection-kicker">{item.character}</p>
            <h3>{item.name}</h3>
            <p className="edition-format"><span>{item.concentration}</span><strong>{formatPrice(item.price)}</strong></p>
          </div>
          <p className="edition-poem">{item.description.split('\n').map(line => <span key={line}>{line}<br /></span>)}</p>
          <div className="note-pyramid">{Object.entries(item.notes).map(([layer, notes]) => <div className="note-row" key={layer}><span>{layer.toUpperCase()}</span><p>{notes}</p></div>)}</div>
          <label className="monogram-field">
            <span className="monogram-label">ATELIER ENGRAVING</span>
            <span className="monogram-controls">
              <input aria-label="Three character bottle monogram" maxLength={3} value={monogram} onChange={(event) => setMonogram(event.target.value.toUpperCase().replace(/[^A-Z0-9.&]/g, '').slice(0, 3))} placeholder="INITIALS (OPTIONAL)" />
              <span className="monogram-seal" aria-hidden="true">{monogram || 'E'}</span>
            </span>
          </label>
          <div className="collection-actions">
            <button className="acquire-button" onClick={() => bag.add(item.id, monogram)}>ACQUIRE EDITION <span>↗</span></button>
          </div>
          <button className="consult-link" onClick={() => { setAnswers([]); setConsult(true); }}>NOT SURE WHERE TO BEGIN? CONSULT THE ATELIER →</button>
        </div>
      </div>
    </div>
    {consult && <div className="consult-overlay" role="dialog" aria-modal="true" onMouseDown={(event) => { if(event.target===event.currentTarget)setConsult(false); }}><div className="consult-panel"><button className="consult-close" onClick={()=>setConsult(false)} aria-label="Close consultation">CLOSE ×</button>{answers.length < 3 ? <><p className="collection-kicker">SCENT DISCOVERY RITUAL · 0{answers.length+1} / 03</p><h3>{['When does a scent feel most like your own?','Which raw texture draws you in instinctively?','What impression would you like to leave?'][answers.length]}</h3>{[['After midnight — quiet rooms, warm low light','Late afternoon — golden sun on warm skin','Dusk & velvet — intimate conversation, close proximity'],['Charred cedar, dark resin & volcanic stone','Raw silk, sun-warmed sandalwood & amber honey','Brushed suede, crushed rose petals & antique brass'],['A magnetic trace','A radiant warmth','A quiet intimacy']][answers.length].map((option,i)=><button className="consult-option" key={option} onClick={()=>setAnswers([...answers,i])}>{option}<span>↗</span></button>)}</> : <><p className="collection-kicker">YOUR ATELIER MATCH</p><h3>{fragrances[answers.reduce((t,n)=>t+n,0)%3].name} N° {fragrances[answers.reduce((t,n)=>t+n,0)%3].number}</h3><p className="edition-poem">Your choices gather around {['smoke and shadow','sun-warmed light','velvet and closeness'][answers.reduce((t,n)=>t+n,0)%3]}. This signature carries that atmosphere with considered depth and a lasting, personal warmth.</p><button className="acquire-button" onClick={()=>{const result=answers.reduce((t,n)=>t+n,0)%3;edition.setEdition(fragrances[result].id);setConsult(false);document.querySelector('#collection')?.scrollIntoView({behavior:'smooth'});}}>VIEW EDITION ON FLACON ↗</button><button className="consult-link" onClick={()=>setAnswers([])}>RETAKE CONSULTATION</button></>}</div></div>}
  </section>;
}
