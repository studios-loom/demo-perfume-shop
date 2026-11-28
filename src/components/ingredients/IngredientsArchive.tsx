import { useRef, useState } from 'react';
import { gsap } from '../../animation/gsap';
import { useGSAP } from '../../animation/useGsap';
import { ingredients } from '../../content/ingredients';
import { fragrances } from '../../content/fragrances';
import { useEdition } from '../../app/BagContext';

export function IngredientsArchive(){
  const root=useRef<HTMLElement>(null);const [active,setActive]=useState(0);const {setEdition}=useEdition();const item=ingredients[active];
  useGSAP(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;gsap.from('.ingredient-row',{y:18,autoAlpha:0,stagger:.08,duration:.65,ease:'power2.out',scrollTrigger:{trigger:root.current,start:'top 75%'}});}, {scope:root});
  const linkEdition=(id:string)=>{setEdition(id);document.querySelector('#collection')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
  return <section id="ingredients" ref={root} className="ingredients-section"><header className="ingredients-heading"><p>THE RAW MATERIALS · BOTANICAL PROVENANCE INDEX</p><h2>THE MATTER<br/>OF MEMORY.</h2></header><div className="ingredients-grid"><div className="ingredients-ledger" role="listbox" aria-label="Botanical specimens">{ingredients.map((specimen,i)=><button role="option" aria-selected={active===i} className={`ingredient-row ${active===i?'active':''}`} key={specimen.name} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><span className="ingredient-number">0{i+1}</span><span className="ingredient-row-name">{specimen.name}<small>{specimen.origin}</small></span><span className="ingredient-method">{specimen.extraction}</span></button>)}</div><article className="ingredient-dossier"><span className="dossier-seal">É</span><p className="dossier-kicker">SPECIMEN 0{active+1} / SIX</p><h3>{item.name}</h3><p className="dossier-label">ORIGIN · COORDINATES</p><p className="dossier-mono">{item.origin}<br/>{item.coordinates}</p><p className="dossier-label">EXTRACTION PROTOCOL</p><p className="dossier-mono">{item.extraction}</p><p className="dossier-label">HARVEST WINDOW</p><p className="dossier-mono">{item.harvest}</p><p className="dossier-label">PERFUMER’S TASTING NOTE</p><blockquote>“{item.note}”</blockquote><p className="dossier-label">PRESENT IN EDITIONS</p><div className="ingredient-editions">{fragrances.map((f,i)=><button key={f.id} disabled={!item.editions.includes(f.id)} onClick={()=>linkEdition(f.id)}>{String(i+1).padStart(2,'0')} / {f.name}</button>)}</div></article></div></section>;
}
