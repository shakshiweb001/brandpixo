import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import { blogPosts, getBlogPost } from '../data/blogPosts';
import { homeFaqs } from '../data/homeFaqs';
import { siteInfo, socialProfiles } from '../data/siteInfo';
import { industries } from '../data/industriesData';
import { altOf, getWork, work } from '../data/work';
import { plain } from '../lib/text';

const SITE_NAME = 'BrandPixo';
const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://brandpixo.com').replace(/\/$/, '');
// Pictures shown when a page is shared, made by art/share.mjs.
const SHARE_IMAGE = `${SITE_URL}/share/home.jpg`;
const LOGO = `${SITE_URL}/logo.png`;
const EMAIL = 'hello@brandpixo.com';
const PHONE = '+91-78079-10801';
// Markets BrandPixo serves; used in Organization and Service schema.
const SERVICE_COUNTRIES = [
  ['India', 'IN'],
  ['United Kingdom', 'GB'],
  ['United States', 'US'],
  ['Canada', 'CA'],
  ['Australia', 'AU'],
  ['United Arab Emirates', 'AE'],
];
const AREA_SERVED = SERVICE_COUNTRIES.map(([name]) => ({ '@type': 'Country', name }));

const staticMeta = {
  '/': {
    title: 'Website Design & WordPress Development Agency | BrandPixo',
    description:
      'BrandPixo creates strategic websites, WordPress builds and brand identities for growing businesses in India and worldwide. Discuss your project.',
  },
  '/about': {
    title: 'About BrandPixo | Web Design & Branding Studio',
    description:
      'Meet BrandPixo, a web design and branding studio combining strategy, design, development and SEO to help ambitious businesses grow.',
  },
  '/work': {
    title: 'Website Design Portfolio | BrandPixo',
    description:
      'See websites BrandPixo designed for healthcare, education, finance and home service businesses, plus online store and app design concepts.',
  },
  '/services': {
    title: 'Web Design, Branding & SEO Services | BrandPixo',
    description:
      'Explore BrandPixo services: custom websites, WordPress, Shopify, UI/UX, branding, SEO, social media and performance marketing.',
  },
  '/blog': {
    title: 'Web Design & SEO Blog | BrandPixo',
    description:
      'Read BrandPixo insights on SEO, branding, conversion, website design and digital marketing strategy for growing businesses.',
  },
  '/contact': {
    title: 'Contact BrandPixo | Get a Website Quote',
    description:
      'Tell BrandPixo about your website, branding or SEO project. Send an enquiry or message us on WhatsApp and we will suggest the next step.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | BrandPixo',
    description:
      'Read how BrandPixo collects, uses and protects information submitted through our website and project enquiry forms.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | BrandPixo',
    description:
      'Read the terms governing use of the BrandPixo website, its content, service enquiries and intellectual property.',
  },
};

const truncate = (value, max) => (value.length <= max ? value : `${value.slice(0, max - 1).trimEnd()}…`);
const titleWithBrand = (value) => truncate(`${value} | BrandPixo`, 59);
const cleanPath = (pathname) => (pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname);
const articleWordCount = (post) =>
  [
    post.title,
    post.intro,
    ...post.sections.flatMap((section) => [
      section.title,
      ...(section.paragraphs || []),
      ...(section.list || []),
      section.closing || '',
      ...(section.blocks || []).flatMap((block) => [
        block.heading || '',
        block.text || '',
        ...(block.list || []),
        ...(block.steps || []).flatMap((step) => [step.title, step.text]),
      ]),
      ...(section.faqs || []).flatMap((item) => [item.q, item.a]),
    ]),
  ]
    .join(' ')
    .trim()
    .split(/\s+/).length;

const routeDetails = (pathname) => {
  if (pathname.startsWith('/services/')) {
    const id = pathname.slice('/services/'.length);
    const service = servicesData[id];
    if (service)
      return {
        title: service.metaTitle || titleWithBrand(`${service.title} Services`),
        description:
          service.metaDescription ||
          truncate(
            `${service.tagline} BrandPixo provides professional ${service.title.toLowerCase()} for ambitious businesses across India.`,
            155,
          ),
        image: `/share/${id}.jpg`,
        type: 'website',
        service,
        breadcrumbs: [
          ['Home', '/'],
          ['Services', '/services'],
          [service.title, pathname],
        ],
      };
  }

  if (pathname.startsWith('/work/')) {
    const project = getWork(pathname.slice('/work/'.length));
    if (project) {
      const what = { 'Online stores': 'Online Store Design', Apps: 'App Design' }[project.drawer] || 'Website Design';
      return {
        title: titleWithBrand(`${project.name} ${what}`),
        description: truncate(`${plain(project.head)} ${project.line} See the design by BrandPixo.`, 160),
        image: `/share/work-${project.slug}.jpg`,
        imageAlt: altOf(project),
        type: 'website',
        project,
        breadcrumbs: [
          ['Home', '/'],
          ['Work', '/work'],
          [project.name, pathname],
        ],
      };
    }
  }

  if (pathname.startsWith('/industries/')) {
    const industry = industries[pathname.slice('/industries/'.length)];
    if (industry)
      return {
        title: industry.metaTitle,
        description: industry.metaDescription,
        image: `/share/${industry.slug}.jpg`,
        type: 'website',
        breadcrumbs: [
          ['Home', '/'],
          [industry.name, pathname],
        ],
      };
  }

  if (pathname.startsWith('/blog/')) {
    const post = getBlogPost(pathname.slice('/blog/'.length));
    if (post)
      return {
        title: post.metaTitle || titleWithBrand(post.title),
        description: post.metaDescription || truncate(post.excerpt, 155),
        image: `/share/blog-${post.slug}.jpg`,
        type: 'article',
        post,
        breadcrumbs: [
          ['Home', '/'],
          ['Blog', '/blog'],
          [post.title, pathname],
        ],
      };
  }

  if (staticMeta[pathname]) {
    const labels = {
      '/about': 'About',
      '/work': 'Work',
      '/services': 'Services',
      '/blog': 'Blog',
      '/contact': 'Contact',
      '/privacy-policy': 'Privacy Policy',
      '/terms-and-conditions': 'Terms and Conditions',
    };
    return {
      ...staticMeta[pathname],
      image: SHARE_IMAGE,
      type: 'website',
      breadcrumbs:
        pathname === '/'
          ? []
          : [
              ['Home', '/'],
              [labels[pathname], pathname],
            ],
    };
  }

  return {
    title: 'Page Not Found | BrandPixo',
    description:
      'The requested BrandPixo page could not be found. Explore our digital marketing, branding and professional website services.',
    image: SHARE_IMAGE,
    type: 'website',
    noindex: true,
    breadcrumbs: [
      ['Home', '/'],
      ['Page not found', pathname],
    ],
  };
};

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

export default function SEO() {
  // Pre-rendered pages ship their own copy of the SEO tags (marked data-prerendered) so crawlers
  // see them without running JS. Once the app has rendered its own tags, drop the static copies.
  useEffect(() => {
    document.head.querySelectorAll('[data-prerendered]').forEach((node) => node.remove());
  }, []);

  const location = useLocation();
  const pathname = cleanPath(location.pathname.toLowerCase());
  const meta = routeDetails(pathname);
  // Home canonical keeps its trailing slash so it matches the sitemap exactly.
  const canonical = `${SITE_URL}${pathname}`;
  const socialImage = meta.image?.startsWith('/') ? `${SITE_URL}${meta.image}` : meta.image || SHARE_IMAGE;

  const organization = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Brand Pixo',
    description:
      'Branding, web design and digital marketing agency offering brand identity, website development, SEO, social media marketing and performance campaigns.',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: LOGO, width: 2000, height: 2000 },
    image: SHARE_IMAGE,
    sameAs: Object.values(socialProfiles),
    email: EMAIL,
    telephone: PHONE,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: EMAIL,
        telephone: PHONE,
        areaServed: SERVICE_COUNTRIES.map(([, code]) => code),
        availableLanguage: 'English',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      ...(siteInfo.address.street && { streetAddress: siteInfo.address.street }),
      ...(siteInfo.address.locality && { addressLocality: siteInfo.address.locality }),
      ...(siteInfo.address.region && { addressRegion: siteInfo.address.region }),
      ...(siteInfo.address.postalCode && { postalCode: siteInfo.address.postalCode }),
      addressCountry: 'IN',
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: 'Brand Pixo',
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const pageSchema = meta.post
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: meta.post.title,
        description: meta.description,
        image: socialImage,
        datePublished: meta.post.datePublished,
        dateModified: meta.post.dateModified || meta.post.datePublished,
        keywords: meta.post.focusKeyword,
        articleSection: meta.post.category,
        wordCount: articleWordCount(meta.post),
        inLanguage: 'en-IN',
        url: canonical,
        isAccessibleForFree: true,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        author: { '@type': 'Person', name: 'Manjeet Kumar', url: SITE_URL },
        publisher: { '@id': `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
      }
    : meta.service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: meta.service.title,
          description: meta.description,
          serviceType: meta.service.category,
          areaServed: AREA_SERVED,
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonical,
        }
      : meta.project
        ? {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${meta.project.name}: ${plain(meta.project.head)}`,
            description: meta.project.intro,
            image: socialImage,
            genre: meta.project.category,
            ...(meta.project.year && { dateCreated: meta.project.year }),
            url: canonical,
            inLanguage: 'en-IN',
            creator: { '@id': `${SITE_URL}/#organization` },
            isPartOf: { '@id': `${SITE_URL}/#website` },
          }
        : {
            '@context': 'https://schema.org',
            '@type':
              {
                '/about': 'AboutPage',
                '/work': 'CollectionPage',
                '/contact': 'ContactPage',
                '/services': 'CollectionPage',
                '/blog': 'CollectionPage',
              }[pathname] || 'WebPage',
            name: meta.title,
            description: meta.description,
            url: canonical,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
            ...(pathname === '/work' && {
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: work.map((item, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: item.name,
                  url: `${SITE_URL}/work/${item.slug}`,
                })),
              },
            }),
          };

  const allServicesSchema =
    pathname === '/services'
      ? {
          '@context': 'https://schema.org',
          '@graph': Object.entries(servicesData).map(([id, service]) => ({
            '@type': 'Service',
            '@id': `${SITE_URL}/services/${id}#service`,
            name: service.title,
            description: service.aboutText,
            serviceType: service.category,
            areaServed: AREA_SERVED,
            provider: { '@id': `${SITE_URL}/#organization` },
            url: `${SITE_URL}/services/${id}`,
          })),
        }
      : null;

  const blogCollectionSchema =
    pathname === '/blog'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'BrandPixo Journal',
          url: `${SITE_URL}/blog`,
          publisher: { '@id': `${SITE_URL}/#organization` },
          blogPost: blogPosts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${SITE_URL}/blog/${post.slug}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified || post.datePublished,
            image: post.image.startsWith('/') ? `${SITE_URL}${post.image}` : post.image,
          })),
        }
      : null;

  const faqSchema =
    pathname === '/'
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: homeFaqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null;

  const serviceFaqSchema = meta.service?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: meta.service.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  const articleFaqSchema = meta.post?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: meta.post.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="robots" content={meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <meta name="author" content={SITE_NAME} />
      <link rel="canonical" href={canonical} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={socialImage} />
      {!meta.post && <meta property="og:image:width" content="1200" />}
      {!meta.post && <meta property="og:image:height" content="630" />}
      <meta
        property="og:image:alt"
        content={meta.post?.imageAlt || meta.imageAlt || 'BrandPixo digital marketing and branding agency'}
      />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={meta.type} />
      <meta property="og:locale" content="en_IN" />
      {meta.post?.datePublished && <meta property="article:published_time" content={meta.post.datePublished} />}
      {meta.post?.dateModified && <meta property="article:modified_time" content={meta.post.dateModified} />}
      {meta.post?.category && <meta property="article:section" content={meta.post.category} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={socialImage} />
      <meta
        name="twitter:image:alt"
        content={meta.post?.imageAlt || meta.imageAlt || 'BrandPixo digital marketing and branding agency'}
      />

      {pathname === '/' && <script type="application/ld+json">{JSON.stringify(organization)}</script>}
      {pathname === '/' && <script type="application/ld+json">{JSON.stringify(website)}</script>}
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
      {meta.breadcrumbs.length > 0 && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(meta.breadcrumbs))}</script>
      )}
      {allServicesSchema && <script type="application/ld+json">{JSON.stringify(allServicesSchema)}</script>}
      {blogCollectionSchema && <script type="application/ld+json">{JSON.stringify(blogCollectionSchema)}</script>}
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      {serviceFaqSchema && <script type="application/ld+json">{JSON.stringify(serviceFaqSchema)}</script>}
      {articleFaqSchema && <script type="application/ld+json">{JSON.stringify(articleFaqSchema)}</script>}
    </Helmet>
  );
}
