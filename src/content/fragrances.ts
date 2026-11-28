export type Fragrance = {
  id: string; number: string; name: string; concentration: string; character: string;
  description: string; notes: { top: string; heart: string; base: string };
  liquid: string; accent: string; price: number;
};

export const fragrances: Fragrance[] = [
  { id: 'nocturne', number: '01', name: 'NOCTURNE', concentration: 'Extrait de Parfum · 100ml', character: 'Smoky, resinous, magnetic.', description: 'A trace of incense in the dark.\nA warmth that lingers after you leave.', notes: { top: 'Black Cardamom, Bergamot Peel', heart: 'Smoked Oud, Incense Resin', base: 'Warm Amber, Madagascar Vanilla, Vetiver' }, liquid: '#553018', accent: '#b9a47d', price: 18500 },
  { id: 'solaris', number: '02', name: 'SOLARIS', concentration: 'Eau de Parfum Intense · 100ml', character: 'Radiant, warm, skin-close.', description: 'Sun held softly against the skin.\nGolden, intimate, unmistakably yours.', notes: { top: 'Saffron Thread, Bitter Orange', heart: 'Roasted Tonka, Moroccan Jasmine', base: 'Sandalwood, Golden Benzoin, White Musk' }, liquid: '#b77a2b', accent: '#d6b56d', price: 16000 },
  { id: 'velours', number: '03', name: 'VELOURS', concentration: 'Extrait de Parfum · 100ml', character: 'Velvety, spiced, intimate.', description: 'A velvet shadow, touched with spice.\nAn intimate study in quiet desire.', notes: { top: 'Pink Peppercorn, Damask Plum', heart: 'Turkish Rose, Florentine Iris', base: 'Suede Accord, Patchouli Leaf, Labdanum' }, liquid: '#682b35', accent: '#a88a65', price: 19500 },
];

export const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
