/* Anchor ids for individual colours within a collection page.

   Both the rendered swatch grid and the search index need the *same* id for a
   given colour, or every search result would land on a dead anchor. Deriving
   them here, from one function, is what keeps the two in step — so do not
   inline a slug anywhere else. */

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')   // strip accents
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'colour'
  );
}

/* Returns one anchor per colour, positionally. A handful of manufacturers ship
   the same colour name twice in one collection, so repeats get a numeric
   suffix rather than silently colliding. */
export function colourAnchors(colours: { name: string }[]): string[] {
  const seen = new Map<string, number>();
  return colours.map((c) => {
    const base = slugify(c.name);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? `c-${base}` : `c-${base}-${n}`;
  });
}
