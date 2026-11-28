import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';
import { fragrances } from '../content/fragrances';

export type BagLine = { id: string; monogram: string; quantity: number };
type BagApi = { lines: BagLine[]; count: number; add: (id: string, monogram?: string) => void; change: (id: string, monogram: string, delta: number) => void; remove: (id: string, monogram: string) => void; clear: () => void; open: boolean; setOpen: (open: boolean) => void };
type EditionApi = { edition: string; setEdition: (id: string) => void };
const BagContext = createContext<BagApi | null>(null);
const EditionContext = createContext<EditionApi | null>(null);
export function BagProvider({ children }: PropsWithChildren) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [open, setOpen] = useState(false);
  const [edition, setEdition] = useState('nocturne');
  const api = useMemo<BagApi>(() => ({
    lines, count: lines.reduce((sum, line) => sum + line.quantity, 0), open, setOpen,
    add: (id, monogram = '') => { if (!fragrances.some((f) => f.id === id)) return; setLines((old) => old.some((line) => line.id === id && line.monogram === monogram) ? old.map((line) => line.id === id && line.monogram === monogram ? { ...line, quantity: line.quantity + 1 } : line) : [...old, { id, monogram, quantity: 1 }]); setOpen(true); },
    change: (id, monogram, delta) => setLines((old) => old.map((line) => line.id === id && line.monogram === monogram ? { ...line, quantity: line.quantity + delta } : line).filter((line) => line.quantity > 0)),
    remove: (id, monogram) => setLines((old) => old.filter((line) => !(line.id === id && line.monogram === monogram))), clear: () => setLines([]),
  }), [lines, open]);
  return <BagContext.Provider value={api}><EditionContext.Provider value={{ edition, setEdition }}>{children}</EditionContext.Provider></BagContext.Provider>;
}
export function useBag() { const value = useContext(BagContext); if (!value) throw new Error('useBag must be used within BagProvider'); return value; }
export function useEdition() { const value = useContext(EditionContext); if (!value) throw new Error('useEdition must be used within BagProvider'); return value; }
