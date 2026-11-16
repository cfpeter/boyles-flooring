# Boyles Flooring

Static marketing site for Boyles Flooring — Santa Clarita, CA.
Built with [Astro](https://astro.build) + Tailwind CSS v4. No backend, no database.

**Live:** https://cfpeter.github.io/boyles-flooring

## Requirements

Node **20.12 or newer** (22 LTS recommended). Older versions fail with
`node:util does not provide an export named 'styleText'`.

```bash
node -v   # must be >= 20.12
```

## Local development

```bash
npm install
npm run dev
```

Then open <http://localhost:4321/boyles-flooring>.
(The `/boyles-flooring` suffix is the GitHub Pages base path — see *Custom domain* below.)

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site locally |

## Editing content

Almost everything lives in two files — no HTML required.

| File | Holds |
| --- | --- |
| `src/data/site.ts` | Phone, email, address, hours, service area, social links, contact-form key |
| `src/data/content.ts` | Product categories, their brand lines, "how it works" steps, gallery captions |

Change the phone number in `site.ts` and it updates in the header, footer,
contact page and search-engine metadata at once.

### Adding gallery photos

Drop image files into `src/assets/gallery/`, then add an entry to the `gallery`
array in `src/data/content.ts`. Astro resizes, compresses and converts to WebP
at build time — commit the full-size originals, not pre-shrunk copies.

## Contact form

The form posts to [Web3Forms](https://web3forms.com) (free, no account, no backend).

1. Go to <https://web3forms.com>
2. Enter **sales@boyles-flooring.com** and press *Create Access Key*
3. Check that inbox for the key
4. Paste it into `web3formsKey` in `src/data/site.ts`

Until a real key is in place the form is visibly disabled rather than silently
discarding messages.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages. Nothing to run by hand.

If the first run fails on permissions, go to
**Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.

### Custom domain

To serve this at `www.boyles-flooring.com` instead:

1. In `astro.config.mjs`, set `site: 'https://www.boyles-flooring.com'` and
   **delete the `base` line**.
2. Add a `public/CNAME` file containing `www.boyles-flooring.com`.
3. Point the domain's DNS at GitHub Pages, and set the custom domain under
   **Settings → Pages**.
4. Update the `Sitemap:` line in `public/robots.txt`.

## Hero slideshow

The home page hero cycles five pictures — laminate, entry doors, interior doors,
closet doors and the showroom — so both halves of the business are visible on
the first screen. Edit the list in `heroSlides` in `src/data/content.ts`; each
entry carries the image, a short label shown bottom-left, and alt text.

It advances every 5.2s and pauses on hover, on keyboard focus and when the tab
is hidden. Dots and arrows drive it manually. Under `prefers-reduced-motion` it
does not auto-advance at all.

Only the active slide is opaque, and slide one is marked active in the HTML, so
if the cross-fade never runs the hero still shows a photograph instead of a
blank panel.

## Showroom video clips

The "Fresh off the showroom floor" section plays Boyles Flooring's own videos
**self-hosted from this repo** — plain HTML5 `<video>`, no Instagram embed.

That was a deliberate choice. Instagram's embed injects its own chrome (profile
header, like counts, comment box), loads third-party tracking, and its media
URLs are signed and expire within days, so hot-linking breaks on its own.
Self-hosting is faster, looks like the site rather than like Instagram, and
cannot break when Instagram changes.

- Files live in `public/reels/` as `<name>.mp4` plus a `<name>.jpg` poster
- The list and captions are in `src/data/reels.ts`
- Videos are H.264, capped at 720px tall, `+faststart`, ~0.8–3 MB each
- `preload="none"` means only the poster loads until someone presses play
- One clip plays at a time; each card links to the original Instagram post

### Adding or replacing a clip

Drop `<name>.mp4` and `<name>.jpg` into `public/reels/`, then add an entry to
`src/data/reels.ts`. To re-encode something heavy:

```bash
ffmpeg -i input.mp4 -vf "scale='trunc(iw*min(1,720/ih)/2)*2':'min(720,ih)'" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 31 -preset veryslow \
  -c:a aac -b:a 48k -ac 1 -movflags +faststart output.mp4
```

Posters are pulled from partway through each clip rather than frame 0 — the
first frame of a reel is usually a title card or someone mid-sentence.

## Brand catalogues

Category pages list brand lines. Where a full catalogue exists, the brand name
links through to it:

```
/products/laminate                                       category -> brands
/products/laminate/republic-flooring                     lines -> collections
/products/laminate/republic-flooring/sharc-north-forest  every colour
```

Brand pages are nested **under the category**, not global. A brand that spans
several categories gets a page in each, showing only the lines belonging to
that category — Republic under Laminate shows WoodMax only, while Republic
under Luxury Vinyl shows Pure SPC, SPC Max and Designer Pro. Each page
cross-links to the brand's other categories. Scoping is enforced by the URL
rather than by filtering after the fact, so the two views cannot drift.

Two brands are imported, both self-hosted in `public/brands/<brand>/` rather
than hot-linked, so nothing breaks when a manufacturer reorganises its site:

| Brand | Lines | Collections | Colours | Specs |
| --- | --- | --- | --- | --- |
| Republic Flooring | 4 | 34 | 180 | not published by the maker |
| Lions Floor | 1 (laminate) | 2 | 23 | full, uniform per collection |
| Pacific Direct Industries | 2 (laminate, luxury vinyl) | 6 | 34 | full, and varies per colour |
| Oasis | 1 (laminate) | 1 | 13 | full, and varies per colour |
| InStride Surfaces | 1 (laminate) | 1 | 10 | full, uniform across the collection |
| Alana | 1 (laminate) | 1 | 18 | full; plank size and box coverage vary |
| Country Wood Flooring | 1 (laminate) | 2 | 18 | thickness only; length varies |
| Tecsun | 1 (laminate) | 9 | 39 | full, from per-colour pages; varies within 3 collections |
| Eternity | 1 (laminate) | 9 | 91 | full, per collection |
| COREtec | 3 (luxury vinyl) | 8 | 249 | full; varies by colour in 7 of 8 |

Where a manufacturer publishes a specification it appears in the collection's
"At a glance" panel; where it does not, the page says to call instead. A field
the maker states inconsistently is dropped rather than guessed.

Specs are split by whether they actually vary. Fields shared by every colour in
a collection sit on the collection; fields that differ between colours sit on
the colour and appear in the enlarged swatch view. Pacific Direct's Poseidon is
the case that needs this — most planks are 9.4" wide but two are 7.68", with
different box coverage.

Lions Floor also supplies a room photograph per colour, so the enlarged swatch
view opens on the room and toggles to the plank.

### Call and text on a collection page

Every collection page ends its spec panel with two buttons: the showroom line,
and a text-only number (`textPhone` / `textPhoneHref` in `src/data/site.ts`).
The text button is an `sms:` link with a prefilled body naming the collection
and carrying that page's own canonical URL, so whoever reads the message can
open exactly what the customer was looking at. The URL is built from `site` and
`base` in `astro.config.mjs` — switching the site to the real domain updates
every one of those links with no further edits.

### Adding another brand

Manufacturer sites built on Shopify expose their whole catalogue as JSON —
`/products.json?limit=250` and `/collections/<line>/products.json`. In
Republic's case each *product* is a collection and each *variant* is a colour,
with an image bound to each variant. Import that shape into `src/data/brands.ts`
and download the images into `public/brands/<brand>/`.

> **Rights.** Collection names, colour names, SKUs, descriptions and swatch
> photography belong to the manufacturer. They are reproduced here on the basis
> that Boyles is a stockist. Confirm dealer permission covers website use before
> the site moves to the real domain, and swap in Boyles' own swatch photography
> if not.

No specifications are shown. The manufacturer's storefront does not publish
per-colour thickness or plank size, and inventing them would be worse than
leaving them out — the page says to call instead.

## Structure

```
src/
├─ assets/gallery/   Showroom photos (optimised at build time)
├─ components/       Nav, Footer, PageHero, SectionHeading, CtaBand,
│                    Lightbox, VideoReels, FeatureVideo
├─ data/             site.ts · content.ts · reels.ts · brands.ts
├─ layouts/          BaseLayout.astro (SEO, fonts, structured data)
├─ lib/url.ts        Base-path-aware link helper
├─ pages/            index · products · products/[category]
│                    products/[category]/[brand]
│                    products/[category]/[brand]/[collection]
│                    meet · contact · 404
└─ styles/global.css Design tokens and shared component classes

public/
├─ reels/            Self-hosted video clips + poster images
├─ brands/           Manufacturer swatch images
├─ og.jpg            Social sharing card
└─ favicon.png, apple-touch-icon.png, robots.txt
```

## Accessibility & SEO notes

- Skip-to-content link, visible focus rings, keyboard-operable lightbox and menu
- Scroll animations are disabled under `prefers-reduced-motion`, and content is
  never hidden from visitors without JavaScript
- `HomeAndConstructionBusiness` structured data with address, hours and service area
- Sitemap and Open Graph image generated at build time
