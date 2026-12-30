// Every project shown on the site: the home page wheel, /work, /work/<slug> and the service pages.
//
// To add a project: put three pictures in public/work (<slug>.webp 900x540, <slug>-wide.webp 16:10 and
// <slug>-full.webp with the whole page), then add an entry here. To take one down, delete its entry
// and its slug from the lists at the end of this file.
//
//   kind     'client' for a real client website, 'concept' for a design we made to explore an idea
//   drawer   the tab it is filed under on /work
//   address  the text in the browser bar
//   link     only when the live site still shows this design; `changed` when it has been redesigned since
//   full     size of the whole-page picture in pixels
export const work = [
  {
    slug: 'live-junk-free',
    name: 'Live Junk Free',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Home services',
    industry: 'home-services',
    place: 'Toronto, Canada',
    year: '2025',
    address: 'livejunkfree.ca',
    changed: true,
    line: 'Junk removal for homes and offices in the Greater Toronto Area.',
    head: 'A junk removal website that *gets straight to booking.*',
    intro:
      'People look for junk removal when they need it soon. The page opens with a call button, shows the four services next and keeps a short booking form close by.',
    part: ['Website design', 'Conversion strategy', 'Content structure'],
    built: [
      [
        'Call first',
        'The phone button sits in the header and in the opening section, so an urgent job is one tap away.',
      ],
      [
        'Four clear services',
        'Residential, commercial, demolition and cleanouts each get their own card near the top.',
      ],
      [
        'A short booking form',
        'Name, zip code, email and phone. It sits beside the promises that matter: same-day service, honest pricing and recycling.',
      ],
      [
        'What they take',
        'A list of more than 20 items, from mattresses to hot tubs, answers the usual question before the call.',
      ],
    ],
    about: [
      'Works for homes and businesses across the Greater Toronto Area.',
      'Offers junk removal, demolition and cleanouts.',
      'Same-day and next-day appointments.',
    ],
    services: ['landing-page', 'custom-website', 'seo'],
    full: [1308, 3567],
  },
  {
    slug: 'specialty-pediatric-solutions',
    name: 'Specialty Pediatric Solutions',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Healthcare',
    industry: 'healthcare',
    place: 'Arizona, USA',
    year: '2025',
    address: 'specialtypediatricsolutions.com',
    link: 'https://specialtypediatricsolutions.com/',
    line: 'Pediatric cardiology clinic with four locations in Arizona.',
    head: 'A children’s heart clinic website that *puts parents at ease.*',
    intro:
      'Parents arrive with a worry and a lot of questions. The site explains each test in plain words and keeps appointments, the patient portal and payments within easy reach.',
    part: ['UX strategy', 'Website design', 'Responsive development'],
    built: [
      ['Everyday tasks on top', 'Patient portal, video visits and payments sit in their own bar above the menu.'],
      [
        'Tests in plain words',
        'Echocardiogram, Holter monitor and stress test each get a card that says what the test does.',
      ],
      [
        'Portal and app, side by side',
        'One section shows families where to find results and messages, on the web or on a phone.',
      ],
      ['A useful appointment form', 'Families choose a doctor, a service and a date in one short form.'],
    ],
    about: [
      'Cares for infants, children and teenagers with heart conditions.',
      'Clinics in West Valley, Scottsdale, Northern Arizona and East Valley.',
      'Walk-in ECGs are welcome.',
    ],
    services: ['custom-website', 'ui-ux', 'seo'],
    full: [1308, 4996],
  },
  {
    slug: 'the-convoke',
    name: 'The Convoke',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Finance',
    place: 'Houston, USA',
    year: '2025',
    address: 'theconvoke.com',
    link: 'https://theconvoke.com/',
    line: 'Accounting, tax and payroll support for growing businesses.',
    head: 'An accounting website that *makes numbers feel simple.*',
    intro:
      'Handing over your books is a big decision. The page starts with the problems an owner already has, then shows each service with an example of what they will receive.',
    part: ['Brand expression', 'Web design', 'Platform planning'],
    built: [
      [
        'Services you can picture',
        'Accounting, tax, bookkeeping, payroll and CFO services each come with a small sample report.',
      ],
      ['The problem first', 'Four cards cover what owners worry about: money, time, team and tools.'],
      ['Calm in tax season', 'Audit support and the accuracy guarantee have a section of their own.'],
      [
        'Three steps to start',
        'A short path from the first talk to handing over the books, with a free consultation button in the header.',
      ],
    ],
    about: [
      'Handles accounting, business tax, bookkeeping, payroll and CFO services.',
      'Based in Houston, Texas.',
      'Works with real estate, e-commerce, healthcare and technology companies.',
    ],
    services: ['custom-website', 'brand-identity', 'landing-page'],
    full: [1308, 8510],
  },
  {
    slug: 'aleem-clubs',
    name: 'Alleem Clubs',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Community',
    place: 'Sharjah, UAE',
    year: '2025',
    address: 'alleemclubs.com',
    link: 'https://alleemclubs.com/',
    line: 'Eight professional and social clubs from Sharjah, UAE.',
    head: 'A community website that brings *eight clubs together.*',
    intro:
      'Alleem Clubs runs eight clubs with different members and events. The site gives them one front door, so visitors find the right club, see what is coming up and get in touch.',
    part: ['Website strategy', 'UI design', 'Membership journey'],
    built: [
      [
        'Eight clubs, one grid',
        'From Professionals to Kindness Revolution, every club has a photo card on the home page.',
      ],
      ['Events you can picture', 'The events calendar uses photos of real gatherings and guests.'],
      ['The numbers in one strip', 'Sessions, nationalities and members sit in a bold band halfway down the page.'],
      ['An easy way in', 'A contact form, phone number and email close the page, right after the partners.'],
    ],
    about: [
      'An initiative of Alleem Groups in Sharjah, UAE.',
      'Clubs for leadership, books, women, project management and more.',
      'The website is built on WordPress.',
    ],
    services: ['wordpress', 'custom-website', 'ui-ux'],
    full: [1308, 4462],
  },
  {
    slug: 'aqualyx-leeds',
    name: 'Aqualyx Leeds',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Aesthetic clinic',
    industry: 'healthcare',
    place: 'Leeds, UK',
    year: '2025',
    address: 'aqualyxleeds.com',
    changed: true,
    line: 'Aesthetic clinic for fat-dissolving treatments in Leeds.',
    head: 'A clinic website that *explains before it sells.*',
    intro:
      'Choosing an aesthetic treatment takes trust. The page explains what the treatment is, who provides it and what happens at each step, with a free consultation always one click away.',
    part: ['Aesthetic web design', 'Conversion UX', 'Content architecture'],
    built: [
      [
        'Consultation in reach',
        'The booking button appears in the header, in the opening section and again where people decide.',
      ],
      [
        'Answers in the right order',
        'What it is, why this clinic, which treatments, what happens next. The page follows the questions people ask.',
      ],
      ['The process, step by step', 'Appointment, meeting the doctor, assessment. Three short steps set expectations.'],
      [
        'Clinical details included',
        'The medical disclaimer, consent policy and clinical standards are linked in the footer.',
      ],
    ],
    about: [
      'Offers Aqualyx injections, fat freezing and radiofrequency skin tightening.',
      'Located on Tunstall Road in Leeds, England.',
      'Every treatment starts with a consultation.',
    ],
    services: ['landing-page', 'custom-website', 'seo'],
    full: [1308, 5694],
  },
  {
    slug: 'arts-academy-school',
    name: 'Arts Academy School',
    kind: 'client',
    drawer: 'Client websites',
    category: 'Education',
    industry: 'education',
    place: 'Preschool',
    year: '2025',
    address: 'Arts Academy School',
    line: 'Montessori-inspired preschool for children aged three to six.',
    head: 'A preschool website as *playful as the classroom.*',
    intro:
      'Parents want to know two things: will my child be happy here, and how do we apply? Big photos and bright shapes answer the first. An Apply now button on every class answers the second.',
    part: ['Education website', 'Information architecture', 'Responsive design'],
    built: [
      ['Classes at a glance', 'Nursery, Junior KG and Senior KG show ages, days and timings on one card each.'],
      ['Apply from any class', 'Each class card has its own Apply now button, and Book now stays in the header.'],
      ['A look inside', 'Parents can filter the photo gallery by play, classes and drawing.'],
      ['How children learn', 'Montessori-inspired learning, activities and benefits come with icons and short lines.'],
    ],
    about: [
      'Three classes: Nursery, Junior KG and Senior KG.',
      'Open Monday to Friday, 8:30 am to 1:00 pm.',
      'Learning through play, art, music and hands-on activities.',
    ],
    services: ['custom-website', 'ui-ux', 'graphic-design'],
    full: [1308, 7150],
  },
  {
    slug: 'kora-studio',
    name: 'Kora Studio',
    kind: 'concept',
    drawer: 'Online stores',
    category: 'Fashion store',
    industry: 'ecommerce',
    line: 'Online store concept for a sustainable fashion label.',
    head: 'A fashion store that *reads like a magazine.*',
    intro:
      'A storefront for a small fashion label. One big campaign photo sets the mood, and a short row of products with prices lets people start shopping right away.',
    part: ['Ecommerce design', 'Art direction', 'Customer experience'],
    built: [
      [
        'One strong picture',
        'The page opens with a single campaign photo and two links: the collection and the story.',
      ],
      ['New arrivals in a row', 'Four pieces with names, prices and a quick-add button sit right below.'],
      ['Materials explained', 'Organic and recycled fabrics get their own section, because shoppers ask about them.'],
      ['A lookbook with colour', 'One bright blue gives the page energy and leads to the lookbook.'],
    ],
    services: ['shopify', 'graphic-design', 'custom-website'],
    full: [1024, 1536],
  },
  {
    slug: 'elan-botanics',
    name: 'Élan Botanics',
    kind: 'concept',
    drawer: 'Online stores',
    category: 'Skincare store',
    industry: 'ecommerce',
    line: 'Online store concept for a plant-based skincare brand.',
    head: 'A skincare store that *helps you choose.*',
    intro:
      'Skincare shelves are crowded, and shoppers want to know what a product does. This store leads with ingredients, shows bestsellers early and offers a routine finder.',
    part: ['Ecommerce design', 'Product UX', 'Art direction'],
    built: [
      [
        'Bestsellers first',
        'Four products with a benefit line, a price and an Add to bag button follow the opening photo.',
      ],
      ['The ingredient story', 'A full section explains where the botanicals come from.'],
      ['A routine finder', 'A few simple questions lead to a routine that suits your skin.'],
      ['Room for reviews', 'Short customer quotes have a quiet section of their own near the end.'],
    ],
    services: ['shopify', 'ui-ux', 'brand-identity'],
    full: [1024, 1536],
  },
  {
    slug: 'form-house',
    name: 'Form House',
    kind: 'concept',
    drawer: 'Online stores',
    category: 'Furniture store',
    industry: 'ecommerce',
    line: 'Online store concept for furniture and home objects.',
    head: 'A furniture store with *room to breathe.*',
    intro:
      'A large catalogue can feel heavy. This store gives each piece space, groups products by room and uses short stories to show how they are made.',
    part: ['Ecommerce UX', 'Website design', 'Content direction'],
    built: [
      ['Shop by room', 'Seating, dining, bedroom and objects are the first choice after the opening photo.'],
      ['Featured pieces', 'Each product shows one clear photo, its name, its price and a quick-add button.'],
      ['How it is made', 'A section about craftsmanship explains what is behind the price.'],
      ['A journal built in', 'Articles about natural materials give the store something to share and to be found for.'],
    ],
    services: ['shopify', 'ui-ux', 'custom-website'],
    full: [1024, 1536],
  },
  {
    slug: 'pulse-habit',
    name: 'Pulse Habit',
    kind: 'concept',
    drawer: 'Apps',
    category: 'Fitness app',
    line: 'Mobile app concept for daily training.',
    head: 'A fitness app that *keeps you coming back.*',
    intro:
      'Most fitness apps show too much at once. This one keeps a single daily goal in view, lists the week’s workouts and shows progress in a simple chart.',
    part: ['Mobile app UI', 'Product UX', 'Design system'],
    built: [
      ['One goal a day', 'A ring on the first screen shows how much of today’s goal is done.'],
      ['A clear weekly plan', 'Each day has a photo, a length and a tick once it is finished.'],
      ['Start button first', 'Duration, level and Start workout come before the tips and exercises.'],
      ['Progress you can see', 'A week-by-week chart shows strength building up.'],
    ],
    services: ['ui-ux', 'graphic-design', 'brand-identity'],
    full: [1308, 872],
  },
  {
    slug: 'clover-finance',
    name: 'Clover Finance',
    kind: 'concept',
    drawer: 'Apps',
    category: 'Finance app',
    line: 'Mobile app concept for everyday money.',
    head: 'A money app that *stays calm.*',
    intro:
      'Checking your balance should not be stressful. This app shows the total first, explains spending in plain categories and keeps transfers on one screen.',
    part: ['Fintech app UI', 'Product strategy', 'Interaction design'],
    built: [
      ['Balance first', 'The total, the trend and four main actions fill the first screen.'],
      ['Spending by category', 'A ring chart and simple bars show where the month went.'],
      ['Transfers on one screen', 'From, to, amount and a note, with quick amounts to tap.'],
      ['A friendly look', 'Deep green, cream and a small clover keep the tone warm.'],
    ],
    services: ['ui-ux', 'graphic-design', 'brand-identity'],
    full: [1308, 872],
  },
  {
    slug: 'nordhaven-architecture',
    name: 'Nordhaven Architecture',
    kind: 'concept',
    drawer: 'Website concepts',
    category: 'Architecture',
    line: 'Website concept for an architecture and interiors studio.',
    head: 'A portfolio website that *lets the buildings talk.*',
    intro:
      'Architecture studios win work through pictures. This design gives the projects most of the space and keeps the words short and quiet.',
    part: ['Art direction', 'Website design', 'Portfolio strategy'],
    built: [
      ['Projects first', 'Three featured buildings follow straight after the opening photo.'],
      ['The studio’s view', 'A dark section explains how the studio thinks, next to one interior photo.'],
      ['From vision to place', 'Four steps tell new clients how a project runs.'],
      ['One clear invitation', 'The page ends with a single line: start a conversation.'],
    ],
    services: ['custom-website', 'ui-ux', 'graphic-design'],
    full: [1024, 1536],
  },
  {
    slug: 'sola-retreats',
    name: 'Sola Retreats',
    kind: 'concept',
    drawer: 'Website concepts',
    category: 'Travel',
    line: 'Website concept for a small group of coastal stays.',
    head: 'A travel website that *starts with the view.*',
    intro:
      'People book places they can already see themselves in. This design opens with the view, then moves from stays to the destination to booking.',
    part: ['Travel website design', 'Conversion UX', 'Visual direction'],
    built: [
      ['Book from the first screen', 'The Book your stay button sits in the header, over the photo.'],
      ['Three kinds of stay', 'Ocean villas, cliff retreats and beach sanctuaries each get a photo and one line.'],
      ['The destination', 'A wide section describes the coast and what there is to do.'],
      ['Stories for dreamers', 'Travel articles reach people who have not picked a date yet.'],
    ],
    services: ['custom-website', 'graphic-design', 'seo'],
    full: [1024, 1536],
  },
  {
    slug: 'voltly-energy',
    name: 'Voltly Energy',
    kind: 'concept',
    drawer: 'Website concepts',
    category: 'Clean energy',
    line: 'Website concept for a solar energy company.',
    head: 'A solar website that *makes switching simple.*',
    intro:
      'Solar is technical, but the decision should not be. This design sorts solutions by customer, shows finished projects and explains the process in four steps.',
    part: ['Digital strategy', 'Website design', 'Information design'],
    built: [
      ['Solutions by customer', 'Residential, commercial, industrial and storage: four clear ways in.'],
      ['A quote button you notice', 'Get a quote stays in the header, in a colour nobody misses.'],
      ['Projects with details', 'Each example project names its type and its size.'],
      ['Four simple steps', 'Consult, design, install, power. One line for each.'],
    ],
    services: ['custom-website', 'performance-marketing', 'seo'],
    full: [1024, 1536],
  },
  {
    slug: 'morrow-legal',
    name: 'Morrow & Co.',
    kind: 'concept',
    drawer: 'Website concepts',
    category: 'Law firm',
    line: 'Website concept for a law firm.',
    head: 'A law firm website that *speaks plainly.*',
    intro:
      'Law firm websites often sound the same. This design uses short sentences, a calm layout and clear practice areas, so a visitor quickly knows if the firm can help.',
    part: ['Brand expression', 'UX writing direction', 'Website design'],
    built: [
      [
        'Practice areas up front',
        'Corporate, disputes, regulatory and private wealth follow right after the first line.',
      ],
      ['Quiet confidence', 'Black-and-white photos and one deep red feel serious, but not cold.'],
      ['Room for insights', 'Articles show how the firm thinks and give search engines something to read.'],
      ['An easy way to talk', 'A wide red panel invites the reader to get in touch.'],
    ],
    services: ['custom-website', 'brand-identity', 'seo'],
    full: [1024, 1536],
  },
  {
    slug: 'paws-whiskers',
    name: 'Paws & Whiskers',
    kind: 'concept',
    drawer: 'Website concepts',
    category: 'Pet care',
    line: 'Website concept for a pet grooming and wellness studio.',
    head: 'A pet grooming website that *makes you smile.*',
    intro:
      'Pet owners choose with their heart. This design pairs cheerful photos with clear services and a booking button that is always close.',
    part: ['Creative direction', 'Service website design', 'Customer journey'],
    built: [
      [
        'Six services, easy to tell apart',
        'Bath, wellness, spa, puppy care, styling and extras each have a colour and an icon.',
      ],
      ['Before and after', 'Three photo pairs show the result better than any text.'],
      ['Booking close by', 'The button is in the header, in the opening section and in the closing banner.'],
      ['A playful voice', 'Hand-drawn notes and a rubber duck keep the page light.'],
    ],
    services: ['custom-website', 'graphic-design', 'brand-identity'],
    full: [1024, 1536],
  },
];

export const getWork = (slug) => work.find((item) => item.slug === slug);
export const pick = (...slugs) => slugs.map(getWork).filter(Boolean);

// Pictures of a project: a small card, the top of the page in 16:10, and the whole page.
export const picture = (item) => `/work/${item.slug}.webp`;
export const widePicture = (item) => `/work/${item.slug}-wide.webp`;
export const fullPicture = (item) => `/work/${item.slug}-full.webp`;
export const kindName = (item) => (item.kind === 'client' ? 'Client website' : 'Concept');
export const addressOf = (item) => item.address ?? `${item.name} · concept`;
// Describes the picture for people who cannot see it, and for image search.
export const altOf = (item) =>
  item.kind === 'client'
    ? `${item.name} website design by BrandPixo: ${item.line.replace(/\.$/, '')}`
    : `${item.name}, ${item.line.replace(/\.$/, '').replace(/^\w/, (letter) => letter.toLowerCase())} by BrandPixo`;

export const drawers = ['Client websites', 'Online stores', 'Website concepts', 'Apps'];

// The wheel on the home page, in the order the cards fly out of the logo.
export const wheelWork = pick(
  'live-junk-free',
  'kora-studio',
  'aleem-clubs',
  'specialty-pediatric-solutions',
  'elan-botanics',
  'the-convoke',
  'clover-finance',
  'arts-academy-school',
  'form-house',
  'aqualyx-leeds',
  'pulse-habit',
);

// The four projects in the "Recent work" section of the home page.
export const recentWork = pick('live-junk-free', 'specialty-pediatric-solutions', 'the-convoke', 'arts-academy-school');

// The two large cards at the end of /work.
export const deepDives = pick('specialty-pediatric-solutions', 'the-convoke');

// The project shown for each industry, on the service pages and on /industries/<slug>.
export const industryWork = {
  healthcare: getWork('specialty-pediatric-solutions'),
  education: getWork('arts-academy-school'),
  'home-services': getWork('live-junk-free'),
  ecommerce: getWork('form-house'),
};

// Projects to show on each service page.
export const serviceWork = {
  'custom-website': pick('the-convoke', 'specialty-pediatric-solutions', 'arts-academy-school', 'live-junk-free'),
  wordpress: pick('aleem-clubs', 'specialty-pediatric-solutions', 'arts-academy-school', 'aqualyx-leeds'),
  'landing-page': pick('live-junk-free', 'aqualyx-leeds', 'the-convoke', 'paws-whiskers'),
  shopify: pick('form-house', 'kora-studio', 'elan-botanics'),
  'ui-ux': pick('clover-finance', 'pulse-habit', 'specialty-pediatric-solutions', 'nordhaven-architecture'),
  'graphic-design': pick('kora-studio', 'paws-whiskers', 'sola-retreats'),
  'brand-identity': pick('paws-whiskers', 'morrow-legal', 'elan-botanics'),
  seo: pick('specialty-pediatric-solutions', 'aqualyx-leeds', 'live-junk-free'),
  'social-media': pick('kora-studio', 'arts-academy-school', 'aleem-clubs'),
  'performance-marketing': pick('live-junk-free', 'voltly-energy', 'aqualyx-leeds'),
};
