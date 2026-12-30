# BrandPixo website

The BrandPixo website, built with React 19 and Vite. Smooth scrolling comes from Lenis and the
scroll animations from GSAP ScrollTrigger.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:5180>.

| Command           | What it does                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`     | Starts the site for editing. Changes show up straight away.                                  |
| `npm run build`   | Makes the finished site in `build/`, with a sitemap and a ready HTML page for every address. |
| `npm run preview` | Opens the finished site at <http://localhost:5181>.                                          |
| `npm run lint`    | Checks the code for mistakes.                                                                |
| `npm run format`  | Formats all code the same way.                                                               |

## Settings

Copy `.env.example` to `.env` and fill in your values. Never commit `.env`.

| Name                         | Needed?            | What it is for                                                                        |
| ---------------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| `VITE_WEB3FORMS_ACCESS_KEY`  | Yes, for the forms | Sends enquiries to your inbox. Without it the forms offer WhatsApp and email instead. |
| `VITE_SITE_URL`              | No                 | The address used in the sitemap and page links. Default: `https://brandpixo.com`.     |
| `VITE_GTM_ID`, `VITE_GA4_ID` | No                 | Google Tag Manager or Google Analytics.                                               |
| `VITE_META_PIXEL_ID`         | No                 | Use a different Meta Pixel. The BrandPixo pixel already runs on brandpixo.com only.   |

These values are read when the site is built, so the computer or service that runs `npm run build` needs them too.

## Where to change things

| To change                                    | Edit                         |
| -------------------------------------------- | ---------------------------- |
| Phone, email, menu and footer links          | `src/data/site.js`           |
| Service pages: text, FAQs, page titles       | `src/data/servicesData.js`   |
| Service pages: headline, sections            | `src/data/servicePages.js`   |
| Projects, and which ones each page shows     | `src/data/work.js`           |
| Service cards on the home and services pages | `src/data/skills.js`         |
| Blog articles                                | `src/data/blogPosts.js`      |
| Industry pages                               | `src/data/industriesData.js` |
| Questions on the home page                   | `src/data/homeFaqs.js`       |
| Page titles and descriptions for Google      | `src/components/SEO.jsx`     |
| Colours and fonts                            | `src/styles/_base.scss`      |

In headings, `*stars*` mark the orange handwritten-style words and `|` starts a new line.

### Projects

All projects are in `src/data/work.js`. To add one, put three pictures in `public/work` (the sizes are at the top
of that file) and add an entry. To take one down, delete its entry and its slug from the lists at the end of the file.
The project on the first screen is chosen at the top of `src/home/Hero.jsx`.

### Photos

- **First screen:** `public/photos/hero-bg.mp4` is the film and `hero-bg.webp` its first frame (`hero-bg-m.webp` for
  phones). Change all three together, otherwise the picture jumps when the film starts. Phones only load the photo.
- **Other photos:** `src/data/photos.js` lists every photo with its source. Save your own as
  `art/originals/<name>.jpg`, change its entry and run `node art/photos.mjs` (needs `npm install` in `art` once).
  Five cards in `public/photos/cards` were cut by hand; replace those files directly.
- **Blog:** each photo in `public/blog/photos` exists twice, `name.webp` (1600 px wide) and `name-s.webp` (800 px wide).
- **Pictures for shared links:** `public/share` holds one 1200 x 630 picture per page for WhatsApp, Facebook, LinkedIn
  and X. After adding a blog article or a project, run `node art/share.mjs`.

## Folders

```text
src/
  pages/        one file per page
  home/         home page: first screen, logo and project wheel, service cards, train ride, blog
  service/      sections of the service pages
  about/        sections of the about page
  components/   parts shared by every page: header, menu, footer, forms
  data/         all texts and links
  lib/          animation, picture player and small helpers
  styles/       one stylesheet per area
public/photos/  photos
public/work/    project screenshots
public/art/     drawn pictures: the train ride and the mascot
art/            scripts and drawings behind those pictures (only needed to make them again)
scripts/        sitemap and ready-made HTML pages, run by `npm run build`
```

## How the train ride works

The ride is drawn in 3D once and saved as numbered pictures in `public/art/ride`. While you scroll,
`src/lib/frames.js` shows the matching picture on a canvas. It loads every 12th picture first and fills
the gaps after that, tries again when a download fails, and shows a still picture until the frames are ready.

- `src/home/Ride.jsx` is the ride itself. The photos on the billboards are part of the pictures. They are chosen in
  `art/src/boards.js`.
- Phones get smaller, upright pictures.
- Visitors who switch off animations in their system settings get still pictures and normal scrolling.

To draw the pictures again after a change in `art/src`, you need Google Chrome:

```bash
cd art
npm install
node render.mjs stops --draft out   # quick look, saved in art/out
sh render-all.sh                    # everything in full quality, takes a while
```

## Full-screen scenes

Sections that stay in place while you scroll carry `data-scene`. The header and the round button in the corner use it:
inside a scene the header is transparent and a "Scroll" button shows, everywhere else the header hides while you scroll
down and the WhatsApp button shows.

## Licences

The fonts (Bricolage Grotesque, Instrument Serif, Space Mono, Archivo) are free to use under the SIL Open
Font License. The licence texts are in `public/fonts/licences`.

The photos in `src/data/photos.js` and `public/blog/photos` are free stock photos from Unsplash and Pexels. They do not show BrandPixo's
own office or team. The source of the film on the first screen (`hero-bg.mp4`) is not recorded here: check its
licence before the site goes live. The train ride and the mascot were drawn for BrandPixo.

On `/work`, projects marked "client" are real client websites. Projects marked "concept" are BrandPixo's own design
ideas for invented businesses.
