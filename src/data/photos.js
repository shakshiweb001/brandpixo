// The photos used on the site: where each one comes from and the text for people who cannot see it.
// They are free stock photos (Unsplash and Pexels licences), not pictures of BrandPixo's own office or team.
// To use your own: save it as art/originals/<name>.jpg, change the entry here and run `node art/photos.mjs`.
const unsplash = (id, by, alt) => ({
  from: 'Unsplash',
  by,
  alt,
  url: `https://images.unsplash.com/photo-${id}?auto=format&fit=max&w=2400&q=85&fm=jpg`,
});
const pexels = (id, alt) => ({
  from: 'Pexels',
  alt,
  page: `https://www.pexels.com/photo/${id}/`,
  url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`,
});

export const photos = {
  hero: unsplash(
    '1758876203026-99a024dc43b9',
    'Vitaly Gariev',
    'Two people planning a website together at a laptop, with project notes on the wall behind them',
  ),
  studioDesk: unsplash(
    '1499951360447-b19be8fe80f5',
    'Domenico Loia',
    'Bright desk with a laptop and monitor showing website pages',
  ),
  studioColours: unsplash('1717079556888-c23cb91b450f', 'Andy Brown', 'Colour swatches and pens on a designer’s desk'),
  aboutPlanning: unsplash(
    '1587440871875-191322ee64b0',
    'UX Indonesia',
    'Several people sketching website layouts together on paper',
  ),
  aboutNotes: unsplash(
    '1620325867502-221cfb5faa5f',
    'Brands&People',
    'Hands arranging project notes on a planning sheet',
  ),
  'custom-website': unsplash(
    '1618477388954-7852f32655ec',
    'Nubelson Fernandes',
    'Developer writing website code on a laptop',
  ),
  wordpress: unsplash('1515378791036-0648a3ef77b2', 'Christin Hume', 'Person in a yellow sweater writing on a laptop'),
  'landing-page': unsplash(
    '1581291518857-4e27b48ff24e',
    'Kelly Sikkema',
    'Hand sketching page layouts on paper with user goals noted beside them',
  ),
  shopify: unsplash(
    '1770013413878-2530e2c3d82b',
    'Rifki Kurniawan',
    'Online seller checking an order on their phone beside packed boxes',
  ),
  'ui-ux': unsplash('1576153192396-180ecef2a715', 'Amélie Mourichon', 'Hand sketching app screens on paper'),
  'graphic-design': unsplash(
    '1572044162444-ad60f128bdea',
    'Theme Photos',
    'Designer working with a drawing tablet, laptop and colour charts',
  ),
  'brand-identity': unsplash('1716471330463-f475b00f0506', 'Andy Brown', 'Logo sketches and colour samples on a desk'),
  seo: unsplash(
    '1663090892982-56ba0bdc2319',
    'sarah b',
    'Laptop open on the Google search page, with a phone beside the keyboard',
  ),
  'social-media': unsplash(
    '1759393852314-59dc00faeed3',
    'Afffect',
    'Phone on a tripod recording a woman for a social media video',
  ),
  'performance-marketing': unsplash(
    '1711097383282-28097ae16b1d',
    'Jakub Żerdzicki',
    'Person reviewing printed charts beside a laptop',
  ),
  parcel: pexels(7857523, 'Hands packing an order into a cardboard box'),
  city: pexels(37833897, 'City seen from above, with towers between low houses'),
  market: pexels(30319869, 'Busy market street in New Delhi'),
  'open-sign': pexels(19418844, 'Sign on a shop door that says: Come in, we’re open'),
  phone: pexels(36316397, 'Hand holding up a phone in a café'),
  cafe: pexels(4940753, 'Café with wooden tables beside a large window'),
  clay: pexels(14341977, 'Two handmade clay cups on a table'),
  skyline: pexels(31684126, 'Residential towers in Mumbai at dusk'),
};
