// Exporta los datos de los productos a JSON para los scripts de Python.
// - scripts/fichas/products.json: los 5 productos ficticios de Bioandes (KARDENSA, PANCRIVA, LUBRAVIS, SOLDEVA y FLORIVA),
//   con los textos de la ficha en PDF. Cada uno tiene su propio modelo de AR (ar/models/<id>-f.glb) y su tarjeta impresa
//   (public/ar-tarjeta/tarjetas/<id>.pdf).
// Uso: node --experimental-strip-types scripts/ar/export-products.mts
import { mkdirSync, writeFileSync } from 'node:fs';
import { KARDENSA_INFO, vitrinaCards } from '../../src/data/kardensa-info.ts';
import { labs, products } from '../../src/data/mock.ts';
import { PANCRIVA_INFO, panCards } from '../../src/data/pancriva-info.ts';
import { SOLDEVA_INFO, defCards } from '../../src/data/soldeva-info.ts';
import { FLORIVA_INFO, vitCards } from '../../src/data/floriva-info.ts';
import { LUBRAVIS_INFO, teaCards } from '../../src/data/lubravis-info.ts';

const fichas = products.map((p) => ({
  id: p.id,
  name: p.name,
  lab: p.lab,
  labFull: labs.find((l) => l.name === p.lab)?.full ?? p.lab,
  category: p.category,
  form: p.form,
  component: p.component,
  concentration: p.concentration,
  tagline: p.tagline,
  description: p.description,
  uses: p.uses,
  howTo: p.howTo,
  precautions: p.precautions,
  hue: p.hue,
  specs: p.specs ?? null,
  notes: p.notes ?? null,
    sizeCm: p.sizeCm ?? null,
  ...(p.id === 'cor' ? { info: { ...KARDENSA_INFO.names.ficticio, formula: KARDENSA_INFO.formula, badges: KARDENSA_INFO.badges, sample: KARDENSA_INFO.sample, cards: vitrinaCards('ficticio') } } : {}),
  ...(p.id === 'pan' ? { info: { ...PANCRIVA_INFO.names.ficticio, formula: PANCRIVA_INFO.formula, badges: PANCRIVA_INFO.badges.slice(0, 2), sample: 'Producto de venta libre', cards: panCards() } } : {}),
  ...(p.id === 'tea'
    ? { info: { ...LUBRAVIS_INFO.names.ficticio, formula: `Solución oftálmica · ${LUBRAVIS_INFO.activeName.toLowerCase()} 5 mg/mL`, badges: ['Solución oftálmica', '1 frasco · 3 mL'], sample: 'Muestra médica · prohibida su venta', tables: ['composicion', 'indicacion'], cards: teaCards() } }
    : {}),
  ...(p.id === 'def'
    ? { info: { ...SOLDEVA_INFO.names.ficticio, formula: `Vitamina D3 7000 U.I. · cápsula blanda de gelatina`, badges: ['Vitamina D3', '1 cápsula blanda'], sample: 'Muestra médica · prohibida su venta', tables: ['composicion', 'indicacion'], cards: defCards() } }
    : {}),
  ...(p.id === 'vit'
    ? { info: { ...FLORIVA_INFO.names.ficticio, formula: FLORIVA_INFO.tagline.replace(':', '') + ' Biotina + Ácido Pantoténico + Nicotinamida + Zinc + Cobre + Selenio + Riboflavina + Piridoxina', badges: ['Suplemento alimenticio', '5 cápsulas blandas'], sample: 'Muestra gratuita', tables: ['composicion', 'indicacion'], cards: vitCards() } }
    : {}),
}));
mkdirSync(new URL('../fichas/', import.meta.url), { recursive: true });
writeFileSync(new URL('../fichas/products.json', import.meta.url), JSON.stringify(fichas, null, 2));
console.log(`${fichas.length} fichas`);
