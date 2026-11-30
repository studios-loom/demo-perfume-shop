import { SiteShell } from '../components/layout/SiteShell';
import { SmoothScroll } from '../animation/SmoothScroll';
import { Hero } from '../components/hero/Hero';
import { ProductReveal } from '../components/reveal/ProductReveal';
import { Collection } from '../components/collection/Collection';
import { BagProvider } from './BagContext';
import { AcquisitionBag } from '../components/commerce/AcquisitionBag';
import { Journal } from '../components/journal/Journal';
import { OurStory } from '../components/story/OurStory';
import { SiteFooter } from '../components/layout/SiteFooter';
import { IngredientsArchive } from '../components/ingredients/IngredientsArchive';
import { PrivateSalons } from '../components/salons/PrivateSalons';
import { useEdition } from './BagContext';
import { BottleScene } from '../components/hero/BottleScene';

function PersistentBottle() {
  const { edition } = useEdition();
  return <BottleScene edition={edition} />;
}

export function App() {
  return (
    <BagProvider><SmoothScroll>
      <SiteShell>
        <main id="main-content" className="site-main" aria-label="ÉLIXIR experience">
          <div className="bottle-showcase">
            <div className="bottle-showcase-backdrop" aria-hidden="true">
              <div className="bottle-showcase-backdrop-sticky" />
            </div>
            <PersistentBottle />
            <Hero />
            <ProductReveal />
          </div>
          <Collection />
          <OurStory />
          <IngredientsArchive />
          <Journal />
          <PrivateSalons />
        </main>
        <SiteFooter />
        <AcquisitionBag />
      </SiteShell>
    </SmoothScroll></BagProvider>
  );
}
