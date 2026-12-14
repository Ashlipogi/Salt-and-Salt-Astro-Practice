# Salt & Sand Astro Practice

A responsive Astro practice site based on the Salt & Sand design. The five pages use Lorem Ipsum copy and sample contact details. Navigation and button labels retain their original wording.

## Stack

- Astro with native `.astro` components
- TypeScript for shared site data and component scripts
- Vanilla CSS and browser JavaScript
- Astro Assets for responsive WebP image output
- Local Figtree and Cormorant Garamond variable fonts

## Getting started

Use Node.js `>=22.23.4`.

```sh
npm install
npx astro dev --background
npx astro dev status
```

The development server uses Astro's default local URL, `http://localhost:4321`. To stop it or read its logs, run `npx astro dev stop` or `npx astro dev logs`.

## Build and preview

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. Deploy that output to a static hosting service that supports Astro's static output. No production domain has been configured.

## Project structure

```text
src/
  assets/images/       Local Figma-exported images, grouped by page
  components/common/   Buttons, image, banner, form, headings, testimonial
  components/layout/   Shared header and footer
  data/site.ts         Navigation, contact details, image references, quote
  layouts/Layout.astro Shared document metadata and page shell
  pages/               The five route entry points
  styles/global.css    Design tokens, layouts, responsive styles
public/
  icons/               Menu, contact, service, and testimonial SVGs
  favicon.png          Salt & Sand brand mark
```

## Routes

- `/` — Home
- `/who-we-are` — Who We Are
- `/what-we-do` — What We Do
- `/what-they-say` — What They Say
- `/contact-us` — Contact Us

## Shared components

- `SiteHeader.astro` renders the shared responsive header, active navigation, accessible mobile menu, and phone link.
- `SiteFooter.astro` renders the shared call to action, brand panel, navigation, and contact details.
- `Button.astro`, `SectionHeading.astro`, and `PageBanner.astro` keep repeated visual patterns consistent.
- `OptimizedImage.astro` wraps Astro's image component with responsive widths, WebP output, and priority loading for the home hero.
- `TestimonialFeature.astro` displays two sample reviews from `src/data/site.ts`.
- `ContactForm.astro` provides labeled fields, browser validation, submission feedback, and a configurable POST endpoint.

## Assets and styling

Figma-exported images live under `src/assets/images/` and are imported through `src/data/site.ts`, so Astro can generate optimized variants. SVG interface icons and the favicon are served from `public/`. The shared design tokens and desktop/mobile rules are in `src/styles/global.css`.

The main responsive breakpoints are 940px for tablet layouts and 640px for mobile layouts. Heading sizes remain fluid within those widths.

The paired image-and-text sections on the home page switch to one column at 960px and below.

## Contact form setup

The form does not send data until an endpoint is configured. Set `PUBLIC_CONTACT_ENDPOINT` in the environment for the front-end build to post `FormData` to a service that accepts a browser POST and returns a successful HTTP status. Configure the receiving service, spam protection, and any email delivery separately. Without that variable, the form displays a clear message directing visitors to the published email address and never claims that a message was sent.

## Known limitations

- The email address, phone number and hours in `src/data/site.ts` are placeholders.
- No contact submission service or production domain is configured.
