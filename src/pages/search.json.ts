/* The search index, emitted as a static file at build time.

   It is fetched once, lazily, the first time a visitor opens search — never on
   page load — so it costs nothing to anyone who does not use it. Keys are
   single letters because this file is downloaded by every searcher and the
   names repeat ~750 times. */

import type { APIRoute } from 'astro';
import { brands } from '../data/brands';
import { colourAnchors } from '../lib/anchors';
import { url } from '../lib/url';

type Entry = {
  k: 'c' | 's';   // collection | swatch (a colour)
  n: string;      // name
  s?: string;     // sku, colours only
  b: string;      // brand
  p?: string;     // parent collection, colours only
  h: string;      // href
  m?: number;     // colour count, collections only
};

export const GET: APIRoute = () => {
  const out: Entry[] = [];

  for (const brand of brands) {
    for (const col of brand.collections) {
      const href = url(`/products/${col.category}/${brand.slug}/${col.slug}`);

      out.push({ k: 'c', n: col.title, b: brand.name, h: href, m: col.colours.length });

      const anchors = colourAnchors(col.colours);
      col.colours.forEach((sw, i) => {
        out.push({
          k: 's',
          n: sw.name,
          s: sw.sku || undefined,
          b: brand.name,
          p: col.title,
          h: `${href}/#${anchors[i]}`,
        });
      });
    }
  }

  return new Response(JSON.stringify(out), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
