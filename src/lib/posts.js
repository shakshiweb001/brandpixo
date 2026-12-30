// The words set in the serif accent in each article title.
const accents = {
  'chatgpt-ads-in-india': 'Cost, Setup',
  'is-your-business-invisible-on-chatgpt': 'Invisible',
  'what-is-a-brand-identity': 'Brand Identity?',
  'how-to-choose-a-web-design-agency': '10 Questions',
  'core-web-vitals-for-small-business-websites': 'What to Fix First',
  'local-seo-for-small-businesses': 'Nearby Searches',
  'seo-friendly-blog-for-today': 'SEO-Friendly',
  'website-redesign-without-losing-seo': 'Without Losing',
  'website-design-vs-seo': 'Needs Both',
  'custom-website-vs-website-builder': 'Better Choice',
  'wordpress-vs-shopify': 'Which Platform',
};
export const accentTitle = ({ slug, title }) =>
  accents[slug] ? title.replace(accents[slug], `*${accents[slug]}*`) : title;

// The photos in public/blog/photos exist in two sizes: name.webp (1600 px) and name-s.webp (800 px).
export const sized = (url, width) =>
  url.startsWith('/blog/photos/') && width <= 800 ? url.replace('.webp', '-s.webp') : url;

// 'December 23, 2026' -> 'Dec 23, 2026'
export const shortDate = (date) => date.replace(/^([A-Z][a-z]{2})[a-z]+/, '$1');

export const author = { name: 'Manjeet Kumar', initials: 'MK' };
