// Industry landing pages: /industries/:slug. `pages` and `mistakes` are the planning advice on each page, `serviceIds` link to servicesData keys.
export const industries = {
  healthcare: {
    slug: 'healthcare',
    name: 'Healthcare',
    short: 'Clear, reassuring websites for clinics, practices and aesthetic providers.',
    metaTitle: 'Healthcare Website Design | BrandPixo',
    metaDescription:
      'Website design and SEO for clinics, specialist practices and aesthetic providers. Clear, trustworthy websites that make it easy to book a consultation.',
    heading: 'Healthcare website design that builds trust',
    intro:
      'Patients want clarity before they get in touch. We design healthcare websites that explain treatments plainly, show credibility early and make booking a consultation feel simple.',
    points: [
      [
        'Calm, accessible layouts',
        'Readable typography, strong contrast and simple navigation so every patient and family can find what they need.',
      ],
      [
        'Treatment and service pages',
        'Dedicated pages that explain each service, answer common questions and support local search.',
      ],
      ['Clear enquiry paths', 'Consultation prompts, phone and WhatsApp links placed where visitors are ready to act.'],
    ],
    pagesHeading: 'Pages a healthcare website needs',
    pages: [
      ['Home page', 'Says what you treat, who you see and how to book, all before the visitor has to scroll.'],
      [
        'A page for each treatment',
        'Explains who the treatment is for, what happens at the visit and how to prepare. Separate pages also match what patients search for.',
      ],
      [
        'Doctors and team',
        'Names, photos, qualifications, registration details and languages spoken, so patients know who they will meet.',
      ],
      [
        'Booking and contact',
        'A short form, a tap-to-call number, WhatsApp, opening hours and directions. Leave medical details for the consultation.',
      ],
      [
        'Fees and insurance',
        'Consultation fees or a clear “ask us” route, plus accepted insurers. It answers a question many patients are shy to ask.',
      ],
      [
        'Patient questions',
        'Plain answers on parking, reports to bring, follow-ups and cancellations, which also saves your front desk time.',
      ],
    ],
    mistakes: [
      'Every treatment squeezed into one long page.',
      'Medical terms with no plain-language explanation.',
      'A phone number that cannot be tapped on a mobile.',
      'No names or photos of the people providing care.',
    ],
    serviceIds: ['custom-website', 'seo', 'ui-ux'],
  },
  education: {
    slug: 'education',
    name: 'Education',
    short: 'Expressive websites that make programmes and admissions easy to understand.',
    metaTitle: 'Education Website Design | BrandPixo',
    metaDescription:
      'Website design for schools, academies and training providers. Programme pages and admissions journeys that help families and students take the next step.',
    heading: 'Education website design for schools and academies',
    intro:
      'Families compare several schools before they enquire. We create education websites that show your culture, explain your programmes and guide visitors toward admissions.',
    points: [
      [
        'Programme-first structure',
        'Courses, age groups and pathways organised so visitors reach the right information quickly.',
      ],
      [
        'Admissions-focused journeys',
        'Prominent enquiry, visit and application prompts that reduce friction for parents and students.',
      ],
      [
        'Content you can update',
        'Flexible pages for events, news and announcements that your team can manage themselves.',
      ],
    ],
    pagesHeading: 'Pages an education website needs',
    pages: [
      ['Home page', 'Shows who you teach, what makes the school different and how to arrange a visit.'],
      [
        'A page for each programme',
        'Age group, timings, curriculum, class size and outcomes, laid out the same way so families can compare.',
      ],
      ['Admissions', 'Dates, documents, eligibility and steps in order, with an enquiry form on the same page.'],
      ['Fees', 'A fee structure or a simple way to request one, including what is and is not covered.'],
      [
        'Teachers and campus',
        'Real photos of staff, classrooms and activities, because families want to picture their child there.',
      ],
      ['News and events', 'A section your own team can update with notices, term dates and results.'],
    ],
    mistakes: [
      'Admission steps available only as a PDF download.',
      'Last year’s dates still on the home page.',
      'Stock photos in place of the real campus.',
      'An enquiry form that asks for too much before the first conversation.',
    ],
    serviceIds: ['custom-website', 'wordpress', 'seo'],
  },
  'home-services': {
    slug: 'home-services',
    name: 'Home services',
    short: 'Fast, mobile-first websites that turn local searches into booked jobs.',
    metaTitle: 'Home Services Website Design | BrandPixo',
    metaDescription:
      'Website design and local SEO for home service businesses. Mobile-first sites with clear service pages and booking prompts that turn searches into jobs.',
    heading: 'Website design for home service businesses',
    intro:
      'Most home service customers search on their phone and call the first business that looks reliable. We build fast, clear websites that earn that call.',
    points: [
      [
        'Mobile-first and fast',
        'Pages that load quickly on any connection, with tap-to-call and quote buttons always within reach.',
      ],
      [
        'Local SEO foundations',
        'Service and area pages structured to help you appear for the searches your customers actually make.',
      ],
      [
        'Proof of reliability',
        'Space for reviews, guarantees and real project photos that reassure visitors before they book.',
      ],
    ],
    pagesHeading: 'Pages a home service website needs',
    pages: [
      ['Home page', 'Names the service and the area you cover, with call and quote buttons visible straight away.'],
      ['A page for each service', 'What is included, what is not, how long it takes and what affects the price.'],
      [
        'Areas you serve',
        'Useful details for each area, such as response times and local jobs, not the same text with the town name swapped.',
      ],
      ['Quote request', 'A short form with the option to send photos, so you can price the job sooner.'],
      [
        'Reviews and guarantees',
        'Genuine customer reviews, licences, insurance and what happens if something goes wrong.',
      ],
      ['Common questions', 'Payment methods, call-out charges, preparation and emergency hours.'],
    ],
    mistakes: [
      'No mention of the area covered until the contact page.',
      'Call buttons that disappear once the visitor scrolls.',
      'Large photos that load slowly on mobile data.',
      'Copied area pages that say nothing specific.',
    ],
    serviceIds: ['landing-page', 'seo', 'custom-website'],
  },
  ecommerce: {
    slug: 'ecommerce',
    name: 'E-commerce',
    short: 'Storefronts designed to turn product discovery into confident purchases.',
    metaTitle: 'E-commerce Website Design | BrandPixo',
    metaDescription:
      'E-commerce website design and Shopify development for growing brands. Storefronts that present products clearly and make checkout feel effortless.',
    heading: 'E-commerce website design that helps products sell',
    intro:
      'A good online store makes products easy to find, easy to trust and easy to buy. We design and build storefronts around how your customers actually shop.',
    points: [
      ['Product-led design', 'Collection pages, product detail layouts and imagery that show your range at its best.'],
      ['Shopify and custom builds', 'The right platform for your catalogue, budget and plans for growth.'],
      ['Checkout confidence', 'Clear delivery, returns and payment information that removes doubt at the final step.'],
    ],
    pagesHeading: 'Pages an online store needs',
    pages: [
      [
        'Home page',
        'Leads visitors to your main collections and best sellers instead of explaining the brand at length.',
      ],
      [
        'Collection pages',
        'Clear names, useful filters and a short introduction that helps shoppers and search engines.',
      ],
      [
        'Product pages',
        'Several photos, size and material details, price, stock, delivery time and returns near the buy button.',
      ],
      [
        'Cart and checkout',
        'The full cost shown early, guest checkout and the payment methods your customers already use.',
      ],
      [
        'Delivery and returns',
        'Costs, timescales and the returns process in plain language, linked from every product.',
      ],
      [
        'Help and contact',
        'Order questions, WhatsApp or email support and a real business name and address where required.',
      ],
    ],
    mistakes: [
      'Delivery charges revealed only at the last step.',
      'Product descriptions copied from the supplier.',
      'Filters that are hard to use on a phone.',
      'Too many pop-ups before the first product.',
    ],
    serviceIds: ['shopify', 'ui-ux', 'performance-marketing'],
  },
};
export const industryList = Object.values(industries);
