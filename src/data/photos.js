// Photos used on the site, kept in one place so they are easy to swap for your own.
// All are from Unsplash under its free licence; `by` is the photographer.
export const photos = {
  hero: { id: 'photo-1758876203026-99a024dc43b9', by: 'Vitaly Gariev', alt: 'Two people planning a website together at a laptop, with project notes on the wall behind them' },
  studioDesk: { id: 'photo-1499951360447-b19be8fe80f5', by: 'Domenico Loia', alt: 'Bright desk with a laptop and monitor showing website pages' },
  studioColours: { id: 'photo-1717079556888-c23cb91b450f', by: 'Andy Brown', alt: 'Colour swatches and pens on a designer’s desk' },
  aboutPlanning: { id: 'photo-1587440871875-191322ee64b0', by: 'UX Indonesia', alt: 'Several people sketching website layouts together on paper' },
  aboutNotes: { id: 'photo-1620325867502-221cfb5faa5f', by: 'Brands&People', alt: 'Hands arranging project notes on a planning sheet' },
  'custom-website': { id: 'photo-1618477388954-7852f32655ec', by: 'Nubelson Fernandes', alt: 'Developer writing website code on a laptop' },
  wordpress: { id: 'photo-1515378791036-0648a3ef77b2', by: 'Christin Hume', alt: 'Person in a yellow sweater writing on a laptop' },
  'landing-page': { id: 'photo-1547658719-da2b51169166', by: 'Daniel Korpai', alt: 'Monitor, tablet and phone showing a page design and its code' },
  shopify: { id: 'photo-1770013413878-2530e2c3d82b', by: 'Rifki Kurniawan', alt: 'Online seller checking an order on her phone beside packed boxes' },
  'ui-ux': { id: 'photo-1576153192396-180ecef2a715', by: 'Amélie Mourichon', alt: 'Hand sketching app screens on paper' },
  'graphic-design': { id: 'photo-1572044162444-ad60f128bdea', by: 'Theme Photos', alt: 'Designer working with a drawing tablet, laptop and colour charts' },
  'brand-identity': { id: 'photo-1716471330463-f475b00f0506', by: 'Andy Brown', alt: 'Logo sketches and colour samples on a desk' },
  seo: { id: 'photo-1726066012699-1c843dad5fd8', by: 'SumUp', alt: 'Laptop open on the Google search page' },
  'social-media': { id: 'photo-1759215524472-1b0686fdbd87', by: 'Swello', alt: 'Hands scrolling a social media profile on a phone' },
  'performance-marketing': { id: 'photo-1711097383282-28097ae16b1d', by: 'Jakub Żerdzicki', alt: 'Person reviewing printed charts beside a laptop' }
};

export const photoUrl = (id, width, height) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=78`;
