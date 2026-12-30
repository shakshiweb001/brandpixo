// Navigation, contact details and short labels used in several places.
import { servicesData } from './servicesData';
import { industryList } from './industriesData';

export const contact = {
  email: 'hello@brandpixo.com',
  phone: '+91 78079 10801',
  whatsapp: 'https://wa.me/917807910801',
  instagram: 'https://www.instagram.com/brandpixo/',
};

export const pages = [
  { to: '/', label: 'Home', aside: 'start here.' },
  { to: '/work', label: 'Work', aside: 'see what we made.' },
  { to: '/services', label: 'Services', aside: 'ten ways to grow.' },
  { to: '/about', label: 'About', aside: 'who we are.' },
  { to: '/blog', label: 'Blog', aside: 'useful reads.' },
  { to: '/contact', label: 'Contact', aside: 'say hello.' },
];

// Short names for the ten service pages, in the order they appear on the wheel.
const names = {
  'custom-website': 'Custom websites',
  seo: 'SEO',
  'brand-identity': 'Brand identity',
  shopify: 'Shopify stores',
  'ui-ux': 'UI/UX design',
  wordpress: 'WordPress',
  'social-media': 'Social media',
  'landing-page': 'Landing pages',
  'graphic-design': 'Graphic design',
  'performance-marketing': 'Paid ads',
};
export const services = Object.entries(names).map(([id, name]) => ({
  id,
  name,
  to: `/services/${id}`,
  category: servicesData[id].category,
  line: servicesData[id].tagline,
}));

export const mainServices = [
  { to: '/services/custom-website', label: 'Web design' },
  { to: '/services/shopify', label: 'Online stores' },
  { to: '/services/brand-identity', label: 'Branding' },
  { to: '/services/seo', label: 'SEO' },
  { to: '/services/performance-marketing', label: 'Ads & marketing' },
];
export const industryLinks = industryList.map(({ slug, name }) => ({ to: `/industries/${slug}`, label: name }));
export const countries = ['India', 'UK', 'USA', 'Canada', 'Australia', 'UAE'];

// Shown on the About and Contact pages.
export const places = [
  {
    name: 'India',
    tag: 'Home base · Indian time',
    text: 'Our core team works from India. Reach us on WhatsApp, by email or on a call.',
  },
  {
    name: 'Worldwide',
    tag: 'Remote projects',
    text: 'We also work remotely with clients in the UK, the USA, Canada, Australia and the UAE.',
  },
];
