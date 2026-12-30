// Internal-link map: which articles and services each page should point to.
// Keeping this in one place makes it easy to adjust the site's linking structure.

// Articles worth reading for each service page.
export const serviceReading = {
  'custom-website': [
    'custom-website-vs-website-builder',
    'how-to-choose-a-web-design-agency',
    'core-web-vitals-for-small-business-websites',
  ],
  wordpress: [
    'wordpress-vs-shopify',
    'custom-website-vs-website-builder',
    'core-web-vitals-for-small-business-websites',
  ],
  'landing-page': [
    'core-web-vitals-for-small-business-websites',
    'seo-friendly-blog-for-today',
    'website-design-vs-seo',
  ],
  shopify: ['wordpress-vs-shopify', 'core-web-vitals-for-small-business-websites', 'website-design-vs-seo'],
  'ui-ux': ['website-design-vs-seo', 'how-to-choose-a-web-design-agency', 'what-is-a-brand-identity'],
  'graphic-design': ['what-is-a-brand-identity', 'how-to-choose-a-web-design-agency', 'website-design-vs-seo'],
  'brand-identity': ['what-is-a-brand-identity', 'how-to-choose-a-web-design-agency', 'website-design-vs-seo'],
  seo: ['local-seo-for-small-businesses', 'seo-friendly-blog-for-today', 'website-redesign-without-losing-seo'],
  'social-media': ['what-is-a-brand-identity', 'seo-friendly-blog-for-today', 'local-seo-for-small-businesses'],
  'performance-marketing': [
    'core-web-vitals-for-small-business-websites',
    'seo-friendly-blog-for-today',
    'website-design-vs-seo',
  ],
};

// Services that are often combined with each service, with the reason shown on the page.
export const relatedServices = {
  'custom-website': [
    ['ui-ux', 'Plan the screens before the build'],
    ['seo', 'Help people find the new site'],
    ['brand-identity', 'Give the site a consistent look'],
  ],
  wordpress: [
    ['seo', 'Help people find your pages'],
    ['ui-ux', 'Improve layout and navigation'],
    ['graphic-design', 'Add original visuals to your content'],
  ],
  'landing-page': [
    ['performance-marketing', 'Send the right visitors to the page'],
    ['ui-ux', 'Make the next step obvious'],
    ['graphic-design', 'Match the page to your ads'],
  ],
  shopify: [
    ['performance-marketing', 'Bring shoppers to the store'],
    ['seo', 'Get products and collections found'],
    ['brand-identity', 'Make the store recognisable'],
  ],
  'ui-ux': [
    ['custom-website', 'Turn the design into a working site'],
    ['wordpress', 'Build it so your team can edit it'],
    ['brand-identity', 'Set the style the screens follow'],
  ],
  'graphic-design': [
    ['brand-identity', 'Set the rules every design follows'],
    ['social-media', 'Put the designs in front of people'],
    ['landing-page', 'Carry the campaign onto the web'],
  ],
  'brand-identity': [
    ['custom-website', 'Bring the identity online'],
    ['graphic-design', 'Apply it to everyday materials'],
    ['social-media', 'Keep every post on brand'],
  ],
  seo: [
    ['custom-website', 'Fix structure and speed at the source'],
    ['wordpress', 'Publish and update pages easily'],
    ['performance-marketing', 'Get visits while rankings build'],
  ],
  'social-media': [
    ['graphic-design', 'Give posts a consistent look'],
    ['performance-marketing', 'Reach people beyond your followers'],
    ['brand-identity', 'Settle the look and tone first'],
  ],
  'performance-marketing': [
    ['landing-page', 'Give each campaign its own page'],
    ['graphic-design', 'Create the ad visuals'],
    ['seo', 'Build traffic that is not paid for'],
  ],
};

// Services to suggest at the end of each article.
export const articleServices = {
  'chatgpt-ads-in-india': ['performance-marketing', 'landing-page', 'seo'],
  'is-your-business-invisible-on-chatgpt': ['seo', 'custom-website', 'social-media'],
  'what-is-a-brand-identity': ['brand-identity', 'graphic-design', 'ui-ux'],
  'how-to-choose-a-web-design-agency': ['custom-website', 'wordpress', 'ui-ux'],
  'core-web-vitals-for-small-business-websites': ['custom-website', 'wordpress', 'seo'],
  'local-seo-for-small-businesses': ['seo', 'performance-marketing', 'custom-website'],
  'seo-friendly-blog-for-today': ['seo', 'custom-website', 'social-media'],
  'website-redesign-without-losing-seo': ['custom-website', 'wordpress', 'seo'],
  'website-design-vs-seo': ['custom-website', 'ui-ux', 'seo'],
  'custom-website-vs-website-builder': ['custom-website', 'wordpress', 'ui-ux'],
  'wordpress-vs-shopify': ['wordpress', 'shopify', 'custom-website'],
};
