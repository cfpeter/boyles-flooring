# Content review checklist

The site is live with real business details, but some copy was **written for
this build** and needs a factual check before you promote the site. Nothing
below is a bug — it is a list of claims only Boyles can confirm.

## ✅ Taken verbatim from the existing site

| Item | Value |
| --- | --- |
| Phone | (661) 284-1200 |
| Text line | (747) 264-6414 — given by the business, text only |
| Email | sales@boyles-flooring.com |
| Address | 21515 Soledad Canyon Road, Suite #113, Santa Clarita, CA 91350 |
| Hours | Mon–Fri 8:30 am – 6 pm · Sat 9 am – 5 pm |
| Instagram | @boylesflooringscv |
| TikTok | @boyles.flooring |
| "Who we are" paragraph | Reused word-for-word on the home page |
| Hardwood / laminate / luxury vinyl / interior & entry doors | Named on the old homepage |

## ⚠️ Needs your confirmation

| # | Claim | Where | Why it needs checking |
| --- | --- | --- | --- |
| ~~1~~ | ~~**Carpet** is a category you sell~~ | — | **RESOLVED.** The Instagram bio reads "Carpet & Flooring Store … expertise in Floors, Doors, Carpet …" and several posts show completed carpet installs. Confirmed. |
| 2 | **Tile & Stone** is a category you sell | Home, Products, nav ticker | **Still unconfirmed, and now looks doubtful.** Inferred from one sample stand in a showroom photo. The Instagram bio lists Floors, Doors, Carpet, Shower Doors, Closet Doors and Door Hardware — no tile. Remove this category unless you do sell it. |
| ~~3~~ | ~~"**Take samples home**"~~ | — | **MOOT.** The whole "How it works" section was removed from the home page on 2026-12-03. |
| ~~4~~ | ~~"**In-home measurement**"~~ | — | **MOOT.** Removed with the "How it works" section on 2026-12-03. The word "measured" still appears in the footer, hero and doors copy — confirm you do measure. |
| 5 | **Service-area towns** | Contact page | A plausible Santa Clarita Valley list — edit to match where you actually go. |
| 6 | **Sunday: Closed** | Footer, Contact | Old site listed only Mon–Sat, so Sunday is an assumption. |
| 7 | Category descriptions | Products page | Accurate general flooring copy, but not specific to your brands or stock. |
| 8 | "Hundreds of samples" | Products page headline | Directional. Change the number if it overstates the showroom. |

Edit 1–6 in `src/data/site.ts` and `src/data/content.ts`; 7–8 in `src/data/content.ts`.

## ✅ Confirmed from the Instagram profile (@boylesflooringscv)

Read from the live profile on 2026-08-23:

> Carpet & Flooring Store · Boyle's Flooring SCV
> Professional expertise in **Floors, Doors, Carpet, Shower Doors, Closet Doors,
> and Door Hardware**. Upgrade your space with us!

Acted on already: carpet is confirmed, and the doors category has been widened
to **Doors & Hardware** to include prehung units, shower doors, closet doors and
door hardware — all of which the website was previously missing.

Two further things worth your decision:

| Item | Detail |
| --- | --- |
| **Name styling** | Instagram uses "Boyle's Flooring SCV" (with an apostrophe); the website uses "Boyles Flooring". Pick one and I will make it consistent. |
| **Alternate logo & tagline** | Posts use a second lockup — "Boyles Flooring **& Doors** — Style. Strength. Value." If that is the current brand, the site should use it. Send the artwork and it goes in. |


## 🖼️ Stock photography

One image on the site is not Boyles' own: the **laminate** category photo
(`src/assets/gallery/laminate-room.jpg`) — a modern kitchen with a wide-plank
wood-look floor.

| | |
| --- | --- |
| Licence | **CC0** (public domain) — commercial use, no attribution required |
| Source | rawpixel via Openverse |
| Page | https://www.rawpixel.com/image/5919755 |

**Why it is there.** Every showroom photograph shows sample racks, which sell
the shop but not the floor. A category needs to show the material in a finished
room. The herringbone laminate reel was the honest alternative, but it is a
job-site walkthrough with packaging still on the floor, so no frame was
presentable.

**The better fix** is a photo of a Boyles installation. Send one and it replaces
this immediately — one line in `src/data/content.ts`. The same is true for the
other five categories, which still use showroom racks.

## 🚪 Door imagery and brands

The home page now carries a **Floors and doors** block, and the Doors &
Hardware category finally has brand lines. Both come from **American Building
Supply (ABS)**, the door distributor whose catalogue the business pointed me at.

| | |
| --- | --- |
| Photographs | 6, from abs-abs.com's product grid, self-hosted |
| Brands added | JELD-WEN, Simpson, Millennium Collection, Talon Hardware |

**Confirm before the real domain goes live:** that Boyles' arrangement with ABS
covers using their product photography on the website — the same question as the
Republic swatches. If it does not, the layout stays and the images swap for
photos of doors on the Boyles floor.

**Also worth confirming:** the four brand names. ABS distributes many lines and
I picked the residential ones that match what the business says it sells. I
deliberately left out Steelcraft hollow metal and Timely frames (commercial fire
doors and corridor frames) and JELD-WEN Windows, since the Instagram bio lists
doors and hardware but never windows. If Boyles does sell windows, that is a
category the site is currently missing entirely.

## 🏷️ Brand lists — where they came from

Each category page lists the brand lines for that surface. Sources differ, and
that matters for how confidently the site can claim them:

| Category | Brands | Source |
| --- | --- | --- |
| Hardwood | 16 | ADCO Wholesale's Engineered + Solid wood catalogue |
| Laminate | 12 | ADCO Wholesale's Laminate catalogue |
| Luxury Vinyl | 11 | ADCO Wholesale's SPC Vinyl catalogue, plus COREtec |
| Carpet | 4 | Given directly by the business |
| Tile & Stone | — | none confirmed |
| Doors & Hardware | — | none confirmed |

ADCO Wholesale (Burbank) appears to be the distributor: their brand list
includes Pacific Direct Industries and Republic Flooring, both visible on the
sample racks in Boyles' own showroom photos.

**The distinction the page makes.** Lines confirmed on the showroom floor —
Pacific Direct Industries, Republic Flooring, COREtec, plus all four carpet
brands — carry an "In store" badge. The rest are presented as available to
order through suppliers, not as stocked. That wording is deliberate: a
distributor listing a brand does not mean Boyles stocks it.

**What to confirm:**

1. Which of the distributor brands Boyles actually stocks, so more can carry
   the "In store" badge — set `onFloor: true` in `src/data/content.ts`.
2. Any brand in the list they do **not** work with, so it can be removed.
   *Done so far, on the owner's instruction:* **Johnson** (hardwood, laminate,
   luxury vinyl), **LUX Flooring** (laminate, luxury vinyl), **SLCC** (hardwood,
   laminate, luxury vinyl) and **Linco** (laminate, luxury vinyl) were removed.
3. Brands for **Tile & Stone** and **Doors & Hardware**. Both categories
   currently show a "call us" panel instead of a brand list, which is honest
   but weaker than the others.

Deliberately not shown: the distributor's per-brand product counts (e.g.
"Eternity (88)"). Those describe the distributor's inventory, not Boyles'.

## 📚 Republic Flooring catalogue

Republic's full range is now on the site — 4 lines, 34 collections, 180 colours
— imported from the manufacturer's own storefront, with their descriptions,
colour names, SKUs and swatch photography, self-hosted rather than hot-linked.

**Needs a decision before the real domain goes live:** confirm that Boyles'
dealer arrangement with Republic covers using their swatch photography and copy
on the website. If it does not, the structure stays and the images get swapped
for Boyles' own swatch shots.

**Not shown:** per-colour specifications. Republic's storefront does not publish
thickness, plank size or box coverage, so rather than guess, each collection page
says to call. If Boyles can supply a spec sheet per collection, it drops straight
in as a `specs` block.

**Same treatment available for:** any manufacturer whose site is Shaw, Stanton
Carpet, Anderson Tuftex, Dreamweaver, COREtec or Pacific Direct Industries.
Whether it is as quick depends on whether their site exposes a catalogue feed
the way Republic's does.

## 🦁 Lions Floor catalogue

Lions Floor's full laminate range is on the site: **2 collections, 23 colours**,
imported from the manufacturer's own product pages.

| | Comfort Heights | Haven Heights |
| --- | --- | --- |
| Colours | 13 | 10 |
| Thickness | 12 mm | 10 mm |
| AC rating | AC4 | AC3 |
| Plank | 9¼″ × 60″ | 9⅓″ × 60″ |
| Sq ft per box | 19.16 | 30.92 |

Unlike Republic, Lions Floor **publishes a full specification**, so the
collection pages show it — thickness, plank size, AC rating, box coverage,
finish, edge, installation method and warranty. Every one of those is identical
across all the colours in a collection, so it is stated once on the collection
page rather than repeated under each swatch.

Two photographs per colour: the plank detail and the colour laid in a room.
The enlarged view opens on the room shot with a toggle to the plank.

**Deliberately not published:** wear layer. The manufacturer's pages state it
inconsistently — some give a thickness in mils, some repeat the AC rating, nine
omit it. A spec that unreliable is worse than none, so it is dropped rather than
guessed. Same rule as everywhere else on this site.

**Same rights question as Republic and ABS:** collection names, colour names,
SKUs, copy and photography are Lions Floor's own, reproduced on the basis that
Boyles is a stockist. That is now three manufacturers' imagery on the site —
worth settling the dealer-permission question in one go before the real domain.

## 🌊 Pacific Direct Industries — SPC vinyl

PDI SPC vinyl is now on the site alongside their laminate: **3 collections,
16 colours**, under Luxury Vinyl.

| Collection | Colours | Board |
| --- | --- | --- |
| Viva Las Vegas | 7 | 8 mm, 5 ft x 9" |
| Monaco Royale | 6 | 8 mm, 5 ft x 9" |
| Exotic Delights | 3 | 6.5 mm, 4 ft x 7" |

Viva Las Vegas and Monaco Royale are the same board; Exotic Delights is
narrower and thinner. All three are 20 mil, Unilin click, floating, on, above
or below grade.

**Four things wrong on PDI's own pages, and what this site does with each:**

1. **All six Monaco Royale colours carry the same item number, ESPC808.** Six
   colours cannot share one code. **No product code is shown for that
   collection** rather than printing a number six times that would send the
   wrong board. Worth asking PDI for the real codes.
2. **The Tropicana page is typed carelessly.** Where its six siblings say
   8 mm / 5 ft / 20 MIL / Micro Bevel, Tropicana says `8mm`, `60"`, **`20mm`**
   and `Micro Bevels`. 60" is 5 ft and 20mm is plainly a slip for 20 mil — a
   20 mm wear layer does not exist. Tropicana is shown on the collection's
   figures; the typos are not reproduced.
3. **They misspell their own field label as "Pank Length"** on every SPC
   product page. Shown here as plank length.
4. **Monaco says "On, Above, Below Grace".** Shown as grade.

**The finish warranty genuinely varies in Viva Las Vegas** — five colours say
30 years, Bellagio Beige and Tropicana say limited lifetime — so it sits
against each colour rather than on the collection. That is a real difference,
not a typo.

**Exotic Delights publishes no residential warranty and no box coverage**,
where the other two publish both. Left off rather than carried across.

## 🌊 Pacific Direct Industries catalogue

PDI's laminate range is on the site: **3 collections, 18 colours**, with the
manufacturer's product numbers and full specifications.

| Collection | Colours | Plank |
| --- | --- | --- |
| Poseidon | 14 | 12.3 mm, mostly 9.4″ × 5′ |
| Poseidon XL | 1 | 12.3 mm × 9.4″ × 6′ |
| Herringbone | 3 | 12 mm × 5″ × 30″ or 36″ |

All AC4 on a Unilin locking system, 30-year residential / 10-year commercial.

Unlike the other two brands, **PDI's specs vary within a collection** — in
Poseidon most planks are 9.4″ wide but Hermes and Lindos are 7.68″, with
different box coverage. The site shows shared values once on the collection and
the differing ones on each colour, so nothing is stated wrongly and nothing
repeats fourteen times.

PDI publishes no room photographs, so those colours show the plank only — the
room/plank toggle hides itself rather than showing an empty tab.

**Rights:** as with Republic, Lions Floor and ABS — names, product numbers and
photography are PDI's own, reproduced as a stockist. That is now four
manufacturers. Worth settling permission in one conversation.

## 🏔️ Oasis catalogue

Oasis's water-resistant laminate is on the site: **13 colours**, named after the
Sierra Nevada — Clark Range, El Capitan, Mirror Lake, Glacier Point.

Supplied in two plank formats, so the size sits against each colour rather than
the collection:

| Format | Colours | Carton |
| --- | --- | --- |
| 1215 × 195 × 8 mm | 6 | 20.40 sq ft |
| 1515 × 238 × 12 mm | 7 | 23.29 sq ft |

Their site is WooCommerce with the WordPress REST API open, so the whole
catalogue — titles, part numbers, specs and images — came from a single request
rather than page scraping.

**Excluded:** "WRL Stair Tread", which is in the same category but is a trim
piece with no colour code, not a floor. Same treatment as Republic's mouldings
and stairnose.

**Rights:** as with the others — part numbers, colour names and photography are
Oasis's own, reproduced as a stockist.

## 🚶 InStride Surfaces catalogue

The brand ADCO lists as **"SK"** trades as **InStride Surfaces**, so that is the
name the site now uses in Hardwood, Laminate and Luxury Vinyl. If ADCO's
paperwork still says SK, both names refer to the same maker.

Their **NexGen** laminate is on the site: **10 colours**, NG200–NG209.

Every one of the ten product pages publishes the same specification — 12 mm
(10 mm HDF waxed core + 2 mm HD pad), AC4, 9.4" × 60", pressed bevel, embossed
in register, click lock — so it sits on the collection rather than being
repeated against each colour. Nothing varies between the colours except the
photograph.

Their site publishes no box coverage, so none is claimed.

**Excluded:** the t-mold, stairnose and end-cap trims sold alongside the line.
Same treatment as Republic's mouldings and Oasis's stair tread — they are trim,
not floors.

**Rights:** SKUs, colour names and photography are InStride's own, reproduced
as a stockist.

## 🪵 Alana catalogue

Alana's **12 mm laminate** is on the site: **18 colours**, AL1201–AL1288.

Their site (alanafloor.com) is a GoDaddy store whose product grid is built in the
browser, so the catalogue came from the store sitemap plus each product page's
own Open Graph tags, which carry the full specification as published.

What is uniform across all eighteen sits on the collection — 12 mm, AC4, painted
bevel, no attached pad, UNILIN click. What varies sits on the colour: sixteen
are a 59.65" x 9.37" plank, **Coastal Natural Oak AB** is 72" x 9.3" and
**Grand Oak AB** is 88" x 11.73", and box coverage follows the plank.

**Three things their page states that this site does not repeat:**

1. **"Wear Layer: AC4"** — AC4 is an abrasion class, not a wear-layer thickness.
   It is listed here as an AC rating, which is what it is.
2. **Pallet quantities and shipping weights** (boxes per pallet, box and pallet
   lbs). Trade figures for a wholesale buyer, not something a homeowner choosing
   a floor needs.
3. **"Origin: Made in China."** Factual and published by Alana. Left off the
   spec table because none of the other five catalogues carry an origin line;
   say the word and it goes on all six or none.

Also not repeated: the **$0.00** price on every product. Alanafloor is a
wholesale site and prices are not public.

**Not catalogued:** their 8 mm, 6.5 mm, 10 mm and WPC/SPC ranges, and the
AW1201-1206 series, which their own pages mark "coming soon". Only the 12 mm
laminate was asked for.

**Series markers.** Some product names carry "-500H-" or "-80H-" and some end
in "AB". These look like sub-series, but Alana's site never says what they mean,
so the names here are the colour alone and nothing is claimed about the markers.

**Rights:** SKUs, colour names and photography are Alana's, reproduced as a
stockist.

## 🌲 Country Wood Flooring catalogue

Their **Oceanside** collection is the waterproof laminate, and it is on the site
as two collections, **18 colours** in total:

| Collection | Colours | SKUs | Named after |
| --- | --- | --- | --- |
| Classic Wood Laminate | 12 | L05001-L05008, L06001-L06004 | the species they copy |
| Diamond Laminate | 6 | L01001-L01006 | Atlantic barrier islands |

Everything is 12 mm. Plank length is the only thing that moves: Diamond is all
4 ft, while Classic Wood has one 4 ft, seven 5 ft and four 6 ft — so length sits
against each Classic Wood colour and on the Diamond collection as a whole.

**Their site publishes nothing else.** No plank width, no AC rating, no box
coverage, no wear layer, no warranty figure. The "At a glance" panel therefore
has two rows, and the page says to call for the rest. Nothing was filled in by
guessing from the other brands.

**Their own collection copy is not reproduced.** The two descriptions on their
site are the same paragraph with the first word swapped — "Classic Wood
waterproof laminate flooring offers unparalleled durability and style…" and
"Diamond waterproof laminate flooring offers unparalleled durability and
style…". Running identical marketing copy under two collections would tell a
customer nothing, so the descriptions here are written for this site and state
only what is actually different between the two.

**"Waterproof" is their claim,** carried over because it is how they name and
sell the range. Laminate is not the same as a rigid vinyl core; if you would
rather the site say water-resistant, that is a one-line change.

**Rights:** SKUs, colour names and swatch photography are Country Wood
Flooring's own, reproduced as a stockist.

## 🏭 Tecsun catalogue

Tecsun manufactures in **City of Industry**, so the warehouse is a short drive
from the showroom. Their laminate is on the site as **9 collections, 39 colours**,
all 12 mm.

| Collection | Colours | Plank | Note |
| --- | --- | --- | --- |
| Pacific Coast | 6 | 72-5/8" x 9-1/4" | their longest and widest |
| Atlantic Coast | 5 | 59-7/16" x 9-1/4" | |
| Boston Lake | 8 | varies | the only one Tecsun calls *waterproof* |
| Crystal Cove | 6 | 47-7/8" x 7-3/4" | size and thickness are all they publish |
| California Lakes | 5 | width varies | warranty varies too |
| California Island | 4 | 47-7/8" x 7-3/4" | a different warranty on every colour |
| Agean Islands | 2 | 47-7/8" x 7-3/4" | the most fully specified: AC4, EIR, Valinge |
| Farmers Harvest | 2 | 47-7/8" x 6-3/8" | |
| Niagara Falls | 1 | 47-7/8" x 7-3/4" | one colour is all they list |

**Two collections were left out because Tecsun publishes nothing in them.**
Their nav lists eleven laminate collections, but **High Sierra** and **Eastern**
return a page with an empty product grid — no colour names, no swatches, no
codes, on a healthy 200 response, confirmed across repeated fetches. The
collections index gives the same story from a second angle: every other tile
carries a swatch, while those two point at a bare directory with no filename.
Nothing was invented to fill them.

There is a likely explanation. Boston Lake's **Bristol Lake** and **Cedar Lake**
are served from files named `HS1721.jpg` and `HS1726.jpg` — High Sierra's own
numbering. It looks like that range was folded into Boston Lake and the old
collection page was never taken down. Worth asking Tecsun.

**The specs are not on the collection pages.** Each colour has its own product
page one level down, and that is where thickness, plank size, warranty, edge and
finish are published. The agents that built this catalogue read all 39 of them.

**Their spec-sheet PDFs disagree with their own website,** so the PDFs were not
used. On Farmers Harvest the PDF says a 35-year residential warranty where the
product pages say 25 and show a 25-year badge; it gives the width as 6-1/2"
where the pages say 6-3/8"; and it gives thickness as 1/2" where the pages say
12 mm. The live product pages were treated as the source of truth throughout.
**If Tecsun confirms the PDF figures are the current ones, several warranties on
this site are understated** — worth one phone call.

**Four inconsistencies on their site, and what this site does with each:**

1. **Lake Elsinore's width is printed `7/3/4"`** — a typo for 7-3/4". Rendered
   here as `7-3/4"`, because printing the typo would look like our bug.
2. **Bristol Lake gives thickness as `1/2"`** where the other seven Boston Lake
   colours say 12 mm. Same floor described two ways (1/2" is 12.7 mm); 12 mm is
   used for the whole collection.
3. **Sunset Lake's length is `47-23/32"`** where the rest of Boston Lake is
   47-7/8". Kept as published, against that colour.
4. **Boston Lake is "waterproof", the others "water resistant".** Each
   collection keeps its own wording rather than being flattened to one claim.

**No wear layer is published anywhere** — not on a collection page, a product
page or a PDF. It is therefore not shown, rather than filled in with what a
12 mm laminate usually has.

**Farmers Harvest may be shrinking.** Its PDF lists eight model numbers but only
FH3025 and FH3027 have a page, a name or an image. The other six are not listed
here because there is nothing to list.

**Their site is http-only** — `https://www.tecsunflooring.com` does not respond
at all. Self-hosting the swatches is therefore required, not just preferable: an
https page cannot load http images. Several of their filenames are recycled from
other collections (Louisa Lake is served as `FH3602.jpg`, Lake June as
`vintage_barrel.jpg`), another reason not to hot-link.

**Rights:** SKUs, colour names and swatch photography are Tecsun's own,
reproduced as a stockist.

## ♾️ Eternity catalogue

Eternity's **Waterproof Performance Laminate** is on the site in full:
**9 collections, 91 colours** — the largest catalogue here after Republic.

| Collection | Colours | Plank | Core | AC | Made in |
| --- | --- | --- | --- | --- | --- |
| Proof XL 10mm | 12 | 72" x 9" | 10 mm | AC4 | — |
| Proof XL 12mm | 12 | 72" x 9" | 12 mm | AC4 | — |
| Proof 10mm | 12 | 48" x 9" | 10 mm | AC4 | — |
| Voila 5G | 12 | 50.62" x 8.43" | 10 mm | **AC6** | France |
| Santiago XL | 8 | 70" x 9-1/2" | 10 mm | **AC6** | Spain |
| Sequoia XL | 8 | 70" x 9-1/2" | 10 mm | **AC6** | Spain |
| Hyperion XXL | 8 | random 89"/60"/30" x 9-1/4" | 12 mm | AC4 | — |
| AquaFi | 11 | 48" x 8.03" | 10/12 mm + 2 mm pad | AC4 | USA |
| EcoDense | 8 | 50.79" x 9.45" | 9 mm + 2 mm pad | not stated | USA |

Their store runs on Shopify, where each collection is one product and each
colour is a variant with its own bound image, so the colour list and swatches
came from a single `products.json` request. The specifications are not in that
JSON — they are on the nine product pages, which were read separately.

**Three things worth selling on, which no other brand here offers:**

1. **AC6** on Voila 5G, Santiago XL and Sequoia XL — the highest residential
   abrasion class, against AC4 almost everywhere else in this catalogue.
2. **A pad already attached** on AquaFi and EcoDense, so no separate
   underlayment. Every other Eternity collection says underlayment required.
3. **A 15-year light commercial warranty** on the two Spanish collections,
   three times the 5 years on the Proof range.

**Their own naming is inconsistent about water, and that is not repeated as a
claim.** The collection is called "Waterproof Performance Laminate" throughout,
but the specification blocks say **"Water-Resistant"** on AquaFi, Santiago and
Sequoia, and **"Waterproof Performance"** on Hyperion and the Proof range. The
collection name is used as a name; the per-collection spec rows carry whatever
that collection's own page says.

**Voila's warranty is written oddly by Eternity** — "35 Year Limited Lifetime",
which is two different things at once. It is listed here as a 35-year limited
residential warranty, the more conservative reading. Confirm before promising
lifetime.

**EcoDense publishes no AC rating** — unusual, since every other collection
does. Left blank rather than assumed.

**Prices show as $0.00 in their store data** and are not shown here; Eternity
sells through dealers.

**Rights:** collection names, colour names, SKUs and swatch photography are
Eternity's own, reproduced as a stockist.

## 🧱 COREtec catalogue

The biggest catalogue on the site: **8 collections, 249 colours**, under Luxury
Vinyl. COREtec is also one of the few brands marked **In store**, so it is worth
being the deepest.

| Line | Collection | Colours | Core |
| --- | --- | --- | --- |
| Originals (WPC) | COREtec Originals Premium | 65 | waterproof foamed |
| Originals (WPC) | COREtec Originals Classics | 40 | waterproof foamed |
| Originals (WPC) | COREtec Originals Enhanced | 36 | waterproof foamed |
| Originals (WPC) | COREtec Originals | 25 | waterproof foamed |
| Pro (SPC) | COREtec Pro Premium | 20 | solid polymer |
| Pro (SPC) | COREtec Pro Enhanced | 17 | solid polymer |
| Pro (SPC) | COREtec Pro Classics | 15 | solid polymer |
| Tile | COREtec Tile | 31 | both |

The **Originals / Pro** split is the one that matters in the showroom: Originals
is a foamed WPC core, Pro is a denser solid polymer core. COREtec Tile is the
stone and concrete visual rather than wood, on 12x24 and 18x36 tiles.

Every board in all eight collections has the **underlayment already attached**
(cork on almost all of it, Soft Step on a few), is waterproof, and goes above,
on or below grade. That is the same on all 249, so it sits at collection level.

**Where it came from.** Their store sitemap gives the full product list, and
each product page is server-rendered with a complete, labelled spec block, so
all 249 were read directly rather than through the filtered listing page, which
is built in the browser and paginates.

**Three things worth knowing about the source:**

1. **A cleaning product was in the product sitemap.** `encore-cleaner` sits
   alongside the floors with no collection and no spec block. Dropped, the same
   way Republic's mouldings and Oasis's stair tread were.
2. **One colour has no photograph.** COREtec serves `/content/noimage` as the
   image for **Portchester Oak (VV492_02003)** in Pro Enhanced. The colour is
   still listed, because they do sell it — it just shows without a swatch.
   Worth asking COREtec for the asset.
3. **COREtec SHOUTS some of its values** — "PRESSED BEVEL", "DIRECT GLUE/FLOAT",
   and "20 MIL" on some tile pages against "20 mil" everywhere else. Those are
   set in sentence case here, and the slash is written out as "or". No value was
   changed, only its capitalisation.

**COREtec Originals Premium is the most varied collection in the whole site** —
five different edge profiles, six plank sizes from 7"x48" to 8.74"x72.05", and
thicknesses from 10.25 mm to 19 mm, all inside one collection. Those sit against
each colour rather than on the collection, which is what the per-colour spec
model was built for.

**Country of origin is published as "Imported"** on every product, which is what
COREtec says and not more.

**Rights:** collection names, colour names, SKUs and swatch photography are
COREtec's (Shaw Industries), reproduced as a stockist.

### A bug this import exposed

The category page linked a brand to its catalogue whenever the **name** matched,
without checking the brand had collections **in that category**. Luxury Vinyl was
therefore linking to seven laminate-only brands — Eternity, Tecsun, Lions Floor,
Oasis, InStride, Country Wood and Pacific Direct — and **every one of those seven
links was a 404 on the live site.** Brand pages are built per category, not
globally. Fixed in `src/pages/products/[category].astro`: a brand now links only
when it has a collection in the category being shown.

## 🚫 Installation is not offered — copy removed 2026-12-03

The business **does not install**. Every claim that Boyles installs, fits or
lays flooring was removed from the site on 2026-12-03 at the owner's
instruction. What changed:

| Where | Was | Now |
| --- | --- | --- |
| `Footer.astro` | "selected, measured and **installed** by a team…" | "selected and measured by a team…" |
| `CtaBand.astro` | "…then measure and **install them** properly." | "…then measure it properly so the order is right." |
| `site.ts` meta description | "…measurement and **professional installation**." | "…selection through to measurement." |
| `content.ts` laminate bullets | included "**Fast installation**" | bullet dropped (3 remain) |
| `content.ts` doors body | "prehung units **ready to install** … measured and **fitted by the same team**" | "prehung units … measured and specified alongside the floor you choose" |
| `content.ts` services | 4th step "**Professional Installation**" | step removed entirely |
| `index.astro` hero | "…and **installed** to a clean, flawless finish." | "…so what arrives fits the room." |
| `index.astro` doors lead | "measured and **fitted** alongside your floor" | "measured and specified alongside your floor" |
| `index.astro` Instagram lead | "finished **installs**" | "finished rooms" |
| `index.astro` services grid | `lg:grid-cols-4` | `lg:grid-cols-3` (one fewer step) |
| `contact.astro` | dropdown option "**Installation only**" | option removed |
| `reels.ts` | "A carpet **installation**, finished in Pine Mountain" | "Carpet, finished in Pine Mountain" |

**Follow-up, same day:** the owner then had the entire **"How it works"**
section removed from the home page (eyebrow "How it works", heading "From first
look to final board.", steps Guided Selection / In-Home Measurement / Take
Samples Home). The `services` export was deleted from `content.ts` with it, as
nothing else referenced it. The home page now runs straight from the category
grid into the "Visit us" section.

**Two things were deliberately kept**, because neither claims Boyles installs:

1. **Spec rows** — `Installation: "Floating; on, above or below grade"`,
   `"Direct glue or float"` and similar, ~150 of them in `brands.ts`. These are
   manufacturer product properties describing how the *plank* is designed to be
   laid, exactly like thickness or wear layer. Removing them would destroy real
   spec data buyers need.
2. **Republic Flooring's own quoted copy** — five collection descriptions say
   the planks are "easy to install". That is the manufacturer describing the
   product, quoted verbatim, and it arguably helps a supply-only shop.

**Still worth a decision:** "In-Home Measurement" was kept (the owner removed
installation, not measurement) — confirm measurement is genuinely offered. And
the "How it works" steps now read Selection → Measurement → Take Samples Home;
taking samples home would more naturally come *before* measurement.

## 🔍 Catalogue search (added 2026-12-03)

A magnifier in the header (and beside the mobile menu button) opens a search
over **every collection and colour** — 748 entries. It exists so someone
holding a sample board can type the item number off the back of it.

- **Index**: `src/pages/search.json.ts` builds a static `/search.json`
  (116 KB raw, ~14 KB gzipped). It is fetched **once, on first open**, never on
  page load, so it costs nothing to visitors who do not search.
- **Matching** is tuned for item numbers. Both sides are folded to bare
  alphanumerics, so `VV735_05023`, `vv735 05023` and `5023` all find the same
  plank. Colour name, collection and brand also match, ranked below the SKU.
- **Results deep-link to the individual colour** — the swatch is scrolled into
  view and ringed for a couple of seconds. Anchors come from
  `src/lib/anchors.ts`, used by *both* the index and the rendered grid, so the
  two cannot drift apart. All 675 colour links and 73 collection links were
  verified against the built HTML.
- Keyboard: ⌘K / Ctrl-K opens, arrows move, Enter opens, Escape closes.

**Seven fake item numbers removed.** Republic Flooring's The Rock and The
Woodland Oak colours had the URL handle (`bear-oak`) stored as the SKU, and the
site was displaying it as though it were an orderable item number. They now
show no item number at all. If Republic does publish codes for those seven,
they can be added to `src/data/brands.ts`.

## ❌ Deliberately left out

- **Customer testimonials / reviews** — there were none to source, and inventing
  them would be fabricating social proof. If you have real Google or Yelp
  reviews, send them over and they can be added with attribution.
- **Years in business, job counts, warranty claims** — no verifiable source.
- **Prices and specific product SKUs** — nothing to base them on.
- **The shopping cart** from the old Squarespace site — it held no products.

## 📷 About the photographs

All 16 images came from the existing site and show the **showroom** — sample
racks, displays and the storefront. There are no photos of finished
installations in customers' homes.

That shaped the design: the site sells the *showroom experience* rather than
pretending to a portfolio it doesn't have. **The single highest-impact upgrade
is a set of finished-install photos** — a few well-lit rooms with completed
floors. Send them over and they can go straight into the gallery and the
category sections.

## 🔧 One setup step remaining

The contact form needs a free Web3Forms access key before it can send.
See the *Contact form* section in `README.md`. Until then the form shows a
notice and stays disabled, so no messages are lost silently.
