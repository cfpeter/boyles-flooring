/* ============================================================================
   Brand catalogues.

   Structure mirrors how the manufacturer organises its own range:
     brand -> line (e.g. WoodMax) -> collection (e.g. North Forest) -> colour.

   SOURCE & RIGHTS — read before adding another brand.
   Republic Flooring's catalogue below was imported from the manufacturer's own
   public storefront (republicfloor.com): collection names, descriptions, colour
   names and SKUs are theirs, and the swatch photographs are theirs too. They
   are reproduced on the basis that Boyles is a Republic dealer — Republic racks
   appear in the showroom photos. Confirm that dealer permission covers using
   this imagery before the site moves to the real domain, and swap in Boyles'
   own swatch photography if not. Images are self-hosted in
   public/brands/republic/ rather than hot-linked, so nothing breaks when the
   manufacturer reorganises its site.

   Seven colours in The Rock and The Woodland Oak carry no SKU. Republic's
   storefront does not publish an item number for them, and the import had
   fallen back to the URL handle ("bear-oak"), which the site then displayed as
   though it were an item number. Blanked 2026-12-03 rather than show a code
   nobody can order against.

   Specifications are deliberately absent: the manufacturer's storefront does
   not publish per-colour dimensions, and guessing them would be worse than
   omitting them. Add a `specs` block per collection once confirmed.

   Monarch Plank's eleven prefinished collections and its unfinished French oak
   were imported 2026-12-06. Same Shopify feed and the same specification-in-the
   -body-copy layout as Reward Flooring, so the parser is shared in spirit. The
   unfinished range is not a set of colours — it is three stock options with a
   size table each — so it sits on its own line and its specs were built from
   that table. See CONTENT.md.

   Reward Flooring's thirteen hardwood collections were imported 2026-12-06.
   Their shop runs on Shopify, so the catalogue came from the public
   /collections/<handle>/products.json feed; the specification block lives in
   each product's body copy and was parsed out of that. Heritage is solid
   timber, not engineered, so it sits on its own line. See CONTENT.md.

   Urban Floor's six engineered-hardwood collections were imported 2026-12-06.
   Their WooCommerce Store API is open, which gives the names, part numbers,
   descriptions and images; the per-product spec table (width and length in
   particular) is only in the page HTML, so that was read per product and is
   what the specs below come from. Figures Urban Floor marks with an asterisk
   are nominal — the asterisk is spelled out here, since on our pages it would
   have nothing to point at. See CONTENT.md for the rest.

   Republic's hardwood is sold under the name Müller Graff, on its own site at
   mullergraff.net, which gives Republic Floor's address and info@republicfloor.com
   as its contact — which is why it sits under Republic Flooring here rather than
   as a separate brand, with "Müller Graff" as the line name. Imported 2026-12-06.
   Its product data lives in the page bundle in two arrays that disagree with each
   other; the one the live pages actually render was used, and the stale one
   ignored. See CONTENT.md.

   Oasis's hardwood and SPC collections were imported the same way, from
   oasiswoodflooring.com on 2026-12-06, and carry the same dealer-permission
   question. What Oasis publishes per product is a short spec list; where every
   colour in a collection states the same value it is lifted to the collection,
   and only the values that actually differ hang off a colour. Nothing is
   averaged, rounded or filled in — a spec Oasis does not publish is absent.
   Punctuation is tidied (Oasis writes the same board two ways, 71/2" and
   7-1/2"), never a number or a unit. See CONTENT.md for the full list of
   judgement calls, including the four swatch photographs that arrived with a
   green "WILL DISCONTINUED" badge burned into them.
   ============================================================================ */

export type Spec = { label: string; value: string };

export type Colour = {
  name: string;
  /** Manufacturer's own SKU, useful when ordering. */
  sku: string;
  /** Filename in public/brands/<brand>/ — empty when no swatch is available. */
  image: string;
  /** Room photograph of this colour laid, where the manufacturer supplies one. */
  room?: string;
  /** Specs that differ between colours in the same collection. Fields shared by
      the whole collection live on the Collection instead, so nothing repeats. */
  specs?: Spec[];
};

export type Collection = {
  slug: string;
  title: string;
  /** Which of the brand's own lines this belongs to. */
  line: string;
  /** Which category on this site the line maps to. */
  category: string;
  description: string;
  /** True when the copy above was written here rather than lifted from the
      manufacturer — Oasis, for one, publishes specs but no collection text.
      The page credits it accordingly instead of claiming the brand wrote it. */
  ownCopy?: boolean;
  /** Published specification, where the manufacturer states one. Omitted
      entirely rather than guessed. */
  specs?: Spec[];
  /** Room photograph for the collection header, in public/brands/<brand>/. */
  room?: string;
  colours: Colour[];
};

export type BrandLine = { key: string; label: string; category: string };

export type Brand = {
  slug: string;
  name: string;
  site: string;
  blurb: string;
  /** Folder under public/brands/ holding the swatch images. */
  imageDir: string;
  lines: BrandLine[];
  collections: Collection[];
};

export const brands: Brand[] = [
  {
    slug: 'republic-flooring',
    name: 'Republic Flooring',
    site: 'https://republicfloor.com',
    blurb:
      'Waterproof laminate and rigid-core vinyl built around a triple moisture barrier, and — under their Müller Graff name — engineered European oak. The laminate and vinyl are on the showroom floor, so you can walk on them before you decide.',
    imageDir: 'republic',
    lines: [
      { key: "woodmax", label: "WoodMax — Waterproof Laminate", category: "laminate" },
      { key: "pure-spc", label: "Pure SPC", category: "luxury-vinyl" },
      { key: "spc-max", label: "SPC Max", category: "luxury-vinyl" },
      { key: "designer-pro", label: "Designer Pro", category: "luxury-vinyl" },
      { key: "muller-graff", label: "Müller Graff — European Oak", category: "hardwood" },
    ],
    collections: [
    {
      slug: "malta-island-collection",
      title: "Malta Islands Collection",
      line: "woodmax",
      category: "laminate",
      description: "Republic Floor brings you closer to nature with our stunning Malta Islands Collection of laminate floors, embossed with real wood grain texture to bring the joy of nature into every room. We have scouted the world’s forests to create six realistic designs, without cutting down a single tree!\n\nRepublic laminate floors are made from the highest quality H.D.F core with a lower than standard swelling rate. They are protected with a super-durable, high quality balancing paper, and sealed completely with a third layer of high quality hot wax.\n\nOur advanced Triple Moisture Protection\n™\n technology and uncompromising manufacturing standards make Republic’s laminate floors more robust and water resistant than any other laminate floor in the world. They are practically impervious to water spills for up to 10 hours.",
      colours: [
          { name: "Colorado Gold", sku: "REMI7010", image: "remi7010.jpg" },
          { name: "Amazon Gold", sku: "REMI7030", image: "remi7030.jpg" },
          { name: "Opal Cream", sku: "REMI7040", image: "remi7040.jpg" },
          { name: "Coastal Ivory", sku: "REMI7060", image: "remi7060.jpg" },
          { name: "Ash Grey", sku: "REMI7070", image: "remi7070.jpg" },
          { name: "Cooper Dune", sku: "REMI7080", image: "remi7080.jpg" },
          { name: "Fusion Beige", sku: "REMI7090", image: "remi7090.jpg" }
      ],
    },
    {
      slug: "european-lite-collection",
      title: "European Collection",
      line: "woodmax",
      category: "laminate",
      description: "Republic brings to your home the classic look of Europe – venerable oaken floors, rich with history and tradition expressed by wood-like accented grain, dents and cracks that give off the allure and mystery of old-continent glory.\n\nThe stunning effects are achieved by medium to heavy embossing on laminate that make the strip plank look practically identical to the original wood floor – with durability and affordability no wood can match.\n\nThe Republic European Lite Collection carries a limited 25 years residential warranty.",
      colours: [
          { name: "Amsterdam", sku: "REAM41", image: "ream41.jpg" },
          { name: "Milano", sku: "REMI44", image: "remi44.jpg" },
          { name: "Rome", sku: "RERO47", image: "rero47.jpg" },
          { name: "Helsinki", sku: "REHE49", image: "rehe49.jpg" }
      ],
    },
    {
      slug: "platinum-collection",
      title: "Platinum Collection",
      line: "woodmax",
      category: "laminate",
      description: "Republic Floors takes ambience and class to new heights with its amazing Platinum Collection. Carrying a limited 30 years residential warranty, the Platinum Collection brings to your house a truly astonishing floor.\n\nThe unparalleled attention to detail and craftsmanship makes the Platinum Collection at first sight almost indistinguishable from real wood floors-even for experts!\n\nThe Platinum Collection features a number of species of wood, with the charm and unique signature of each recreated in laminated floor. The edges of the planks are rounded on both sides and ends, creating vibrant 'plank effect' that looks and feel just like real wood floor. The Platinum Collection varies from slightly-distressed look, with some chisel marks on the plank, to medium-distressed look.\n\nAll Platinum Collection floors are manufactured with Republic's proprietary Triple Moisture Protection™ technology for unparalleled durability.",
      colours: [
          { name: "Rustic Apple", sku: "RERA210", image: "rera210.jpg" },
          { name: "Golden Apple", sku: "REGA220", image: "rega220.jpg" },
          { name: "Natural Acacia", sku: "RENA280", image: "rena280.jpg" },
          { name: "Brazilian Tigerwood", sku: "REBT290", image: "rebt290.jpg" }
      ],
    },
    {
      slug: "bear-woods-collection",
      title: "Bear Woods Collection",
      line: "woodmax",
      category: "laminate",
      description: "Our unique combination of quality raw materials, advanced Triple Moisture Protection PLUS technology, and uncompromising manufacturing standards make REPUBLIC WoodMax floors more durable and water resistant than any other floor in the world. Up to 300 hours waterproof.\n\nEvery plank and panel of a Republic floor is constructed and sealed individually. They click together seamlessly, making them easy to install, so that large floor areas can be covered quickly and at minimal cost.\n\nThe natural look and embossed texture of our WoodMax flooring is so realistic that people can’t resist stroking the wood grain to check if it is actually wood. Visit our stores to feel it for yourself!",
      colours: [
          { name: "Alaska Tan", sku: "REBW9010", image: "rebw9010.jpg" },
          { name: "Prada Sunrise", sku: "REBW9020", image: "rebw9020.jpg" },
          { name: "Bianco Romano", sku: "REBW9030", image: "rebw9030.jpg" },
          { name: "Siena Beige", sku: "REBW9040", image: "rebw9040.jpg" },
          { name: "Himalayan Blue", sku: "REBW9050", image: "rebw9050.jpg" },
          { name: "Astoria Gold", sku: "REBW9060", image: "rebw9060.jpg" },
          { name: "Kashmir Beige", sku: "REBW9070", image: "rebw9070.jpg" },
          { name: "White Tiger", sku: "REBW9080", image: "rebw9080.jpg" },
          { name: "Blue Dunes", sku: "REBW9090", image: "rebw9090.jpg" },
          { name: "Crystal Yellow", sku: "REBW9100", image: "rebw9100.jpg" }
      ],
    },
    {
      slug: "sharc-north-forest",
      title: "North Forest Collection",
      line: "woodmax",
      category: "laminate",
      description: "Our unique combination of quality raw materials, advanced Triple Moisture Protection PLUS technology, and uncompromising manufacturing standards make REPUBLIC WoodMax floors more durable and water resistant than any other floor in the world. Up to 300 hours waterproof.\n\nEvery plank and panel of a Republic floor is constructed and sealed individually. They click together seamlessly, making them easy to install, so that large floor areas can be covered quickly and at minimal cost.\n\nThe natural look and embossed texture of our WoodMax flooring is so realistic that people can’t resist stroking the wood grain to check if it is actually wood. Visit our stores to feel it for yourself!",
      colours: [
          { name: "Nordic River", sku: "RENF8010", image: "renf8010.jpg" },
          { name: "Cascade Coral", sku: "RENF8020", image: "renf8020.jpg" },
          { name: "Emerald Pearl", sku: "RENF8030", image: "renf8030.jpg" },
          { name: "Norwegian Rose", sku: "RENF8040", image: "renf8040.jpg" },
          { name: "Granville", sku: "RENF8050", image: "renf8050.jpg" },
          { name: "Sand River", sku: "RENF8060", image: "renf8060.jpg" },
          { name: "Rock Cream", sku: "RENF8070", image: "renf8070.jpg" },
          { name: "Spanish Gold", sku: "RENF8080", image: "renf8080.jpg" },
          { name: "Creama Valencia", sku: "RENF8090", image: "renf8090.jpg" },
          { name: "Oman Beige", sku: "RENF8100", image: "renf8100.jpg" },
          { name: "Stantead Grey", sku: "RENF8110", image: "renf8110.jpg" },
          { name: "Charcoal Grey", sku: "RENF8120", image: "renf8120.jpg" },
          { name: "Desert Sunrise", sku: "RENF8130", image: "renf8130.jpg" },
          { name: "Verona Light", sku: "RENF8140", image: "renf8140.jpg" }
      ],
    },
    {
      slug: "pure-spc-countryside-collection",
      title: "Countryside Collection",
      line: "pure-spc",
      category: "luxury-vinyl",
      description: "The Countryside collection from Republic provides the soft, neutral colors of the backwoods while staying true to our very own technology that provides durability and is 100% waterproof.\n\nThe new Republic Pure SPC features Republic’s proprietary technology that makes the floors completely inert and waterproof and carries a limited 25 year residential warranty and a limited 10 year commercial warranty.\n\nRepublic’s Pure SPC floors are stronger and snap into place much easier than other floors. They also last longer and, true to the Republic way, are completely green.",
      colours: [
          { name: "Eastern Cottonwood", sku: "RECS2101", image: "recs2101.jpg" },
          { name: "American Hornbeam", sku: "RECS2102", image: "recs2102.jpg" },
          { name: "Aspen", sku: "RECS2105", image: "recs2105.jpg" }
      ],
    },
    {
      slug: "pure-spc-great-oregon-oak-collection",
      title: "Great Oregon Oak Collection",
      line: "pure-spc",
      category: "luxury-vinyl",
      description: "The mighty, native oaks of the Pacific Northwest are known for their enduring strength. The Republic Great Oregon Oak Collection provides you with the natural beauty and durability of these majestic trees. Republic's new Extra-Wide floor features wider and longer planks for a more authentic old-floor look and feel.\n\nThe new Republic Pure SPC features Republic’s proprietary technology that makes the floors completely inert and waterproof. It carries a limited 25 year residential warranty and a limited 10 year commercial warranty. In addition, our all-new anti-bacterial EVA underlayment padding comes attached to floorplanks. Not only does this make installation much easier and quicker - it also offers excellent noise insulation never available before.\n\nRepublic’s Pure SPC floors are stronger and snap into place much easier than other floors. They also last longer and true to the Republic way, are completely green.",
      colours: [
          { name: "Water Oak", sku: "REOR2301", image: "reor2301.jpg" },
          { name: "Oregon White Oak", sku: "REOR2304", image: "reor2304.jpg" },
          { name: "Sessile Oak", sku: "REOR2305", image: "reor2305.jpg" },
          { name: "Gray Oak", sku: "REOR2306", image: "reor2306.jpg" },
          { name: "Harvard Oak", sku: "REOR2307", image: "reor2307.jpg" }
      ],
    },
    {
      slug: "pure-spc-mountain-oak",
      title: "Mountain Oak Collection",
      line: "pure-spc",
      category: "luxury-vinyl",
      description: "For those who enjoy the view of the snow capped Denali, or the breezy, calm feel of the live oaks on the coast of Carmel, our Mountain Oak Collection is right for you.\n\nRepublic’s own technology has ensured that these floors remain completely durable and 100% waterproof, while giving the look and feel of real hardwood flooring. Republic's new Extra-Wide floor features wider and longer planks for a more authentic old-floor look and feel.\n\nThe new Republic Pure SPC features Republic’s proprietary technology that makes the floors completely inert and waterproof. It carries a limited 25 year residential warranty and a limited 10 year commercial warranty.\n\nIn addition, our all-new anti-bacterial EVA underlayment padding comes attached to the floor planks.\n\nNot only does this make installation much easier and quicker - it also offers excellent noise insulation never available before.\n\nRepublic’s Pure SPC floors are stronger and snap into place much easier than other floors. They also last longer and true to the Republic way, are completely green.",
      colours: [
          { name: "Denali", sku: "REMO2501", image: "remo2501.jpg" },
          { name: "Black Mountain", sku: "REMO2506", image: "remo2506.jpg" }
      ],
    },
    {
      slug: "westwood",
      title: "Westwood Collection",
      line: "pure-spc",
      category: "luxury-vinyl",
      description: "The Republic Westwood collection, with its beveled edges and realistic grains, looks practically identical to real wood flooring, but is far more durable and affordable than ever AND is 100% waterproof!\n\nRepublic's new Extra-Wide floor features wider and longer planks for a more authentic old-floor look and feel.\n\nThe new Republic Pure SPC features Republic’s proprietary technology that makes the floors completely inert and waterproof. It carries a limited 25 year residential warranty and a limited 10 year commercial warranty.\n\nIn addition, our all-new anti-bacterial EVA underlayment padding comes attached to the floor planks. Not only does this make installation much easier and quicker - it also offers excellent noise insulation never available before.\n\nRepublic’s Pure SPC floors are stronger and snap into place much easier than other floors. They also last longer and true to the Republic way, are completely green.",
      colours: [
          { name: "Platinum", sku: "RETWY3303", image: "retwy3303.jpg" },
          { name: "Greystone", sku: "RETWY3305", image: "retwy3305.jpg" },
          { name: "Beverly Glen", sku: "RETWY3304", image: "retwy3304.jpg" }
      ],
    },
    {
      slug: "angel-wood-collection",
      title: "Angel Woods",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some. \n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Amarillo Pearl", sku: "REAW8401", image: "reaw8401.jpg" },
          { name: "Canadian Sage", sku: "REAW8403", image: "reaw8403.jpg" },
          { name: "Butterfly Beige", sku: "REAW8402", image: "reaw8402.jpg" },
          { name: "Camila Brown", sku: "REAW8404", image: "reaw8404.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-silver-lake-flooring-collection",
      title: "Silver Lake Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The quiet, classic look of wood floors comes to full life in the Silver Lake line. Blending in unobtrusively, this waterproof floor gives a neutral background to furnishings and decorations of any genre.\n\nAs someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Dynamic Beige", sku: "RESVE5105", image: "resve5105.jpg" }
      ],
    },
    {
      slug: "green-mountain-collection",
      title: "Green mountain Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "California White", sku: "REGM8501", image: "regm8501.jpg" },
          { name: "Carmel Cream", sku: "REGM8502", image: "regm8502.jpg" },
          { name: "Capri Tan", sku: "REGM8504", image: "regm8504.jpg" },
          { name: "Cashmere Gold", sku: "REGM8503", image: "regm8503.jpg" },
          { name: "Crystal Beach", sku: "REGM8505", image: "regm8505.jpg" }
      ],
    },
    {
      slug: "white-river-collection",
      title: "White River Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Coffee Pearl", sku: "REWR8604", image: "rewr8604.jpg" },
          { name: "Cream Violet", sku: "REWR8601", image: "rewr8601.jpg" },
          { name: "Coral Gold", sku: "REWR8602", image: "rewr8602.jpg" },
          { name: "Colonial Cream", sku: "REWR8603", image: "rewr8603.jpg" },
          { name: "Crema Canyon", sku: "REWR8605", image: "rewr8605.jpg" },
          { name: "Desert Sunrise", sku: "REWR8606", image: "rewr8606.jpg" },
          { name: "Georgia Gray", sku: "REWR8608", image: "rewr8608.jpg" }
      ],
    },
    {
      slug: "country-gem-collection",
      title: "Country Gem",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Austin", sku: "RECG3001", image: "recg3001.jpg" },
          { name: "Colton", sku: "RECG3002", image: "recg3002.jpg" },
          { name: "Bentley", sku: "RECG3003", image: "recg3003.jpg" },
          { name: "Hayes", sku: "RECG3004", image: "recg3004.jpg" },
          { name: "Jackson", sku: "RECG3005", image: "recg3005.jpg" }
      ],
    },
    {
      slug: "sierra-collection",
      title: "Sierra Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Isabel", sku: "REED2001", image: "reed2001.jpg" },
          { name: "Boggs", sku: "REED2002", image: "reed2002.jpg" },
          { name: "Ellen", sku: "REED2003", image: "reed2003.jpg" },
          { name: "Clark", sku: "REED2004", image: "reed2004.jpg" }
      ],
    },
    {
      slug: "corsica-mountains",
      title: "Corsica Mountains Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Bastia", sku: "REHR8702", image: "rehr8702.jpg" },
          { name: "Filitosa", sku: "REHR8704", image: "rehr8704.jpg" },
          { name: "Rocca", sku: "REHR8703", image: "rehr8703.jpg" },
          { name: "Montane", sku: "REHR8701", image: "rehr8701.jpg" }
      ],
    },
    {
      slug: "north-water-collection",
      title: "North Water",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Desert Taupe", sku: "RENW7001", image: "renw7001.jpg" },
          { name: "Costa Wyoming", sku: "RENW7002", image: "renw7002.jpg" },
          { name: "Rainforest Brown", sku: "RENW7003", image: "renw7003.jpg" },
          { name: "Clay Pebble", sku: "RENW7004", image: "renw7004.jpg" },
          { name: "New Caledonia", sku: "RENW7005", image: "renw7005.jpg" }
      ],
    },
    {
      slug: "south-rose",
      title: "South Rose Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Sahara Pental", sku: "RESR8001", image: "resr8001.jpg" },
          { name: "Dynasty Camel", sku: "RESR8002", image: "resr8002.jpg" },
          { name: "Paradiso Bash", sku: "RESR8003", image: "resr8003.jpg" },
          { name: "Sequoia Pale", sku: "RESR8004", image: "resr8004.jpg" }
      ],
    },
    {
      slug: "deep-forest-collection",
      title: "Deep Forest Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Light Thunder", sku: "REDF6001", image: "redf6001.jpg" },
          { name: "Ivory Buff", sku: "REDF6002", image: "redf6002.jpg" },
          { name: "Dakota Mahogany", sku: "REDF6003", image: "redf6003.jpg" },
          { name: "Hurricane Tawny", sku: "REDF6004", image: "redf6004.jpg" }
      ],
    },
    {
      slug: "misty-tree-collection",
      title: "Misty Tree",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Sunset Ivory", sku: "REMT75004", image: "remt75004.jpg" },
          { name: "Lavender Light", sku: "REMT75005", image: "remt75005.jpg" },
          { name: "Namib Mist", sku: "REMT75006", image: "remt75006.jpg" },
          { name: "Splendor Satin", sku: "REMT75003", image: "remt75003.jpg" },
          { name: "Creama Brazil", sku: "REMT75002", image: "remt75002.jpg" },
          { name: "Bianco Tulum", sku: "REMT75001", image: "remt75001.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-blackwater-canyon-collection",
      title: "Blackwater Canyon Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The quiet, classic look of wood floors comes to full life in the Blackwater Canyon line. Blending in unobtrusively, the floor gives a neutral background to furnishings and decorations of any genre.\n\nAs someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Zurich Tan", sku: "REBW63101", image: "rebw63101.jpg" },
          { name: "Texas Brown", sku: "REBW63103", image: "rebw63103.jpg" },
          { name: "Swiss Light", sku: "REBW63102", image: "rebw63102.jpg" },
          { name: "Edmonton Beige", sku: "REBW63105", image: "rebw63105.jpg" },
          { name: "Courtyard Grey", sku: "REBW63106", image: "rebw63106.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-the-woodland-oak",
      title: "The Woodland Oak",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The rustic, homey ambience of a country estate blooms to full life with every floor in the Republic Pure SPC MAX Wood Oak collection. But while it exudes Old-world cozy warmth, it’s 100% waterproof, giving you quality, strength and durability unlike any flooring ever made.\n\nThe beauty of its exotic wood surface hides a floor that virtually never wears out. Its core is 40% more dense than any SPC floor made anywhere, so it never shrinks or expands, giving you stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style",
      colours: [
          { name: "Canyon Oak", sku: "REWO4102", image: "rewo4102.jpg" },
          { name: "Southern Oak", sku: "REWVE4103", image: "rewve4103.jpg" },
          { name: "Bear Oak", sku: "", image: "bear-oak.jpg" },
          { name: "Valley Oak", sku: "REWO4101", image: "rewo4101.jpg" },
          { name: "Chestnut Oak", sku: "REWO4106", image: "rewo4106.jpg" },
          { name: "Arizona White Oak", sku: "REWO4105", image: "rewo4105.jpg" },
          { name: "Post Oak", sku: "REWO4107", image: "rewo4107.jpg" }
      ],
    },
    {
      slug: "walunt-hills-collection",
      title: "Walnut Hills Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The quiet, classic look of wood floors comes to full life in the Walunt Hillsline. Blending in unobtrusively, the floor gives a neutral background to furnishings and decorations of any genre.\n\nAs someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real woodwithout cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Granito Nero", sku: "REWH5501", image: "rewh5501.jpg" },
          { name: "Graphite Grey", sku: "REWH5502", image: "rewh5502.jpg" },
          { name: "Light Sand", sku: "REWH5503", image: "rewh5503.jpg" },
          { name: "Mountain Tan", sku: "REWH5504", image: "rewh5504.jpg" },
          { name: "Gray Mist", sku: "REWH5505", image: "rewh5505.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-the-pacific-oak-collection",
      title: "The Pacific Oak Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The Republic Pure SPC MAX Pacific Oak collection brings home the free-spirited ease of California. Its surface is textured just enough to give it a unique character, but not so much as to call attention to itself. But the “live and let live” aura conceals its super-tough 100% waterproof strength and durability that’s unlike any flooring ever made.\n\nAny The Republic Pure SPC MAX Pacific Oak floor you choose will grant you a wood surface that will never fade and virtually never wears out. Its core is 40% more dense than any SPC floor made anywhere, so it never shrinks or expands, giving you stability that will last as long as you own it – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style",
      colours: [
          { name: "Coffee Berry", sku: "REPO4002", image: "repo4002.jpg" },
          { name: "Coyote Brush", sku: "REPO4001", image: "repo4001.jpg" },
          { name: "California Buckeye", sku: "REPO4003", image: "repo4003.jpg" },
          { name: "Western Fir", sku: "REPO4004", image: "repo4004.jpg" },
          { name: "Monterey Cypress", sku: "REPO4005", image: "repo4005.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-clover-creek-collection",
      title: "Clover Creek Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "Nothing in the world looks like a worn, lived-on wood floor – and the Clover Creek collection of Republic Pure SPC MAX lavishly replicates the look to perfection.\n\nAs someone once said “You can’t have a floor that looks more like real wood without cutting down a tree.” Indeed.\n\nScuffed, stressed and “worn” looking, the any Clover Creek surface hides a floor that’s unlike any other. Its core is 40% more dense than any SPC floor made anywhere, giving it strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Tropical Malaga", sku: "RECC5301", image: "recc5301.jpg" },
          { name: "Tiger Beige", sku: "RECC5302", image: "recc5302.jpg" },
          { name: "Toros Grey", sku: "RECC5303", image: "recc5303.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-glacier-point-collection",
      title: "Glacier Point Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "The broad, generous planks of Glacier Point floors give the quiet, secure air of luxury and wealth. The natural, veined look gives any room or hall the aura of self-confident that is the result of ample resources and strength.\n\nThe expressive, rich surface virtually never wears out,The core of the floor is 40% more dense than any SPC floor made anywhere granting your floor strength, durability and stability that will last for as long as you own it – and then some.\n\nAnd as someone once said Republic Pure SPC MAX:“You can’t have a floor that looks more like real wood without cutting downa tree.”\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Sahara Beige", sku: "REGVE5201", image: "regve5201.jpg" },
          { name: "Silver Pearl", sku: "REGVE5203", image: "regve5203.jpg" },
          { name: "Sydney Cedar", sku: "REGVE5204", image: "regve5204.jpg" },
          { name: "Super Gray", sku: "REGVE5205", image: "regve5205.jpg" },
          { name: "Virginia Mist", sku: "REGVE5206", image: "regve5206.jpg" }
      ],
    },
    {
      slug: "bridge-river-collection",
      title: "Bridge River",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "Imperial Coffee", sku: "REBR5001", image: "rebr5001.jpg" },
          { name: "Elegant Sand", sku: "REBR5002", image: "rebr5002.jpg" },
          { name: "Magma Bordeaux", sku: "REBR5003", image: "rebr5003.jpg" },
          { name: "Ginger Silk", sku: "REBR5004", image: "rebr5004.jpg" },
          { name: "Oasis Eggshell", sku: "REBR5005", image: "rebr5005.jpg" },
          { name: "Cabernet Brown", sku: "REBR5006", image: "rebr5006.jpg" },
          { name: "Florencia Toffee", sku: "REBR5007", image: "rebr5007.jpg" }
      ],
    },
    {
      slug: "summer-lake-collection",
      title: "Summer Lake Collection",
      line: "spc-max",
      category: "luxury-vinyl",
      description: "As someone once said Republic Pure SPC MAX: “You can’t have a floor that looks more like real wood without cutting down a tree.”\n\nThe naturally harmonious surface virtually never wears out. The core of the floor is 40% denser SPC floor made anywhere providing you with strength, durability and stability that will last as long as you own the floor – and then some.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style",
      colours: [
          { name: "Light Dune", sku: "RESL64001", image: "resl64001.jpg" },
          { name: "Paradiso Classic", sku: "RESL64002", image: "resl64002.jpg" },
          { name: "Atlantis Cream", sku: "RESL64003", image: "resl64003.jpg" },
          { name: "Imperial Red", sku: "RESL64004", image: "resl64004.jpg" },
          { name: "Ivory Fantasy", sku: "RESL64005", image: "resl64005.jpg" }
      ],
    },
    {
      slug: "designer-pro-clear-creek",
      title: "Clear Creek",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "Echoing the untainted streams of the backwoods, Republic’s Clear Creek collection offers relaxing shades of enduring natural beauty. Long planks of wood-look vinyl create a real sense of calm, with their rippling texture and solid footings. Like a creek than never stops flowing, your floor will give you decades of gratification.\n\nThis Designer Pro flooring series is based on our strongest and most stable Pure SPC Max flooring range, with a thicker sound-proof underlay and textured vinyl overlay. It comes with a limited 50 year residential warranty and a 10 year warranty for commercial premises, for maximum peace of mind. Enjoy the calming textures of Designer Pro wood-style flooring, reinforced with the latest manufacturing techniques.",
      colours: [
          { name: "European Ash", sku: "RECC9380", image: "recc9380.jpg" },
          { name: "Wyoming Brown", sku: "RECC9381", image: "recc9381.jpg" },
          { name: "Lincoln Oak", sku: "RECC9382", image: "recc9382.jpg" },
          { name: "Beaman Oak", sku: "RECC9383", image: "recc9383.jpg" }
      ],
    },
    {
      slug: "designer-pro-the-cliffs",
      title: "The Cliffs XL",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "The Republic The Cliffs flooring range brings home nature’s most dramatic landscapes and the awe-inspiring feeling of standing on a mountain and enjoying breathtaking views. With the world’s most beautiful designs at your feet, combining core strength and cushioned softness, you will feel like you are walking on air!\n\nThis Designer Pro flooring series is based on our strongest and most stable Pure SPC Max flooring range, with a thicker sound-proof underlay and textured vinyl overlay. It comes with a limited 50 year residential warranty and a 10 year warranty for commercial premises, for maximum peace of mind. Enjoy the dramatic landscapes of Designer Pro wood-style flooring, reinforced with the latest manufacturing techniques.",
      colours: [
          { name: "European Beech", sku: "RELC9350", image: "relc9350.jpg" },
          { name: "Bay Laurel", sku: "RELC9351", image: "relc9351.jpg" },
          { name: "English Oak", sku: "RELC9352", image: "relc9352.jpg" },
          { name: "Silver Birch", sku: "RELC9353", image: "relc9353.jpg" },
          { name: "Northern Oak", sku: "RELC9354", image: "relc9354.jpg" },
          { name: "Sweet Chestnut", sku: "RELC9355", image: "relc9355.jpg" },
          { name: "Mulberry Oak", sku: "RELC9356", image: "relc9356.jpg" },
          { name: "American Elm", sku: "RELC9357", image: "relc9357.jpg" }
      ],
    },
    {
      slug: "pure-spc-max-the-creek-collection",
      title: "The Creek Collection",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "Bold Statements in Scale and Style Transform any space with bold faux wood Pure SPC Max from our The Creek Collection. These extra-long and super-wide planks create our most dramatic flooring collection, with nine sensational wood designs. Ideal for commercial spaces, this collection enables you to enrich your environment with the grandeur of natural wood.\n\nThe robust surface of Pure SPC MAX virtually never wears out. Its core is 40% denser than any other WPC or SPC vinyl floor, providing you with strength, durability and stability that will last as long as you own the floor – and then some!\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style.",
      colours: [
          { name: "African Desert", sku: "RELC8201", image: "relc8201.jpg" },
          { name: "Snow Drift", sku: "RELC8202", image: "relc8202.jpg" },
          { name: "Stormy Grey", sku: "RELC8203", image: "relc8203.jpg" },
          { name: "Ural Gray", sku: "RELC8204", image: "relc8204.jpg" },
          { name: "Jet Mist", sku: "RELC8205", image: "relc8205.jpg" },
          { name: "Baltic Brown", sku: "RELC8206", image: "relc8206.jpg" },
          { name: "Majestic Valley", sku: "RELC8207", image: "relc8207.jpg" },
          { name: "River Grey", sku: "RELC8208", image: "relc8208.jpg" }
      ],
    },
    {
      slug: "the-meadows",
      title: "The Meadows Collection",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "The long and extra-long SPC Max planks of our The Meadows Collection will make a dramatic statement in any large room.\n\nThese realistic wood floor planks celebrate the grandeur of tall trees without sacrificing a single trunk. Embrace the stalwarts of the natural world with a choice of three different grain patterns in nine authentic colors.\n\nRepublic Pure SPC MAX: MAXimum strength, MAXimum durability, MAXimum stability, MAXimum style",
      colours: [
          { name: "Desert Blend", sku: "RELM8101", image: "relm8101.jpg" },
          { name: "Iris Tan", sku: "RELM8102", image: "relm8102.jpg" },
          { name: "Princess Hazel", sku: "RELM8103", image: "relm8103.jpg" },
          { name: "White Reef", sku: "RELM8104", image: "relm8104.jpg" },
          { name: "Oasis Grey", sku: "RELM8105", image: "relm8105.jpg" },
          { name: "Harvest Cream", sku: "RELM8106", image: "relm8106.jpg" },
          { name: "Gray Stream", sku: "RELM8107", image: "relm8107.jpg" },
          { name: "Burberry Light", sku: "RELM8108", image: "relm8108.jpg" }
      ],
    },
    {
      slug: "designer-pro-the-rock",
      title: "The Rock",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "The Republic The Rock collection will become the bedrock of your home. Extra-wide planks with v-groove finishing combine to create a seamless floor of timeless beauty in classic neutral tones. Designed to blend with other interior features, these elegant designs set the foundations for any modern or traditional furnishing style.\n\nThis Designer Pro flooring series is based on our strongest and most stable Pure SPC Max flooring range, with a thicker sound-proof underlay and textured vinyl overlay. It comes with a limited 50 year residential warranty and a 10 year warranty for commercial premises, for maximum peace of mind. Enjoy the classic elegance of Designer Pro wood-style flooring, reinforced with the latest manufacturing techniques.",
      colours: [
          { name: "California Gold", sku: "", image: "california-gold.jpg" },
          { name: "Coastal Sand", sku: "", image: "coastal-sand.jpg" },
          { name: "Norway Oak", sku: "", image: "norway-oak.jpg" },
          { name: "Southern Magnolia", sku: "", image: "southern-magnolia.jpg" },
          { name: "Silver Elm", sku: "", image: "silver-elm.jpg" },
          { name: "River Cypress", sku: "", image: "river-cypress.jpg" }
      ],
    },
    {
      slug: "designer-pro-the-ridge",
      title: "The Ridge",
      line: "designer-pro",
      category: "luxury-vinyl",
      description: "The Republic The Ridge collection, with its expansive scale and soothing colors, brings a sense of tranquility to every space in your home. Its effortless beauty is reflected in its extra-long, extra-wide, super thick and highly durable planks, which stretch as far as your imagination and last longer than your fondest dreams.\n\nThis Designer Pro flooring series is based on our strongest and most stable Pure SPC Max flooring range, with a thicker sound-proof underlay and textured vinyl overlay. It comes with a limited 50 year residential warranty and a 10 year warranty for commercial premises, for maximum peace of mind. Enjoy the tranquil beauty of Designer Pro wood-style flooring, reinforced with the latest manufacturing techniques.",
      colours: [
          { name: "Sea Pearl", sku: "RELB9308", image: "relb9308.jpg" },
          { name: "Countryside Lake", sku: "RELB9307", image: "relb9307.jpg" },
          { name: "Desert Beach", sku: "RELB9301", image: "relb9301.jpg" }
      ],
    },
    {
      slug: "italia-classics",
      title: "Italia Classics Collection",
      line: "muller-graff",
      category: "hardwood",
      description: "Our flagship collection of wide-plank European oak, crafted in the Italian tradition of understated refinement. Each color is a distinct expression of natural grain, curated for interiors that demand character without compromise.",
      specs: [
        { label: "Construction groups", value: "15mm board with a 4mm wear layer at 9.44″ wide · 14mm with 2.2mm at 8.66″ · 12mm rift cut with 1.5mm at 7.48″" },
        { label: "Species", value: "European Oak" },
        { label: "Edge", value: "Micro Beveled" },
        { label: "Installation", value: "Glue-down, Nail-down, Staple" },
        { label: "Milling tolerance", value: "±0.1mm" }
      ],
      colours: [
          { name: "Amalfi", sku: "MGIC1001", image: "mgic1001.jpg",
          specs: [
            { label: "Shade", value: "Light Natural" },
            { label: "Finish", value: "Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "9.44 inches (240mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Campania", sku: "MGIC1003", image: "mgic1003.jpg",
          specs: [
            { label: "Shade", value: "Pale Honey" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "9.44 inches (240mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Alba", sku: "MGIC1010", image: "mgic1010.jpg",
          specs: [
            { label: "Shade", value: "Pale Cream" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "9.44 inches (240mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Rivoli", sku: "MGIC1011", image: "mgic1011.jpg",
          specs: [
            { label: "Shade", value: "Deep Walnut" },
            { label: "Finish", value: "Wire Brushed + Stained + Polished" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "9.44 inches (240mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Calabria", sku: "MGIC1015", image: "mgic1015.jpg",
          specs: [
            { label: "Shade", value: "Warm Chestnut" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "9.44 inches (240mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Imperia", sku: "MGIC1002", image: "mgic1002.jpg",
          specs: [
            { label: "Shade", value: "Ivory Sand" },
            { label: "Finish", value: "Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Sanremo", sku: "MGIC1006", image: "mgic1006.jpg",
          specs: [
            { label: "Shade", value: "Soft Wheat" },
            { label: "Finish", value: "Smoked + Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Bergamo", sku: "MGIC1007", image: "mgic1007.jpg",
          specs: [
            { label: "Shade", value: "Warm Tan" },
            { label: "Finish", value: "Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Como", sku: "MGIC1008", image: "mgic1008.jpg",
          specs: [
            { label: "Shade", value: "Warm Sand" },
            { label: "Finish", value: "Wire Brushed + Smoked + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Ancona", sku: "MGIC1009", image: "mgic1009.jpg",
          specs: [
            { label: "Shade", value: "Soft Cream" },
            { label: "Finish", value: "Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Turin", sku: "MGIC1012", image: "mgic1012.jpg",
          specs: [
            { label: "Shade", value: "Rich Amber" },
            { label: "Finish", value: "Smoked + Wire Brushed + Polished" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Brescia", sku: "MGIC1013", image: "mgic1013.jpg",
          specs: [
            { label: "Shade", value: "Warm Ivory" },
            { label: "Finish", value: "Smoked + Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Sorrento", sku: "MGIC1014", image: "mgic1014.jpg",
          specs: [
            { label: "Shade", value: "Natural Blond" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "8.66 inches (220mm)" },
            { label: "Length", value: "86.61 inches (2200mm)" }
          ] },
          { name: "Portofino", sku: "MGIC1004", image: "mgic1004.jpg",
          specs: [
            { label: "Shade", value: "Warm Honey" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select · Rift Cut" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer (Rift Cut)" },
            { label: "Wear layer", value: "1.5mm" },
            { label: "Total thickness", value: "12mm (15/32 inch)" },
            { label: "Width", value: "7.48 inches (190mm)" },
            { label: "Length", value: "74.8 inches (1900mm)" }
          ] },
          { name: "Genoa", sku: "MGIC1005", image: "mgic1005.jpg",
          specs: [
            { label: "Shade", value: "Golden Caramel" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select · Rift Cut" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer (Rift Cut)" },
            { label: "Wear layer", value: "1.5mm" },
            { label: "Total thickness", value: "12mm (15/32 inch)" },
            { label: "Width", value: "7.48 inches (190mm)" },
            { label: "Length", value: "74.8 inches (1900mm)" }
          ] }
      ],
    },
    {
      slug: "herringbone",
      title: "Herringbone Collection",
      line: "muller-graff",
      category: "hardwood",
      description: "Architectural precision meets natural beauty. Our herringbone collection transforms any room into a statement of European design heritage — each plank fitted at 45 degrees to create the iconic zigzag rhythm.",
      specs: [
        { label: "Pattern", value: "Herringbone — planks laid at 45 degrees" },
        { label: "Species", value: "European Oak" },
        { label: "Edge", value: "Square Edge" },
        { label: "Installation", value: "Glue-down" },
        { label: "Milling tolerance", value: "±0.1mm" }
      ],
      colours: [
          { name: "Trieste", sku: "MGIC1201", image: "mgic1201.jpg",
          specs: [
            { label: "Shade", value: "Pale Natural" },
            { label: "Finish", value: "Wire Brushed" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "3.54 inches (90mm)" },
            { label: "Length", value: "23.62 inches (600mm)" },
            { label: "Matching plank", value: "Amalfi (MGIC1001)" }
          ] },
          { name: "Rimini", sku: "MGIC1203", image: "mgic1203.jpg",
          specs: [
            { label: "Shade", value: "Golden Oak" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "4mm" },
            { label: "Total thickness", value: "15mm (19/32 inch)" },
            { label: "Width", value: "3.54 inches (90mm)" },
            { label: "Length", value: "23.62 inches (600mm)" },
            { label: "Matching plank", value: "Campania (MGIC1003)" }
          ] },
          { name: "Bologna", sku: "MGIC1202", image: "mgic1202.jpg",
          specs: [
            { label: "Shade", value: "Soft Honey" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "3.54 inches (90mm)" },
            { label: "Length", value: "23.62 inches (600mm)" },
            { label: "Matching plank", value: "Imperia (MGIC1002)" }
          ] },
          { name: "Modena", sku: "MGIC1206", image: "mgic1206.jpg",
          specs: [
            { label: "Shade", value: "Warm Honey" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer" },
            { label: "Wear layer", value: "2.2mm" },
            { label: "Total thickness", value: "14mm (9/16 inch)" },
            { label: "Width", value: "3.54 inches (90mm)" },
            { label: "Length", value: "23.62 inches (600mm)" }
          ] },
          { name: "Tivoli", sku: "MGIC1204", image: "mgic1204.jpg",
          specs: [
            { label: "Shade", value: "Warm Amber" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select · Rift Cut" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer (Rift Cut)" },
            { label: "Wear layer", value: "1.5mm" },
            { label: "Total thickness", value: "12mm (15/32 inch)" },
            { label: "Width", value: "4.92 inches (125mm)" },
            { label: "Length", value: "35.43 inches (900mm)" },
            { label: "Matching plank", value: "Portofino (MGIC1004)" }
          ] },
          { name: "Tuscania", sku: "MGIC1205", image: "mgic1205.jpg", room: "mgic1205-room.jpg",
          specs: [
            { label: "Shade", value: "Ivory" },
            { label: "Finish", value: "Wire Brushed + Stained" },
            { label: "Grade", value: "Select · Rift Cut" },
            { label: "Construction", value: "Multi-ply core, European Oak top layer (Rift Cut)" },
            { label: "Wear layer", value: "1.5mm" },
            { label: "Total thickness", value: "12mm (15/32 inch)" },
            { label: "Width", value: "4.92 inches (125mm)" },
            { label: "Length", value: "35.43 inches (900mm)" },
            { label: "Matching plank", value: "Genoa (MGIC1005)" }
          ] }
      ],
    },
    ],
  },
  {
    slug: 'lions-floor',
    name: 'Lions Floor',
    site: 'https://www.lionsfloor.com',
    blurb:
      'Waterproof laminate in wide, long planks with an embossed-in-register surface — the grain you see is the grain you feel. Two collections, twenty-three colours.',
    imageDir: 'lions',
    lines: [
      { key: "laminate", label: "Laminate", category: "laminate" },
    ],
    collections: [
    {
      slug: "comfort-heights",
      title: "Comfort Heights",
      line: "laminate",
      category: "laminate",
      description: "Lions Floor's Comfort Heights collection aims to take home décor to the next level. The large profile plank resembles the authentic and timeless charm of hardwood. The Embossed in Register (EIR), yet matte finish, is a vivid expression of nature. Proven to be waterproof with a painted bevel, waxed joints and AC4 level scratch-resistance, Comfort Heights high density core delivers beauty, durability, and performance that suits any décor.",
      room: "room-comfort-heights.jpg",
      specs: [
        { label: "Thickness", value: "12mm" },
        { label: "Plank width", value: "9 1/4\"" },
        { label: "Plank length", value: "60\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Sq ft per box", value: "19.16" },
        { label: "Finish", value: "UV Aluminum Oxide" },
        { label: "Edge", value: "Painted bevel" },
        { label: "Installation", value: "Uniclic/Floating" },
        { label: "Warranty", value: "Residential: 50 Years Limited / Commercial: 10 Years Limited" }
      ],
      colours: [
          { name: "Village Park", sku: "LI-CH01", image: "lich01.jpg", room: "lich01-room.jpg" },
          { name: "Baywood Place", sku: "LI-CH02", image: "lich02.jpg", room: "lich02-room.jpg" },
          { name: "Cliff Cottage", sku: "LI-CH03", image: "lich03.jpg", room: "lich03-room.jpg" },
          { name: "Boardwalk Court", sku: "LI-CH04", image: "lich04.jpg", room: "lich04-room.jpg" },
          { name: "Camden Ridge", sku: "LI-CH05", image: "lich05.jpg", room: "lich05-room.jpg" },
          { name: "Huntington Gardens", sku: "LI-CH06", image: "lich06.jpg", room: "lich06-room.jpg" },
          { name: "Country Aura", sku: "LI-CH07", image: "lich07.jpg", room: "lich07-room.jpg" },
          { name: "City Pointe", sku: "LI-CH08", image: "lich08.jpg", room: "lich08-room.jpg" },
          { name: "Pine Ridge", sku: "LI-CH09", image: "lich09.jpg", room: "lich09-room.jpg" },
          { name: "Cedar View", sku: "LI-CH10", image: "lich10.jpg", room: "lich10-room.jpg" },
          { name: "Sunset Terrace", sku: "LI-CH12", image: "lich12.jpg", room: "lich12-room.jpg" },
          { name: "River Walk", sku: "LI-CH13", image: "lich13.jpg", room: "lich13-room.jpg" },
          { name: "Maple Gardens", sku: "LI-CH14", image: "lich14.jpg", room: "lich14-room.jpg" }
      ],
    },
    {
      slug: "haven-heights",
      title: "Haven Heights",
      line: "laminate",
      category: "laminate",
      description: "Haven Heights is a laminate collection created for homes that celebrate everyday living—from lively gatherings to quiet mornings and shared family moments. Inspired by the character of real neighborhoods and residential communities, each design reflects a familiar sense of comfort and belonging. With a warm, approachable palette and durable construction designed for daily life, Haven Heights balances style with practicality. It's flooring that feels welcoming, personal, and easy to live with—bringing timeless design and everyday comfort together in one place. Distinguishing itself from traditional laminate flooring, Lions Floor's Haven Heights waterproof laminate is engineered to defy warping, swelling, or buckling when exposed to water or moisture.",
      room: "room-haven-heights.jpg",
      specs: [
        { label: "Thickness", value: "10mm" },
        { label: "Plank width", value: "9 1/3\"" },
        { label: "Plank length", value: "60\"" },
        { label: "AC rating", value: "AC3" },
        { label: "Sq ft per box", value: "30.92" },
        { label: "Finish", value: "UV Aluminum Oxide" },
        { label: "Edge", value: "Painted Bevel" },
        { label: "Installation", value: "Uniclic/Floating" },
        { label: "Warranty", value: "Residential: 50 Years Limited / Commercial: 10 Years Limited" }
      ],
      colours: [
          { name: "Harbor Court", sku: "LI-HH01", image: "lihh01.jpg", room: "lihh01-room.jpg" },
          { name: "Cedar Fields", sku: "LI-HH02", image: "lihh02.jpg", room: "lihh02-room.jpg" },
          { name: "Pinecrest Walk", sku: "LI-HH03", image: "lihh03.jpg", room: "lihh03-room.jpg" },
          { name: "Oakview Place", sku: "LI-HH04", image: "lihh04.jpg", room: "lihh04-room.jpg" },
          { name: "Elm Terrace", sku: "LI-HH05", image: "lihh05.jpg", room: "lihh05-room.jpg" },
          { name: "Harlow Commons", sku: "LI-HH06", image: "lihh06.jpg", room: "lihh06-room.jpg" },
          { name: "Laurel Court", sku: "LI-HH07", image: "lihh07.jpg", room: "lihh07-room.jpg" },
          { name: "Parkside Lane", sku: "LI-HH08", image: "lihh08.jpg", room: "lihh08-room.jpg" },
          { name: "Larkspur Place", sku: "LI-HH09", image: "lihh09.jpg", room: "lihh09-room.jpg" },
          { name: "Rosewood Way", sku: "LI-HH10", image: "lihh10.jpg", room: "lihh10-room.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'pacific-direct-industries',
    name: 'Pacific Direct Industries',
    site: 'https://www.pacificdirectflooring.com',
    blurb:
      'Wide-plank and herringbone laminate on a Unilin click system, rated AC4 for busy rooms. One of the lines on the showroom floor.',
    imageDir: 'pdi',
    lines: [
      { key: "laminate", label: "Laminate", category: "laminate" },
      { key: "spc", label: "SPC Vinyl", category: "luxury-vinyl" },
    ],
    collections: [
    {
      slug: "poseidon",
      title: "Poseidon",
      line: "laminate",
      category: "laminate",
      description: "Pacific Direct's Poseidon laminate — 14 colours, all on a Unilin locking system.",
      specs: [
        { label: "Locking system", value: "Unilin" },
        { label: "AC rating", value: "AC4" },
        { label: "Residential warranty", value: "30 Year" },
        { label: "Commercial warranty", value: "10 Year" }
      ],
      colours: [
          { name: "Zephyr", sku: "PSDN044", image: "poseidon-zephyr.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Morpheus", sku: "PSDN050", image: "poseidon-morpheus.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Iris", sku: "PSDN042", image: "poseidon-iris.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Lindos", sku: "PSDN021", image: "poseidon-lindos.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 7.68\" x 4'" },
            { label: "Sq ft per box", value: "20.40 sf/box" }
          ] },
          { name: "Maia", sku: "PSDN043", image: "poseidon-maia.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Hercules", sku: "PSDN049", image: "poseidon-hercules.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Hermes", sku: "PSDN020", image: "poseidon-hermes.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 7.68\" x 5'" },
            { label: "Sq ft per box", value: "19.08 sf/box" }
          ] },
          { name: "Hades", sku: "PSDN048", image: "poseidon-hades.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Eros", sku: "PSDN045", image: "poseidon-eros.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Corfu", sku: "PSDN047", image: "poseidon-corfu.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Chariot", sku: "PSDN051", image: "poseidon-chariot.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Adonis", sku: "PSDN040", image: "poseidon-adonis.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Artemis", sku: "PSDN046", image: "poseidon-artemis.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] },
          { name: "Apollo", sku: "PSDN041", image: "poseidon-apollo.jpg",
          specs: [
            { label: "Plank size", value: "12.3 mm x 9.4\" x 5'" },
            { label: "Sq ft per box", value: "23.29 sf/box" }
          ] }
      ],
    },
    {
      slug: "poseidon-xl",
      title: "Poseidon XL",
      line: "laminate",
      category: "laminate",
      description: "Pacific Direct's Poseidon XL laminate — 1 colour, all on a Unilin locking system.",
      specs: [
        { label: "Plank size", value: "12.3mm x 9.4''x 6'" },
        { label: "Sq ft per box", value: "23.31" },
        { label: "Locking system", value: "Unilin" },
        { label: "AC rating", value: "AC4" },
        { label: "Residential warranty", value: "30 Year" },
        { label: "Commercial warranty", value: "10 Year" }
      ],
      colours: [
          { name: "Vulcan", sku: "PSDN088", image: "poseidon-xl-vulcan.jpg" }
      ],
    },
    {
      slug: "herringbone",
      title: "Herringbone",
      line: "laminate",
      category: "laminate",
      description: "Pacific Direct's Herringbone laminate — 3 colours, all on a Unilin locking system.",
      specs: [
        { label: "Locking system", value: "Unilin" },
        { label: "AC rating", value: "AC4" },
        { label: "Residential warranty", value: "30 Years" },
        { label: "Commercial warranty", value: "10 Years" }
      ],
      colours: [
          { name: "Morpheus", sku: "PSDH020", image: "herringbone-morpheus.jpg",
          specs: [
            { label: "Plank size", value: "12mm x 5\" x 30\"" },
            { label: "Sq ft per box", value: "16.32" }
          ] },
          { name: "Vulcan", sku: "PSDH019", image: "herringbone-vulcan.jpg",
          specs: [
            { label: "Plank size", value: "12mm x 5\" x 36\"" },
            { label: "Sq ft per box", value: "19.86" }
          ] },
          { name: "Hermes", sku: "PSDH018", image: "herringbone-hermes.jpg",
          specs: [
            { label: "Plank size", value: "12mm x 5\" x 30\"" },
            { label: "Sq ft per box", value: "16.32" }
          ] }
      ],
    }
,
    {
      slug: "viva-las-vegas",
      title: "Viva Las Vegas",
      line: "spc",
      category: "luxury-vinyl",
      description: "Seven colours named after the Strip - Bellagio Beige, Tropicana, High Roller, Royal Flush. An 8mm rigid core on a 5ft by 9in plank with a 20 mil wear layer. The finish warranty is the one thing that changes between colours.",
      specs: [
        { label: "Thickness", value: "8 mm" },
        { label: "Plank size", value: "5 ft x 9\"" },
        { label: "Wear layer", value: "20 mil" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Sq ft per box", value: "18.84" },
        { label: "Click system", value: "Unilin" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "8 years" },
        { label: "Installation", value: "Floating; on, above or below grade" }
      ],
      colours: [
          { name: "All In", sku: "ESPC197", image: "spc-all-in-7554c.jpg",
          specs: [
            { label: "Finish warranty", value: "30 years" }
          ] },
          { name: "Bellagio Beige", sku: "ESPC195", image: "spc-bellagio-beige-a7343.jpg",
          specs: [
            { label: "Finish warranty", value: "Limited lifetime" }
          ] },
          { name: "Feeling Lucky", sku: "ESPC191", image: "spc-feeling-lucky-c95ef.jpg",
          specs: [
            { label: "Finish warranty", value: "30 years" }
          ] },
          { name: "High Roller", sku: "ESPC188", image: "spc-high-roller-fe200.jpg",
          specs: [
            { label: "Finish warranty", value: "30 years" }
          ] },
          { name: "Royal Flush", sku: "ESPC198", image: "spc-royal-flush-ac322.jpg",
          specs: [
            { label: "Finish warranty", value: "30 years" }
          ] },
          { name: "Tropicana", sku: "ESPC199", image: "spc-tropicana-07671.jpg",
          specs: [
            { label: "Finish warranty", value: "Limited lifetime" }
          ] },
          { name: "Venetian Vibes", sku: "ESPC196", image: "spc-venetian-vibes-953cf.jpg",
          specs: [
            { label: "Finish warranty", value: "30 years" }
          ] }
      ],
    },
    {
      slug: "monaco-royale",
      title: "Monaco Royale",
      line: "spc",
      category: "luxury-vinyl",
      description: "Six colours on the same 8mm, 5ft by 9in board as Viva Las Vegas, with a limited lifetime finish warranty across the whole collection.",
      specs: [
        { label: "Thickness", value: "8 mm" },
        { label: "Plank size", value: "5 ft x 9\"" },
        { label: "Wear layer", value: "20 mil" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Sq ft per box", value: "18.84" },
        { label: "Click system", value: "Unilin" },
        { label: "Finish warranty", value: "Limited lifetime" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "8 years" },
        { label: "Installation", value: "Floating; on, above or below grade" }
      ],
      colours: [
          { name: "Aurelia", sku: "", image: "spc-aurelia.jpg" },
          { name: "Chateau Crest", sku: "", image: "spc-chateau-crest.jpg" },
          { name: "Echelon", sku: "", image: "spc-echelon.jpg" },
          { name: "Elysian Heights", sku: "", image: "spc-elysian-heights.jpg" },
          { name: "Grand Prix", sku: "", image: "spc-grand-prix.jpg" },
          { name: "Monte Carlo", sku: "", image: "spc-monte-carlo.jpg" }
      ],
    },
    {
      slug: "exotic-delights",
      title: "Exotic Delights",
      line: "spc",
      category: "luxury-vinyl",
      description: "Three colours copying exotic species - Santos mahogany, Hawaiian koa and walnut - on a narrower, thinner board: 6.5mm on a 4ft by 7in plank with painted bevel edges.",
      specs: [
        { label: "Thickness", value: "6.5 mm" },
        { label: "Plank size", value: "4 ft x 7\"" },
        { label: "Wear layer", value: "20 mil" },
        { label: "Edge", value: "Painted bevel" },
        { label: "Click system", value: "Unilin" },
        { label: "Finish warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "8 years" },
        { label: "Installation", value: "Floating; on, above or below grade" }
      ],
      colours: [
          { name: "Exotic Walnut", sku: "ESPC154", image: "spc-exotic-walnut.jpg" },
          { name: "Hawaiian Koa", sku: "ESPC151", image: "spc-hawaiian-koa.jpg" },
          { name: "Santos Mahogany", sku: "ESPC152", image: "spc-santos-mahogany.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'oasis',
    name: 'Oasis',
    site: 'https://oasiswoodflooring.com',
    blurb:
      'Engineered hardwood in six collections — mostly wire-brushed European oak, with distressed birch, walnut and maple in the Premier range — plus an SPC vinyl and a water-resistant laminate named after the Sierra Nevada.',
    imageDir: 'oasis',
    lines: [
      { key: "engineered", label: "Engineered Hardwood", category: "hardwood" },
      { key: "rainbow-spc", label: "Rainbow SPC", category: "luxury-vinyl" },
      { key: "laminate", label: "Water-Resistant Laminate", category: "laminate" },
    ],
    collections: [
    /* The hardwood and SPC collections below mirror Oasis's own product
       categories, minus "Will be Discontinued Items" — that page is a status
       flag, not a range: twelve of its fourteen products are already listed in
       the collection they belong to. Those twelve carry an "Availability" row
       instead, and the two that exist nowhere else (CM25, CM26-LY) sit at the
       end of Carmel so an old sample board can still be matched. */
    {
      slug: "water-resistant-laminate",
      title: "Water-Resistant Laminate",
      line: "laminate",
      category: "laminate",
      description: "Oasis's water-resistant laminate, named after the Sierra Nevada. Supplied in two plank formats — a 1215x195x8mm board and a longer, thicker 1515x238x12mm board — so the size is listed against each colour.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "Water Resistant Laminate" }
      ],
      colours: [
          { name: "Clark Range", sku: "WRL1305L", image: "wrl1305l.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] },
          { name: "Liberty Cap", sku: "WRLH003L", image: "wrlh003l.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Clouds Rest", sku: "WRL4494L", image: "wrl4494l.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Echo Peaks", sku: "WRL4493L", image: "wrl4493l.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "El Capitan", sku: "WRL5211", image: "wrl5211.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Snow Creek", sku: "WRL0524", image: "wrl0524.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Aspen Valley", sku: "WRL0523", image: "wrl0523.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Park Shadow", sku: "WRL0041", image: "wrl0041.jpg",
          specs: [
            { label: "Board size", value: "1515*238*12mm" },
            { label: "Carton coverage", value: "23.29 Sq Ft" }
          ] },
          { name: "Silver Apron", sku: "WRL2052", image: "wrl2052.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] },
          { name: "Merced River", sku: "WRL2047", image: "wrl2047.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] },
          { name: "Mirror Lake", sku: "WRL2046", image: "wrl2046.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] },
          { name: "Golden Sunset", sku: "WRL2012", image: "wrl2012.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] },
          { name: "Glacier Point", sku: "WRL2010", image: "wrl2010.jpg",
          specs: [
            { label: "Board size", value: "1215*195*8mm" },
            { label: "Carton coverage", value: "20.40 Sq Ft" }
          ] }
      ],
    },
    {
      slug: "nature-impression",
      title: "Nature Impression Collection",
      line: "engineered",
      category: "hardwood",
      description: "Light wire-brushed European oak on a 1/2″ engineered board — 7-1/2″ wide, random lengths up to 6 feet, 31.08 sq ft to the carton. Four colours. Floats, nails or glues down.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "Light Wire Brushed European Oak" },
        { label: "Construction", value: "Engineered Wood" },
        { label: "Board size", value: "1/2″ x 7-1/2″ Random Lengths up to 6′" },
        { label: "Carton coverage", value: "31.08 Sq Ft" },
        { label: "Installation", value: "Float, Nail Down or Glue" }
      ],
      colours: [
          { name: "Morning Desert", sku: "NI-201", image: "ni-201.jpg" },
          { name: "Misty Mountain", sku: "NI-202", image: "ni-202.jpg" },
          { name: "Lost Ocean", sku: "NI-203", image: "ni-203.jpg" },
          { name: "Winter Field", sku: "NI-204", image: "ni-204.jpg" }
      ],
    },
    {
      slug: "nature-theory",
      title: "Nature Theory Collection",
      line: "engineered",
      category: "hardwood",
      description: "The same light wire-brushed European oak as Nature Impression, on a bigger board: 5/8″ thick and 9-1/2″ wide, in random lengths up to 7 feet. Two colours.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "Light Wire Brushed European Oak" },
        { label: "Construction", value: "Engineered Wood" },
        { label: "Board size", value: "5/8″ x 9-1/2″ Random Lengths up to 7′" },
        { label: "Carton coverage", value: "28.42 Sq Ft" },
        { label: "Installation", value: "Float, Nail Down or Glue" }
      ],
      colours: [
          { name: "Signature", sku: "NT-101", image: "nt-101.jpg" },
          { name: "Melody", sku: "NT-102", image: "nt-102.jpg" }
      ],
    },
    {
      slug: "carmel",
      title: "Carmel Collection",
      line: "engineered",
      category: "hardwood",
      description: "Wire-brushed European oak, 9/16″ thick and 7-1/2″ wide, in random lengths up to 6 feet. Dragon and Phoenix are the same board left smooth instead of brushed. Two colours at the end — Village by the Sea and the 5/8″ Spanish Bay — are being discontinued by Oasis; they are kept here so an old sample board can still be matched to a part number.",
      ownCopy: true,
      specs: [
        { label: "Construction", value: "Engineered Hardwood Flooring" },
        { label: "Installation", value: "Float, Nail Down or Glue" }
      ],
      colours: [
          { name: "Coast Icon", sku: "CM03C", image: "cm03c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Pebble Beach", sku: "CM04C", image: "cm04c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "El Mariachi", sku: "CM07C", image: "cm07c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Sand City", sku: "CM21C", image: "cm21c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Holiday Party", sku: "CM23C", image: "cm23c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Spanish Bay", sku: "CM26C", image: "cm26c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Star Yacht", sku: "CM27C", image: "cm27c.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Dragon", sku: "CM51", image: "cm51.jpg",
          specs: [
            { label: "Species", value: "Smooth European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Phoenix", sku: "CM52", image: "cm52.jpg",
          specs: [
            { label: "Species", value: "Smooth European Oak" },
            { label: "Board size", value: "9/16″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "23.31 Sq Ft" }
          ] },
          { name: "Village by the Sea", sku: "CM25", image: "cm25.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "5/8″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "22.82 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Spanish Bay", sku: "CM26-LY", image: "cm26-ly.jpg",
          specs: [
            { label: "Species", value: "Wire-brushed European Oak" },
            { label: "Board size", value: "5/8″ x 7 1/2″ Random Lengths up to 6′" },
            { label: "Carton coverage", value: "22.82 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] }
      ],
    },
    {
      slug: "old-carmel",
      title: "Old Carmel Collection",
      line: "engineered",
      category: "hardwood",
      description: "A wider board than Carmel — 8-3/4″ across, random lengths from 3.5 to 7 feet, wire-brushed European oak throughout. Most of the range is 9/16″ thick; Rancho Villa and Warm Land are 5/8″ and come in a larger carton. Three of the nine are being discontinued, marked below.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "Wire Brushed European Oak" },
        { label: "Construction", value: "Engineered Wood" },
        { label: "Installation", value: "Float, Nail Down or Glue" }
      ],
      colours: [
          { name: "Pleasant Valley", sku: "OC02C", image: "oc02c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] },
          { name: "Lighthouse 3", sku: "OC03C", image: "oc03c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Beach Castle", sku: "OC06C", image: "oc06c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] },
          { name: "Cottage View", sku: "OC07C", image: "oc07c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] },
          { name: "Pebble Island", sku: "OC09C", image: "oc09c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] },
          { name: "Rancho Villa", sku: "OC15", image: "oc15.jpg",
          specs: [
            { label: "Board size", value: "5/8″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "31.26 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Warm Land", sku: "OC16", image: "oc16.jpg",
          specs: [
            { label: "Board size", value: "5/8″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "31.26 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Ranch Road", sku: "OC61C", image: "oc61c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] },
          { name: "Country Ridge", sku: "OC63C", image: "oc63c.jpg",
          specs: [
            { label: "Board size", value: "9/16″ x 8 3/4″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "20.84 Sq Ft" }
          ] }
      ],
    },
    {
      slug: "seaside",
      title: "Seaside Collection",
      line: "engineered",
      category: "hardwood",
      description: "Oak and Canadian maple, 7-1/2″ wide in lengths up to 6 feet, brushed rather than smooth. Five of the ten are being discontinued, marked below. Oasis publishes the wear layer as 2 mil — ask us before you order, because on an engineered board that figure normally means 2 mm and we would rather confirm it than guess.",
      ownCopy: true,
      specs: [
        { label: "Board size", value: "7-1/2″ x up to 6′" },
        { label: "Wear layer", value: "2 mil" },
        { label: "Carton coverage", value: "31.08 Sq Ft" }
      ],
      colours: [
          { name: "Spring", sku: "SS11", image: "ss11.jpg",
          specs: [
            { label: "Species", value: "Oak" },
            { label: "Style", value: "Wire Brushed" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Anchor", sku: "SS12", image: "ss12.jpg",
          specs: [
            { label: "Species", value: "Oak" },
            { label: "Style", value: "Wire Brushed" }
          ] },
          { name: "Jingle Bell", sku: "SS13", image: "ss13.jpg",
          specs: [
            { label: "Species", value: "Oak" },
            { label: "Style", value: "Wire Brushed" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Snow", sku: "SS14", image: "ss14.jpg",
          specs: [
            { label: "Species", value: "Oak" },
            { label: "Style", value: "Wire Brushed" }
          ] },
          { name: "Breeze", sku: "SS15", image: "ss15.jpg",
          specs: [
            { label: "Species", value: "Oak" },
            { label: "Style", value: "Wire Brushed" }
          ] },
          { name: "Pearl", sku: "SS16", image: "ss16.jpg",
          specs: [
            { label: "Species", value: "Canadian Maple" },
            { label: "Style", value: "Brushed Texture" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Shell", sku: "SS17", image: "ss17.jpg",
          specs: [
            { label: "Species", value: "Canadian Maple" },
            { label: "Style", value: "Brushed Texture" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Echo", sku: "SS18", image: "ss18.jpg",
          specs: [
            { label: "Species", value: "Canadian Maple" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Summer", sku: "SS19", image: "ss19.jpg",
          specs: [
            { label: "Species", value: "Oak" }
          ] },
          { name: "Autumn", sku: "SS20", image: "ss20.jpg",
          specs: [
            { label: "Species", value: "Oak" }
          ] }
      ],
    },
    {
      slug: "premier-express-galaxy",
      title: "Premier / Express / Galaxy Collection",
      line: "engineered",
      category: "hardwood",
      description: "Oasis's distressed range, and the only part of the hardwood catalogue that is not oak: birch, walnut and maple on narrower boards. Nearly every spec changes from colour to colour, so they are listed against each one rather than at the top. Birch Mars is being discontinued.",
      ownCopy: true,
      colours: [
          { name: "American Walnut Natural (Distressed)", sku: "D5-008C", image: "d5-008c.jpg",
          specs: [
            { label: "Species", value: "Distressed Walnut" },
            { label: "Construction", value: "Engineered Hardwood Flooring" },
            { label: "Board size", value: "9/16″ x 5″ Random Lengths up to 3′" },
            { label: "Carton coverage", value: "28.70 Sq Ft" },
            { label: "Installation", value: "Float, Nail Down or Glue" }
          ] },
          { name: "Maple D Amazon", sku: "D6-E03", image: "d6-e03.jpg",
          specs: [
            { label: "Species", value: "Maple" },
            { label: "Style", value: "Distressed" },
            { label: "Top layer cutting", value: "Rotary" },
            { label: "Board size", value: "1/2″ x 6″ x up to 4′" },
            { label: "Carton coverage", value: "27.5 Sq Ft" }
          ] },
          { name: "Maple D Old English", sku: "D6-E04", image: "d6-e04.jpg",
          specs: [
            { label: "Species", value: "Maple" },
            { label: "Style", value: "Distressed" },
            { label: "Top layer cutting", value: "Rotary" },
            { label: "Board size", value: "1/2″ x 6″ x up to 4′" },
            { label: "Carton coverage", value: "27.5 Sq Ft" }
          ] },
          { name: "Birch Mars", sku: "D65-OT04", image: "d65-ot04.jpg",
          specs: [
            { label: "Species", value: "Distressed Birch" },
            { label: "Construction", value: "Engineered Hardwood Flooring" },
            { label: "Board size", value: "1/2″ x 6 1/2″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "30 Sq Ft" },
            { label: "Installation", value: "Float, Nail Down or Glue" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Birch Jupiter", sku: "D65-OT05", image: "d65-ot05.jpg",
          specs: [
            { label: "Species", value: "Distressed Birch" },
            { label: "Construction", value: "Engineered Hardwood Flooring" },
            { label: "Board size", value: "1/2″ x 6 1/2″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "30 Sq Ft" },
            { label: "Installation", value: "Float, Nail Down or Glue" }
          ] },
          { name: "Walnut Earth", sku: "D65-OT15", image: "d65-ot15.jpg",
          specs: [
            { label: "Species", value: "Distressed Walnut" },
            { label: "Construction", value: "Engineered Hardwood Flooring" },
            { label: "Board size", value: "1/2″ x 6 1/2″ Random Lengths 3.5′-7′" },
            { label: "Carton coverage", value: "30 Sq Ft" },
            { label: "Installation", value: "Float, Nail Down or Glue" }
          ] },
          { name: "American Walnut Natural (Smooth)", sku: "S5-003C", image: "s5-003c.jpg",
          specs: [
            { label: "Species", value: "Smooth Walnut" },
            { label: "Construction", value: "Engineered Hardwood Flooring" },
            { label: "Board size", value: "1/2″ x 5″ Random Lengths up to 3′" },
            { label: "Carton coverage", value: "28.70 Sq Ft" },
            { label: "Installation", value: "Float, Nail Down or Glue" }
          ] }
      ],
    },
    {
      slug: "rainbow",
      title: "Rainbow Collection",
      line: "rainbow-spc",
      category: "luxury-vinyl",
      description: "Not wood: Rainbow is Oasis's SPC, a rigid vinyl core with the pad already bonded to the back, so it lays over most subfloors without separate underlayment. Four colours on a 7″ x 48″ 5.5mm board with a 12 mil wear layer, and Off White on a larger 9″ x 60″ 6.5mm board with 20 mil. Three of the five are being discontinued.",
      ownCopy: true,
      specs: [
        { label: "Material", value: "SPC (stone-polymer composite) rigid core" }
      ],
      colours: [
          { name: "Cypress", sku: "SPC013", image: "spc013.jpg",
          specs: [
            { label: "Board size", value: "7″ x 48″ x 5.5mm (4mm+1.5mm Pad)" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Carton coverage", value: "23.64 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Wheat", sku: "SPC512", image: "spc512.jpg",
          specs: [
            { label: "Board size", value: "7″ x 48″ x 5.5mm (4mm+1.5mm Pad)" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Carton coverage", value: "23.64 Sq Ft" }
          ] },
          { name: "Vineyard", sku: "SPC691B", image: "spc691b.jpg",
          specs: [
            { label: "Board size", value: "7″ x 48″ x 5.5mm (4mm+1.5mm Pad)" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Carton coverage", value: "23.64 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Starry Night", sku: "SPC692B", image: "spc692b.jpg",
          specs: [
            { label: "Board size", value: "7″ x 48″ x 5.5mm (4mm+1.5mm Pad)" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Carton coverage", value: "23.64 Sq Ft" },
            { label: "Availability", value: "Being discontinued by Oasis — check with us before ordering" }
          ] },
          { name: "Off White", sku: "SPC9202N", image: "spc9202n.jpg",
          specs: [
            { label: "Board size", value: "9″ x 60″ x 6.5mm (5mm+1.5mm Pad)" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Carton coverage", value: "22.36 Sq Ft" }
          ] }
      ],
    },
    ],
  },
  {
    slug: 'instride-surfaces',
    name: 'InStride Surfaces',
    site: 'https://instridesurfaces.com',
    blurb:
      'Rigid 12mm laminate on an HDF core with the pad already attached, embossed in register so the texture follows the grain. Ten colours in the NexGen line.',
    imageDir: 'instride',
    lines: [
      { key: "nexgen", label: "NexGen", category: "laminate" },
    ],
    collections: [
    {
      slug: "nexgen",
      title: "NexGen",
      line: "nexgen",
      category: "laminate",
      description: "NexGen is InStride's 12mm laminate: a high-density fibreboard core with a 2mm pad bonded underneath, so it lays over a subfloor without separate underlayment. Rated AC4 for busy domestic rooms, embossed in register so the surface texture lines up with the printed grain, and finished with a pressed bevel on a click-lock system.",
      specs: [
        { label: "Thickness", value: "12.0 mm (10 mm HDF waxed core + 2 mm HD pad)" },
        { label: "AC rating", value: "AC4" },
        { label: "Plank width", value: "9.4\"" },
        { label: "Plank length", value: "60\"" },
        { label: "Edge", value: "Pressed / pillowed bevel" },
        { label: "Texture", value: "Embossed in register (EIR), A+B film prints" },
        { label: "Installation", value: "Locking click system" }
      ],
      colours: [
          { name: "Glacial Linen Oak", sku: "NG200", image: "ng200.jpg" },
          { name: "Hearthstone", sku: "NG201", image: "ng201.jpg" },
          { name: "Orris", sku: "NG202", image: "ng202.jpg" },
          { name: "Santana", sku: "NG203", image: "ng203.jpg" },
          { name: "Plumed Maple", sku: "NG204", image: "ng204.jpg" },
          { name: "Golden Dahlia", sku: "NG205", image: "ng205.jpg" },
          { name: "Halo Oak", sku: "NG206", image: "ng206.jpg" },
          { name: "Caldera Ash", sku: "NG207", image: "ng207.jpg" },
          { name: "Opaled Hickory", sku: "NG208", image: "ng208.jpg" },
          { name: "Reclaimed Aspen", sku: "NG209", image: "ng209.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'alana',
    name: 'Alana',
    site: 'https://alanafloor.com',
    blurb:
      'A 12mm laminate range in eighteen colours, nearly all of it oak, from a pale limed white through to a dark walnut. AC4 rated with a painted bevel and a UNILIN click joint.',
    imageDir: 'alana',
    lines: [
      { key: "12mm-laminate", label: "12 mm Laminate", category: "laminate" },
    ],
    collections: [
    {
      slug: "12mm-laminate",
      title: "12 mm Laminate",
      line: "12mm-laminate",
      category: "laminate",
      description: "Alana's 12mm laminate: an AC4 wear rating, a painted bevel on all four sides and a UNILIN click joint, with no pad attached — so an underlayment goes down first. Most of the range is the same 59.65\" x 9.37\" plank; two colours come longer and wider, and the size is listed against each one.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "AC rating", value: "AC4" },
        { label: "Edge", value: "Painted bevel" },
        { label: "Underlayment", value: "None attached" },
        { label: "Installation", value: "UNILIN click system" }
      ],
      colours: [
          { name: "Darvin Oak", sku: "AL1201", image: "al1201.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Vanta Oak", sku: "AL1202", image: "al1202.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Calynda Oak", sku: "AL1203", image: "al1203.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Oslo Grey", sku: "AL1211", image: "al1211.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Sterling Grey", sku: "AL1212", image: "al1212.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Monterrey", sku: "AL1221", image: "al1221.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Sanibel", sku: "AL1222", image: "al1222.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Caribbean", sku: "AL1223", image: "al1223.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Relic", sku: "AL1224", image: "al1224.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "23.28" }
          ] },
          { name: "Santorini", sku: "AL1261", image: "al1261.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Tokyo", sku: "AL1262", image: "al1262.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Olympia", sku: "AL1263", image: "al1263.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Athena", sku: "AL1265", image: "al1265.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Zeus", sku: "AL1266", image: "al1266.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Golden Mesa Oak", sku: "AL1267", image: "al1267.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Golden Ridge Oak AB", sku: "AL1268", image: "al1268.jpg",
          specs: [
            { label: "Plank size", value: "59.65\" × 9.37\"" },
            { label: "Sq ft per box", value: "19.41" }
          ] },
          { name: "Coastal Natural Oak AB", sku: "AL1272", image: "al1272.jpg",
          specs: [
            { label: "Plank size", value: "72\" × 9.3\"" },
            { label: "Sq ft per box", value: "23.31" }
          ] },
          { name: "Grand Oak AB", sku: "AL1288", image: "al1288.jpg",
          specs: [
            { label: "Plank size", value: "88\" × 11.73\"" },
            { label: "Sq ft per box", value: "28.74" }
          ] }
      ],
    }
    ],
  },
  {
    slug: 'country-wood-flooring',
    name: 'Country Wood Flooring',
    site: 'https://www.countrywoodfloor.com',
    blurb:
      'A wholesaler in business since 1999. Their Oceanside collection is the waterproof laminate: eighteen colours across two ranges, all 12 mm.',
    imageDir: 'countrywood',
    lines: [
      { key: "oceanside", label: "Oceanside Collection", category: "laminate" },
    ],
    collections: [
    {
      slug: "classic-wood",
      title: "Classic Wood Laminate",
      line: "oceanside",
      category: "laminate",
      description: "Twelve colours named after the species they copy — Mahogany, American Walnut, Canadian Maple, French Oak. All 12 mm, waterproof core, and the only thing that changes between them is the plank length: one comes in 4 ft, seven in 5 ft and four in 6 ft, so the length is listed against each colour.",
      specs: [
        { label: "Thickness", value: "12 mm" }
      ],
      colours: [
          { name: "Mahogany", sku: "L05001", image: "l05001.jpg",
          specs: [
            { label: "Plank length", value: "4 feet" }
          ] },
          { name: "American Pecan", sku: "L05002", image: "l05002.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "American Walnut", sku: "L05003", image: "l05003.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "Canadian Maple", sku: "L05004", image: "l05004.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "Dublin Oak", sku: "L05005", image: "l05005.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "Midwest Hickory", sku: "L05006", image: "l05006.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "Northern Red Oak", sku: "L05007", image: "l05007.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "White Ash", sku: "L05008", image: "l05008.jpg",
          specs: [
            { label: "Plank length", value: "5 feet" }
          ] },
          { name: "Australian Timber", sku: "L06001", image: "l06001.jpg",
          specs: [
            { label: "Plank length", value: "6 feet" }
          ] },
          { name: "French Oak", sku: "L06002", image: "l06002.jpg",
          specs: [
            { label: "Plank length", value: "6 feet" }
          ] },
          { name: "Hard Maple", sku: "L06003", image: "l06003.jpg",
          specs: [
            { label: "Plank length", value: "6 feet" }
          ] },
          { name: "Maryland Oak", sku: "L06004", image: "l06004.jpg",
          specs: [
            { label: "Plank length", value: "6 feet" }
          ] }
      ],
    },
    {
      slug: "diamond",
      title: "Diamond Laminate",
      line: "oceanside",
      category: "laminate",
      description: "Six colours named after Atlantic barrier islands — Amelia, Block, Hatteras, Kiawah, Nantucket and Padre. All 12 mm on a 4 ft plank, waterproof core.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Plank length", value: "4 feet" }
      ],
      colours: [
          { name: "Amelia Island", sku: "L01001", image: "l01001.jpg" },
          { name: "Block Island", sku: "L01002", image: "l01002.jpg" },
          { name: "Hatteras Island", sku: "L01003", image: "l01003.jpg" },
          { name: "Kiawah Island", sku: "L01004", image: "l01004.jpg" },
          { name: "Nantucket", sku: "L01005", image: "l01005.jpg" },
          { name: "Padre Island", sku: "L01006", image: "l01006.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'tecsun',
    name: 'Tecsun',
    site: 'http://www.tecsunflooring.com',
    blurb:
      'A City of Industry manufacturer, so the warehouse is a short drive from the showroom. Nine laminate collections, all 12mm, from a two-colour walnut range up to an eight-colour waterproof one.',
    imageDir: 'tecsun',
    lines: [
      { key: "laminate", label: "Laminate", category: "laminate" },
    ],
    collections: [
    {
      slug: "pacific-coast",
      title: "Pacific Coast",
      line: "laminate",
      category: "laminate",
      description: "Six colours on Tecsun's longest, widest laminate plank — 72-5/8 inches by 9-1/4. Sold as water-resistant, with a 50-year residential warranty.",
      specs: [
        { label: "Floor type", value: "Water-resistant laminate" },
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "72-5/8\" x 9-1/4\"" },
        { label: "Residential warranty", value: "50 years" },
        { label: "Commercial warranty", value: "10 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Miramar", sku: "PC1611", image: "pc1611.jpg" },
          { name: "La Quintana", sku: "PC1612", image: "pc1612.jpg" },
          { name: "Del Ray", sku: "PC1613", image: "pc1613.jpg" },
          { name: "Mesa", sku: "PC1614", image: "pc1614.jpg" },
          { name: "Vallarta", sku: "PC1615", image: "pc1615.jpg" },
          { name: "Vista", sku: "PC1616", image: "pc1616.jpg" }
      ],
    },
    {
      slug: "atlantic-coast",
      title: "Atlantic Coast",
      line: "laminate",
      category: "laminate",
      description: "Five colours named after east-coast beaches, on a 59-7/16 by 9-1/4 inch plank. Water-resistant, 50-year residential warranty.",
      specs: [
        { label: "Floor type", value: "Water-resistant laminate" },
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "59-7/16\" x 9-1/4\"" },
        { label: "Residential warranty", value: "50 years" },
        { label: "Commercial warranty", value: "10 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Daytona Beach", sku: "AC1501", image: "ac1501.jpg" },
          { name: "Folly Beach", sku: "AC1502", image: "ac1502.jpg" },
          { name: "Myrtle Beach", sku: "AC1503", image: "ac1503.jpg" },
          { name: "South Beach", sku: "AC1504", image: "ac1504.jpg" },
          { name: "Virginia Beach", sku: "AC1505", image: "ac1505.jpg" }
      ],
    },
    {
      slug: "boston-lake",
      title: "Boston Lake",
      line: "laminate",
      category: "laminate",
      description: "The largest of the laminate collections at eight colours. Tecsun calls this one waterproof rather than water-resistant. Plank width, edge and surface style change from colour to colour, so each is listed against its own swatch.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Finish", value: "Matte" },
        { label: "Variation", value: "High" },
        { label: "Residential warranty", value: "25 years" },
        { label: "Commercial warranty", value: "12 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Arlington Lake", sku: "BL23601", image: "bl23601.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 6-1/2\"" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Style", value: "Distressed/embossed" }
          ] },
          { name: "Bristol Lake", sku: "BL21721", image: "bl21721.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 7-11/16\"" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Style", value: "Embossed" }
          ] },
          { name: "Cedar Lake", sku: "BL21726", image: "bl21726.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 7-11/16\"" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Style", value: "Embossed" }
          ] },
          { name: "Louisa Lake", sku: "BL23602", image: "bl23602.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 6-1/2\"" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Style", value: "Distressed/embossed" }
          ] },
          { name: "Mystic Lake", sku: "BL23501", image: "bl23501.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 6-1/2\"" },
            { label: "Edge", value: "Pressed edge" },
            { label: "Style", value: "Distressed/embossed" }
          ] },
          { name: "Paradise Lake", sku: "BL23997", image: "bl23997.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 6-3/8\"" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Style", value: "Distressed" }
          ] },
          { name: "Pearce Lake", sku: "BL23989", image: "bl23989.jpg",
          specs: [
            { label: "Plank size", value: "47-7/8\" x 5-11/16\"" },
            { label: "Edge", value: "Pressed edge" },
            { label: "Style", value: "Distressed" }
          ] },
          { name: "Sunset Lake", sku: "BL23995", image: "bl23995.jpg",
          specs: [
            { label: "Plank size", value: "47-23/32\" x 5-11/16\"" },
            { label: "Edge", value: "Pressed edge" },
            { label: "Style", value: "Distressed" }
          ] }
      ],
    },
    {
      slug: "crystal-cove",
      title: "Crystal Cove",
      line: "laminate",
      category: "laminate",
      description: "Six colours on a 47-7/8 by 7-3/4 inch plank. Tecsun publishes only the size and thickness for this collection — call us for the rest.",
      specs: [
        { label: "Floor type", value: "Laminate" },
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "47-7/8\" x 7-3/4\"" }
      ],
      colours: [
          { name: "Jade Cove", sku: "CC21101", image: "cc21101.jpg" },
          { name: "Shipwreck", sku: "CC21601", image: "cc21601.jpg" },
          { name: "Emerald Bay", sku: "CC21602", image: "cc21602.jpg" },
          { name: "Mcway Cove", sku: "CC21605", image: "cc21605.jpg" },
          { name: "Timber Cove", sku: "CC21606", image: "cc21606.jpg" },
          { name: "Moss Cove", sku: "CC21715", image: "cc21715.jpg" }
      ],
    },
    {
      slug: "california-lakes",
      title: "California Lakes",
      line: "laminate",
      category: "laminate",
      description: "Five colours named after Californian lakes. The plank width and the warranty change from colour to colour, so both are listed against each swatch.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Plank length", value: "47-7/8\"" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Lake Arrowhead", sku: "CL21705", image: "cl21705.jpg",
          specs: [
            { label: "Floor type", value: "Water-resistant laminate" },
            { label: "Plank width", value: "7-1/2\"" },
            { label: "Residential warranty", value: "50 years" },
            { label: "Commercial warranty", value: "10 years" }
          ] },
          { name: "Lake Elsinore", sku: "CL21707", image: "cl21707.jpg",
          specs: [
            { label: "Floor type", value: "Water-resistant laminate" },
            { label: "Plank width", value: "7-3/4\"" },
            { label: "Residential warranty", value: "50 years" },
            { label: "Commercial warranty", value: "10 years" }
          ] },
          { name: "Lake June", sku: "CL21708", image: "cl21708.jpg",
          specs: [
            { label: "Floor type", value: "Laminate" },
            { label: "Plank width", value: "6-1/2\"" },
            { label: "Residential warranty", value: "35 years" },
            { label: "Commercial warranty", value: "12 years" }
          ] },
          { name: "Lake Sanoma", sku: "CL21803", image: "cl21803.jpg",
          specs: [
            { label: "Floor type", value: "Water-resistant laminate" },
            { label: "Plank width", value: "7-3/4\"" },
            { label: "Residential warranty", value: "50 years" },
            { label: "Commercial warranty", value: "10 years" }
          ] },
          { name: "Lake Tahoe", sku: "CL21807", image: "cl21807.jpg",
          specs: [
            { label: "Floor type", value: "Water-resistant laminate" },
            { label: "Plank width", value: "6-9/16\"" },
            { label: "Residential warranty", value: "50 years" },
            { label: "Commercial warranty", value: "10 years" }
          ] }
      ],
    },
    {
      slug: "california-island",
      title: "California Island",
      line: "laminate",
      category: "laminate",
      description: "Four colours on a 47-7/8 by 7-3/4 inch plank. The warranty differs on every one, so it sits against each swatch.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "47-7/8\" x 7-3/4\"" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Angel Island", sku: "CI2301", image: "ci2301.jpg",
          specs: [
            { label: "Residential warranty", value: "35 years" },
            { label: "Commercial warranty", value: "5 years" }
          ] },
          { name: "Catalina Island", sku: "CI2302", image: "ci2302.jpg",
          specs: [
            { label: "Residential warranty", value: "30 years" },
            { label: "Commercial warranty", value: "5 years" }
          ] },
          { name: "Coronado Island", sku: "CI2303", image: "ci2303.jpg",
          specs: [
            { label: "Residential warranty", value: "30 years" },
            { label: "Commercial warranty", value: "5 years" }
          ] },
          { name: "Santa Rosa", sku: "CI21905", image: "ci21905.jpg",
          specs: [
            { label: "Residential warranty", value: "25 years" },
            { label: "Commercial warranty", value: "12 years" }
          ] }
      ],
    },
    {
      slug: "agean-islands",
      title: "Agean Islands",
      line: "laminate",
      category: "laminate",
      description: "Two colours, and the most fully specified of the laminate collections: AC4, embossed in register, a Valinge locking joint and a water-resistant micro bevel on all four sides.",
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "47-7/8\" x 7-3/4\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Surface", value: "Embossed in register (EIR)" },
        { label: "Finish", value: "Matte, 8-10% gloss" },
        { label: "Edge", value: "Water-resistant micro bevel, all sides" },
        { label: "Locking system", value: "Valinge" },
        { label: "Sq ft per box", value: "17.96" },
        { label: "Residential warranty", value: "50 years" },
        { label: "Commercial warranty", value: "10 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Hydra", sku: "AI2203", image: "ai2203.jpg" },
          { name: "Milos", sku: "AI2204", image: "ai2204.jpg" }
      ],
    },
    {
      slug: "farmers-harvest",
      title: "Farmers Harvest",
      line: "laminate",
      category: "laminate",
      description: "Two walnut colours on a 47-7/8 by 6-3/8 inch plank, micro-bevelled on four sides with a matte finish.",
      specs: [
        { label: "Floor type", value: "Laminate" },
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "47-7/8\" x 6-3/8\"" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Finish", value: "Matte" },
        { label: "Variation", value: "High" },
        { label: "Residential warranty", value: "25 years" },
        { label: "Commercial warranty", value: "12 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Espresso Walnut", sku: "FH3027", image: "fh3027.jpg" },
          { name: "Coffee Walnut", sku: "FH3025", image: "fh3025.jpg" }
      ],
    },
    {
      slug: "niagara-falls",
      title: "Niagara Falls",
      line: "laminate",
      category: "laminate",
      description: "Tecsun lists one colour in this collection — Swirling Rapids, on a 47-7/8 by 7-3/4 inch plank.",
      specs: [
        { label: "Floor type", value: "Laminate" },
        { label: "Thickness", value: "12 mm" },
        { label: "Plank size", value: "47-7/8\" x 7-3/4\"" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Finish", value: "Matte" },
        { label: "Variation", value: "High" },
        { label: "Residential warranty", value: "25 years" },
        { label: "Commercial warranty", value: "12 years" },
        { label: "Installation", value: "Floating, on or above grade" }
      ],
      colours: [
          { name: "Swirling Rapids", sku: "NF1903", image: "nf1903.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'eternity',
    name: 'Eternity',
    site: 'https://eternityflooring.com',
    blurb:
      'Waterproof performance laminate in nine collections and ninety-one colours, made in the USA, Spain and France. Three of them are AC6 - the highest residential abrasion class - and two come with the acoustic pad already attached.',
    imageDir: 'eternity',
    lines: [
      { key: "laminate", label: "Waterproof Performance Laminate", category: "laminate" },
    ],
    collections: [
    {
      slug: "proof-xl-10mm",
      title: "Proof XL 10mm",
      line: "laminate",
      category: "laminate",
      description: "A 10mm solid core on a 9 by 72 inch plank. AC4, matte aluminium-oxide wear layer, FloorScore certified. Underlayment goes down first - there is no pad attached.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Core", value: "High-density wood-based" },
        { label: "Thickness", value: "10 mm (underlayment required)" },
        { label: "Plank size", value: "72\" x 9\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Finish", value: "Matte aluminium-oxide wear layer" },
        { label: "Certification", value: "FloorScore" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "5 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Mist", sku: "ETPXL623", image: "etpxl623.jpg" },
          { name: "Whisper", sku: "ETPXL620", image: "etpxl620.jpg" },
          { name: "Ash", sku: "ETPXL617", image: "etpxl617.jpg" },
          { name: "Willow", sku: "ETPXL618", image: "etpxl618.jpg" },
          { name: "Blush", sku: "ETPXL624", image: "etpxl624.jpg" },
          { name: "Bliss", sku: "ETPXL613", image: "etpxl613.jpg" },
          { name: "Bode", sku: "ETPXL616", image: "etpxl616.jpg" },
          { name: "Cashmere", sku: "ETPXL615", image: "etpxl615.jpg" },
          { name: "Mellow", sku: "ETPXL621", image: "etpxl621.jpg" },
          { name: "Breeze", sku: "ETPXL619", image: "etpxl619.jpg" },
          { name: "Dawn", sku: "ETPXL614", image: "etpxl614.jpg" },
          { name: "Coral", sku: "ETPXL622", image: "etpxl622.jpg" }
      ],
    },
    {
      slug: "proof-xl-12mm",
      title: "Proof XL 12mm",
      line: "laminate",
      category: "laminate",
      description: "The same 9 by 72 inch plank as Proof XL 10mm, in a 12mm core.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Core", value: "High-density wood-based" },
        { label: "Thickness", value: "12 mm (underlayment required)" },
        { label: "Plank size", value: "72\" x 9\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Finish", value: "Matte aluminium-oxide wear layer" },
        { label: "Certification", value: "FloorScore" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "5 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Campari", sku: "ETPXL101", image: "etpxl101.jpg" },
          { name: "Monarch", sku: "ETPXL102", image: "etpxl102.jpg" },
          { name: "Aperol", sku: "ETPXL103", image: "etpxl103.jpg" },
          { name: "Bijou", sku: "ETPXL104", image: "etpxl104.jpg" },
          { name: "Vesper", sku: "ETPXL105", image: "etpxl105.jpg" },
          { name: "Reviver", sku: "ETPXL106", image: "etpxl106.jpg" },
          { name: "Manhattan", sku: "ETPXL107", image: "etpxl107.jpg" },
          { name: "Bellini", sku: "ETPXL108", image: "etpxl108.jpg" },
          { name: "Sazerac", sku: "ETPXL109", image: "etpxl109.jpg" },
          { name: "Old Fashioned", sku: "ETPXL110", image: "etpxl110.jpg" },
          { name: "Amaretto", sku: "ETPXL111", image: "etpxl111.jpg" },
          { name: "Boulevardier", sku: "ETPXL112", image: "etpxl112.jpg" }
      ],
    },
    {
      slug: "proof-10mm",
      title: "Proof 10mm",
      line: "laminate",
      category: "laminate",
      description: "The shorter Proof plank - 9 by 48 inches, 10mm core, AC4.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Core", value: "High-density wood-based" },
        { label: "Thickness", value: "10 mm (underlayment required)" },
        { label: "Plank size", value: "48\" x 9\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Finish", value: "Matte aluminium-oxide wear layer" },
        { label: "Certification", value: "FloorScore" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "5 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Chesapeake", sku: "ETPF31", image: "etpf31.jpg" },
          { name: "Kohler", sku: "ETPF35", image: "etpf35.jpg" },
          { name: "Camden", sku: "ETPF32", image: "etpf32.jpg" },
          { name: "Siena", sku: "ETPF40", image: "etpf40.jpg" },
          { name: "Savannah", sku: "ETPF30", image: "etpf30.jpg" },
          { name: "Beaufort", sku: "ETPF37", image: "etpf37.jpg" },
          { name: "Luna", sku: "ETPF43", image: "etpf43.jpg" },
          { name: "Hudson", sku: "ETPF36", image: "etpf36.jpg" },
          { name: "Nova", sku: "ETPF41", image: "etpf41.jpg" },
          { name: "Calistoga", sku: "ETPF33", image: "etpf33.jpg" },
          { name: "Stowe", sku: "ETPF34", image: "etpf34.jpg" },
          { name: "Ariya", sku: "ETPF42", image: "etpf42.jpg" }
      ],
    },
    {
      slug: "voila-5g",
      title: "Voila 5G",
      line: "laminate",
      category: "laminate",
      description: "Made in France, and the only collection here on a Valinge 5G locking joint. AC6 - the highest residential abrasion class - with four-sided painted bevels and an ultra-matte low sheen.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Made in", value: "France" },
        { label: "Core", value: "Solid 10 mm high-density wood-based" },
        { label: "Thickness", value: "10 mm (underlayment required)" },
        { label: "Plank size", value: "50.62\" x 8.43\"" },
        { label: "AC rating", value: "AC6" },
        { label: "Edge", value: "Four-sided painted bevel" },
        { label: "Finish", value: "Ultra-matte low sheen" },
        { label: "Locking system", value: "Valinge 5G" },
        { label: "Sq ft per carton", value: "20.77" },
        { label: "Certification", value: "CARB2 compliant" },
        { label: "Residential warranty", value: "35-year limited" },
        { label: "Commercial warranty", value: "10-year limited" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Carmel Oak", sku: "ETFR301", image: "etfr301.jpg" },
          { name: "Castanea", sku: "ETFR308", image: "etfr308.jpg" },
          { name: "Ivory Oak", sku: "ETFR306", image: "etfr306.jpg" },
          { name: "Lady Oak", sku: "ETFR304", image: "etfr304.jpg" },
          { name: "Molly", sku: "ETFR311", image: "etfr311.jpg" },
          { name: "Montana Hickory", sku: "ETFR309", image: "etfr309.jpg" },
          { name: "Ontario", sku: "ETFR303", image: "etfr303.jpg" },
          { name: "Sirocco", sku: "ETFR302", image: "etfr302.jpg" },
          { name: "Spenser Oak", sku: "ETFR307", image: "etfr307.jpg" },
          { name: "Western Oak", sku: "ETFR305", image: "etfr305.jpg" },
          { name: "White Bastide", sku: "ETFR312", image: "etfr312.jpg" },
          { name: "Yellowstone Hickory", sku: "ETFR310", image: "etfr310.jpg" }
      ],
    },
    {
      slug: "santiago-xl",
      title: "Santiago XL",
      line: "laminate",
      category: "laminate",
      description: "Made in Spain, AC6, PVC-free and PEFC certified, on a 9-1/2 by 70 inch plank. Carries a 15-year light commercial warranty - three times the Proof collections.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Made in", value: "Spain" },
        { label: "Core", value: "High-density wood-based, PVC-free" },
        { label: "Thickness", value: "10 mm (underlayment required)" },
        { label: "Plank size", value: "70\" (1780 mm) x 9-1/2\" (241 mm)" },
        { label: "AC rating", value: "AC6" },
        { label: "Finish", value: "Ultra low gloss, aluminium-oxide wear layer" },
        { label: "Certification", value: "PVC-free; PEFC certified" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "15 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Ines", sku: "SA23109", image: "sa23109.jpg" },
          { name: "Maya", sku: "SA23115", image: "sa23115.jpg" },
          { name: "Blanca", sku: "SA23102", image: "sa23102.jpg" },
          { name: "Ciela", sku: "SA23104", image: "sa23104.jpg" },
          { name: "Solana", sku: "SA23103", image: "sa23103.jpg" },
          { name: "Mariposa", sku: "SA23111", image: "sa23111.jpg" },
          { name: "Arlo", sku: "SA23112", image: "sa23112.jpg" },
          { name: "Alba", sku: "SA23105", image: "sa23105.jpg" }
      ],
    },
    {
      slug: "sequoia-xl",
      title: "Sequoia XL",
      line: "laminate",
      category: "laminate",
      description: "Santiago's sibling, also Spanish and AC6, but embossed in register so the surface texture follows the printed grain.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Made in", value: "Spain" },
        { label: "Core", value: "High-density wood-based, PVC-free" },
        { label: "Thickness", value: "10 mm (underlayment required)" },
        { label: "Plank size", value: "70\" (1780 mm) x 9-1/2\" (241 mm)" },
        { label: "AC rating", value: "AC6" },
        { label: "Surface", value: "Synchronised embossed in register (EIR)" },
        { label: "Finish", value: "Ultra low gloss, aluminium-oxide wear layer" },
        { label: "Certification", value: "PVC-free; PEFC certified" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "15 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Alta Sierra", sku: "SE72017", image: "se72017.jpg" },
          { name: "Cliff Creek", sku: "SE72010", image: "se72010.jpg" },
          { name: "Eagle Scout", sku: "SE72014", image: "se72014.jpg" },
          { name: "Empire", sku: "SE72013", image: "se72013.jpg" },
          { name: "Florence Peak", sku: "SE72019", image: "se72019.jpg" },
          { name: "Mineral Peak", sku: "SE72012", image: "se72012.jpg" },
          { name: "Spring Lake", sku: "SE72018", image: "se72018.jpg" },
          { name: "Timber Gap", sku: "SE72011", image: "se72011.jpg" }
      ],
    },
    {
      slug: "hyperion-xxl",
      title: "Hyperion XXL",
      line: "laminate",
      category: "laminate",
      description: "Laid in random lengths - 89, 60 and 30 inch planks in the same box - on a 12mm core, for a floor that reads less repetitive.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Core", value: "High-density wood-based" },
        { label: "Thickness", value: "12 mm (underlayment required)" },
        { label: "Plank width", value: "9-1/4\"" },
        { label: "Plank length", value: "Random: 89\", 60\", 30\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Finish", value: "Matte aluminium-oxide wear layer" },
        { label: "Certification", value: "FloorScore" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "5 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Arthur", sku: "ETXXL08", image: "etxxl08.jpg" },
          { name: "Euclid", sku: "ETXXL06", image: "etxxl06.jpg" },
          { name: "Boole", sku: "ETXXL05", image: "etxxl05.jpg" },
          { name: "Stagg", sku: "ETXXL04", image: "etxxl04.jpg" },
          { name: "Sherman", sku: "ETXXL01", image: "etxxl01.jpg" },
          { name: "Pershing", sku: "ETXXL03", image: "etxxl03.jpg" },
          { name: "Monroe", sku: "ETXXL02", image: "etxxl02.jpg" },
          { name: "Nelder", sku: "ETXXL07", image: "etxxl07.jpg" }
      ],
    },
    {
      slug: "aquafi",
      title: "AquaFi",
      line: "laminate",
      category: "laminate",
      description: "Made in the USA with a 2mm acoustical pad already attached, so nothing goes down underneath. PVC-free, no added formaldehyde, GreenGuard Gold certified.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Made in", value: "USA" },
        { label: "Core", value: "High-density wood-based, PVC-free" },
        { label: "Thickness", value: "10 mm or 12 mm, incl. 2 mm acoustical pad attached" },
        { label: "Plank size", value: "48\" x 8.03\"" },
        { label: "AC rating", value: "AC4" },
        { label: "Finish", value: "Matte aluminium-oxide wear layer" },
        { label: "Certification", value: "GreenGuard Gold" },
        { label: "Residential warranty", value: "Limited lifetime" },
        { label: "Commercial warranty", value: "5 years" },
        { label: "Installation", value: "Floating; above, on or below grade" }
      ],
      colours: [
          { name: "Greenbrier", sku: "ETUSLI-22004", image: "etusli-22004.jpg" },
          { name: "Broadmoor", sku: "ETUSLI-22010", image: "etusli-22010.jpg" },
          { name: "Merion", sku: "ETUSLI-22011", image: "etusli-22011.jpg" },
          { name: "Cabot", sku: "ETUSLI-22012", image: "etusli-22012.jpg" },
          { name: "Sagamore", sku: "ETUSLI-22013", image: "etusli-22013.jpg" },
          { name: "Oakmont", sku: "ETUSLI-22080", image: "etusli-22080.jpg" },
          { name: "Streamsong", sku: "ETUSLI-22001", image: "etusli-22001.jpg" },
          { name: "Bandon", sku: "ETUSLI-22002", image: "etusli-22002.jpg" },
          { name: "Pinehurst", sku: "ETUSLI-22003", image: "etusli-22003.jpg" },
          { name: "Somerset", sku: "ETUSLI-22020", image: "etusli-22020.jpg" },
          { name: "Kingsley", sku: "ETUSLI-22021", image: "etusli-22021.jpg" }
      ],
    },
    {
      slug: "ecodense",
      title: "EcoDense",
      line: "laminate",
      category: "laminate",
      description: "Made in the USA from over 90% sustainable or renewable material, with a 2mm acoustical pad attached. The most fully specified collection here - Eternity publishes carton coverage, pieces per carton and edge profile.",
      specs: [
        { label: "Type", value: "Waterproof performance laminate" },
        { label: "Made in", value: "USA" },
        { label: "Core", value: "Wood core composite, PVC-free" },
        { label: "Thickness", value: "9 mm, incl. 2 mm acoustical pad attached" },
        { label: "Plank size", value: "50.79\" x 9.45\"" },
        { label: "Edge", value: "Ultra micro painted bevel" },
        { label: "Finish", value: "Ultra-matte, aluminium-oxide wear layer" },
        { label: "Sq ft per carton", value: "23.33 (7 planks)" },
        { label: "Eco content", value: "Over 90% sustainable or renewable" },
        { label: "Certification", value: "GreenGuard Gold; CARB Phase 2 & TSCA Title VI" }
      ],
      colours: [
          { name: "Limestone", sku: "ECO-31001", image: "eco-31001.jpg" },
          { name: "Knox", sku: "ECO-31002", image: "eco-31002.jpg" },
          { name: "Corsica", sku: "ECO-31003", image: "eco-31003.jpg" },
          { name: "Silgo", sku: "ECO-31004", image: "eco-31004.jpg" },
          { name: "Toby", sku: "ECO-31005", image: "eco-31005.jpg" },
          { name: "Fisher", sku: "ECO-31006", image: "eco-31006.jpg" },
          { name: "Seneca", sku: "ECO-31007", image: "eco-31007.jpg" },
          { name: "Millstone", sku: "ECO-31008", image: "eco-31008.jpg" }
      ],
    }
    ],
  },
  {
    slug: 'coretec',
    name: 'COREtec',
    site: 'https://coretecfloors.com',
    blurb:
      'The brand that invented rigid-core vinyl, and one of the lines on the showroom floor. Every board comes with the underlayment already attached - cork on almost all of it - and every one is waterproof and fits above, on or below grade.',
    imageDir: 'coretec',
    lines: [
      { key: "originals", label: "COREtec Originals (WPC)", category: "luxury-vinyl" },
      { key: "pro", label: "COREtec Pro (SPC)", category: "luxury-vinyl" },
      { key: "tile", label: "COREtec Tile", category: "luxury-vinyl" }
    ],
    collections: [
    {
      slug: "originals",
      title: "COREtec Originals",
      line: "originals",
      category: "luxury-vinyl",
      description: "The original WPC range: a waterproof foamed core with cork already attached, pressed bevel, in 12mm and 8mm.",
      specs: [
        { label: "Core", value: "Waterproof Foamed Core" },
        { label: "Construction", value: "Coretec Residential WPC" },
        { label: "Edge", value: "Pressed bevel" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Autumn Oak", sku: "CR504_02116", image: "cr504-02116.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Bourbon Maple", sku: "CR506_03052", image: "cr506-03052.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Butterscotch Oak", sku: "CR504_04069", image: "cr504-04069.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Canyon Oak", sku: "CR507_02117", image: "cr507-02117.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "21.27" }
          ] },
          { name: "Cinnamon Bark Oak", sku: "CR504_03047", image: "cr504-03047.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Coastal Dune Maple", sku: "CR506_05114", image: "cr506-05114.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Crimson Flame Oak", sku: "CR504_03049", image: "cr504-03049.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Deep Saddle Walnut", sku: "CR507_03051", image: "cr507-03051.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "21.27" }
          ] },
          { name: "Espresso Mist Maple", sku: "CR506_04071", image: "cr506-04071.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Harvest Haze Oak", sku: "CR507_05112", image: "cr507-05112.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "21.27" }
          ] },
          { name: "Mocha Field Oak", sku: "CR504_02115", image: "cr504-02115.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Obsidian Oak", sku: "CR504_03050", image: "cr504-03050.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Pearlwood Walnut", sku: "CR507_05111", image: "cr507-05111.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "21.27" }
          ] },
          { name: "Sandstone Maple", sku: "CR506_05113", image: "cr506-05113.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Silken Timber Oak", sku: "CR504_05110", image: "cr504-05110.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Smoky Linen Oak", sku: "CR504_07048", image: "cr504-07048.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Soft Taupe Oak", sku: "CR504_04068", image: "cr504-04068.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Sorrel Oak", sku: "CR502_05082", image: "cr502-05082.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "23.49" }
          ] },
          { name: "Sunlit Pine", sku: "CR502_05081", image: "cr502-05081.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "23.49" }
          ] },
          { name: "Truffle Brown Oak", sku: "CR504_03048", image: "cr504-03048.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x lengths of 30\", 42\" and 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "17.8" }
          ] },
          { name: "Vanilla Grove Maple", sku: "CR506_08020", image: "cr506-08020.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Vintage Oak", sku: "CR502_04059", image: "cr502-04059.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "23.49" }
          ] },
          { name: "Washed Pine", sku: "CR502_08015", image: "cr502-08015.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "23.49" }
          ] },
          { name: "Weathered Oak", sku: "CR502_02076", image: "cr502-02076.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "23.49" }
          ] },
          { name: "Whiskey Oak", sku: "CR507_04070", image: "cr507-04070.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Sq ft per carton", value: "21.27" }
          ] }
      ],
    },
    {
      slug: "originals-classics",
      title: "COREtec Originals Classics",
      line: "originals",
      category: "luxury-vinyl",
      description: "The entry point into COREtec - a micro-bevelled plank from 5 to 9 inches wide, cork attached, 6.5 to 8.1mm.",
      specs: [
        { label: "Core", value: "Waterproof Foamed Core" },
        { label: "Construction", value: "Coretec Residential WPC" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Alabaster Oak", sku: "VV024_00706", image: "vv024-00706.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Antique Oak", sku: "VV023_05057", image: "vv023-05057.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Ashton Woods Oak", sku: "VV023_00570", image: "vv023-00570.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Baywood Oak", sku: "VV023_00571", image: "vv023-00571.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Belford Oak", sku: "VV023_03034", image: "vv023-03034.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Blackstone Oak", sku: "VV024_00707", image: "vv024-00707.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Brixton Oak", sku: "VV024_05076", image: "vv024-05076.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Brockport Oak", sku: "VV023_00513", image: "vv023-00513.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Carolina Pine", sku: "VV023_00501", image: "vv023-00501.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Dakota Walnut", sku: "VV023_00507", image: "vv023-00507.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Dawson Maple", sku: "VV023_05059", image: "vv023-05059.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Deep Smoked Oak", sku: "VV023_00202", image: "vv023-00202.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Durban Pear", sku: "VV023_00511", image: "vv023-00511.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Eastwell Oak", sku: "VV024_07034", image: "vv024-07034.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Fidalgo Oak", sku: "VV024_00715", image: "vv024-00715.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Foxbury Oak", sku: "VV024_08013", image: "vv024-08013.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Gold Coast Acacia", sku: "VV023_00201", image: "vv023-00201.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Harbor Oak", sku: "VV034_00611", image: "vv034-00611.jpg",
          specs: [
            { label: "Thickness", value: "8.1 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Hemphill Oak", sku: "VV845_05045", image: "vv845-05045.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "28.83" }
          ] },
          { name: "Highlands Oak", sku: "VV034_00615", image: "vv034-00615.jpg",
          specs: [
            { label: "Thickness", value: "8.1 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Ivory Coast Oak", sku: "VV024_00705", image: "vv024-00705.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Johnson Hickory", sku: "VV023_05058", image: "vv023-05058.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Kingswood Oak", sku: "VV024_00210", image: "vv024-00210.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Marsh Oak", sku: "VV024_00714", image: "vv024-00714.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Midway Oak", sku: "VV024_00716", image: "vv024-00716.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Montrose Oak", sku: "VV034_00609", image: "vv034-00609.jpg",
          specs: [
            { label: "Thickness", value: "8.1 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Mulford Oak", sku: "VV024_03036", image: "vv024-03036.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Nantucket Oak", sku: "VV024_00211", image: "vv024-00211.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Northwoods Oak", sku: "VV023_00205", image: "vv023-00205.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Norwegian Maple", sku: "VV023_00505", image: "vv023-00505.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Plainfield Oak", sku: "VV845_05046", image: "vv845-05046.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "28.83" }
          ] },
          { name: "Red River Hickory", sku: "VV023_00508", image: "vv023-00508.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Rocky Mountain Oak", sku: "VV023_00207", image: "vv023-00207.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Rogers Hickory", sku: "VV023_02044", image: "vv023-02044.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Stockton Oak", sku: "VV024_05060", image: "vv024-05060.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "38.03" }
          ] },
          { name: "Venture Chestnut", sku: "VV585_50012", image: "vv585-50012.jpg",
          specs: [
            { label: "Thickness", value: "6.5 mm" },
            { label: "Plank size", value: "6\" x 48\"" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Sq ft per carton", value: "31.51" }
          ] },
          { name: "Wellstead Oak", sku: "VV845_03031", image: "vv845-03031.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "28.83" }
          ] },
          { name: "Wheldon Oak", sku: "VV023_00509", image: "vv023-00509.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "5\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Whittier Oak", sku: "VV034_00604", image: "vv034-00604.jpg",
          specs: [
            { label: "Thickness", value: "8.1 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Woodbury Maple", sku: "VV585_05043", image: "vv585-05043.jpg",
          specs: [
            { label: "Thickness", value: "6.5 mm" },
            { label: "Plank size", value: "6\" x 48\"" },
            { label: "Wear layer", value: "12 mil" },
            { label: "Sq ft per carton", value: "31.51" }
          ] }
      ],
    },
    {
      slug: "originals-enhanced",
      title: "COREtec Originals Enhanced",
      line: "originals",
      category: "luxury-vinyl",
      description: "A deeper painted bevel than Classics and a thicker wear layer, in 8mm and 12mm.",
      specs: [
        { label: "Core", value: "Waterproof Foamed Core" },
        { label: "Construction", value: "Coretec Residential WPC" },
        { label: "Edge", value: "Enhanced painted bevel" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Aden Oak", sku: "VV012_00765", image: "vv012-00765.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Antique Pearl Oak", sku: "CR501_05088", image: "cr501-05088.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Appalachian Pine", sku: "VV035_00913", image: "vv035-00913.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Arvon Oak", sku: "VV035_00922", image: "vv035-00922.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Aurora Oak", sku: "VV012_00771", image: "vv012-00771.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Bay Oak", sku: "VV012_04036", image: "vv012-04036.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Calypso Oak", sku: "VV012_00761", image: "vv012-00761.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Champagne Mist Oak", sku: "CR501_05085", image: "cr501-05085.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Farington Oak", sku: "VV855_05067", image: "vv855-05067.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Ferndown Oak", sku: "VV855_05066", image: "vv855-05066.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Golden Veil Oak", sku: "CR501_05089", image: "cr501-05089.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Hartley Pecan", sku: "VV855_05063", image: "vv855-05063.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Hayes Oak", sku: "VV035_00912", image: "vv035-00912.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Honey Bronze Oak", sku: "CR501_02087", image: "cr501-02087.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Ivory Lace Pecan", sku: "CR501_05084", image: "cr501-05084.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Jerome Oak", sku: "VV012_05033", image: "vv012-05033.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Kingston Oak", sku: "VV855_05065", image: "vv855-05065.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Linford Oak", sku: "VV855_05064", image: "vv855-05064.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Manila Oak", sku: "VV012_00760", image: "vv012-00760.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Marianas Oak", sku: "VV012_00757", image: "vv012-00757.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Miles Oak", sku: "VV012_08006", image: "vv012-08006.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Mornington Oak", sku: "VV012_00762", image: "vv012-00762.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Muted Ember Oak", sku: "CR501_07043", image: "cr501-07043.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Nares Oak", sku: "VV012_00756", image: "vv012-00756.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Pasadena Oak", sku: "VV012_00772", image: "vv012-00772.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "23.64" }
          ] },
          { name: "Penhurst Oak", sku: "VV855_05062", image: "vv855-05062.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Saffron Pecan", sku: "CR501_02079", image: "cr501-02079.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Soft Cashmere Oak", sku: "CR501_05086", image: "cr501-05086.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Southmere Oak", sku: "VV855_07036", image: "vv855-07036.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Tolima Pine", sku: "VV035_00921", image: "vv035-00921.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Umber Pecan", sku: "CR501_03039", image: "cr501-03039.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Venado Oak", sku: "VV035_00916", image: "vv035-00916.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Waddington Oak", sku: "VV035_00915", image: "vv035-00915.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Williamson Oak", sku: "VV035_00914", image: "vv035-00914.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Wilson Pecan", sku: "VV855_04056", image: "vv855-04056.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Sq ft per carton", value: "20.78" }
          ] },
          { name: "Worn Leather Pecan", sku: "CR501_04061", image: "cr501-04061.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Sq ft per carton", value: "26.94" }
          ] }
      ],
    },
    {
      slug: "originals-premium",
      title: "COREtec Originals Premium",
      line: "originals",
      category: "luxury-vinyl",
      description: "The widest range here at 65 colours, and the most varied - five edge profiles, planks from 7x48 up to 8.74x72, and thicknesses from 10.25mm to 19mm. Some come on cork, some on Soft Step.",
      specs: [
        { label: "Core", value: "Waterproof Foamed Core" },
        { label: "Construction", value: "Coretec Residential WPC" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Allegiant Walnut", sku: "VV735_05023", image: "vv735-05023.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] },
          { name: "Aver Walnut", sku: "VV735_07018", image: "vv735-07018.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] },
          { name: "Balanced Oak", sku: "VV880_08011", image: "vv880-08011.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "23.42" }
          ] },
          { name: "Blended Caraway", sku: "VV704_04017", image: "vv704-04017.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Blended Cocoon", sku: "VV704_08005", image: "vv704-08005.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Blended Praline", sku: "VV704_05021", image: "vv704-05021.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Blended Sienna", sku: "VV704_04018", image: "vv704-04018.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Blended Umber", sku: "VV704_03016", image: "vv704-03016.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Blonde Oak", sku: "VV810_05026", image: "vv810-05026.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Bosc Oak", sku: "VV735_06012", image: "vv735-06012.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] },
          { name: "Bravado Pine", sku: "VV458_02705", image: "vv458-02705.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Cerith Oak", sku: "VV810_04027", image: "vv810-04027.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Chromatic Beech", sku: "VV820_07024", image: "vv820-07024.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float or glue" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Conch Ash", sku: "VV810_01024", image: "vv810-01024.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Coretta Oak", sku: "VV457_02908", image: "vv457-02908.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Cyril Oak", sku: "VV457_02911", image: "vv457-02911.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Delicate Oak", sku: "VV880_01031", image: "vv880-01031.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "23.42" }
          ] },
          { name: "Ezra Oak", sku: "VV457_02909", image: "vv457-02909.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Feather Walnut", sku: "VV820_07020", image: "vv820-07020.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Flaxen Ash", sku: "VV810_05025", image: "vv810-05025.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Genova Oak", sku: "VV457_05037", image: "vv457-05037.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Grande Aleta Oak", sku: "VV662_02033", image: "vv662-02033.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Ellidy Oak", sku: "VV662_04029", image: "vv662-04029.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Empire Oak", sku: "VV662_05016", image: "vv662-05016.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Golden Halo Oak", sku: "VV662_05101", image: "vv662-05101.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Goldin Oak", sku: "VV662_04011", image: "vv662-04011.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Honeyed Maple", sku: "VV662_05100", image: "vv662-05100.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Lotte Oak", sku: "VV662_05013", image: "vv662-05013.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Makkah Oak", sku: "VV662_05012", image: "vv662-05012.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Marina Oak", sku: "VV662_07012", image: "vv662-07012.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Petronas Oak", sku: "VV662_04013", image: "vv662-04013.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Soft Bourbon Maple", sku: "VV662_04065", image: "vv662-04065.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Toasted Mocha Oak", sku: "VV662_03044", image: "vv662-03044.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Vanilla Almond Maple", sku: "VV662_01037", image: "vv662-01037.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Vista Oak", sku: "VV662_08002", image: "vv662-08002.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grande Willis Oak", sku: "VV662_03003", image: "vv662-03003.jpg",
          specs: [
            { label: "Thickness", value: "15 mm" },
            { label: "Plank size", value: "9\" x lengths of 28\", 55\" and 82\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "20.67" }
          ] },
          { name: "Grandure Oak", sku: "VV457_02901", image: "vv457-02901.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Hempstead Walnut", sku: "VV458_02708", image: "vv458-02708.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Irene Walnut", sku: "VV735_04026", image: "vv735-04026.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] },
          { name: "Leisure Oak", sku: "VV457_02902", image: "vv457-02902.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Meditative Oak", sku: "VV880_03032", image: "vv880-03032.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "23.42" }
          ] },
          { name: "Midnight Oak", sku: "VV810_03019", image: "vv810-03019.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Mist Oak", sku: "VV810_04028", image: "vv810-04028.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Mustang Oak", sku: "CR500_03037", image: "cr500-03037.jpg",
          specs: [
            { label: "Thickness", value: "19 mm" },
            { label: "Plank size", value: "8.74\" x 72.05\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "17.49" }
          ] },
          { name: "Noble Oak", sku: "VV458_02702", image: "vv458-02702.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Opulence Oak", sku: "VV457_02905", image: "vv457-02905.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.94" }
          ] },
          { name: "Parchment Oak", sku: "VV810_05027", image: "vv810-05027.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Penmore Walnut", sku: "VV458_02711", image: "vv458-02711.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Pride Oak", sku: "VV457_02907", image: "vv457-02907.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Pure Oak", sku: "VV880_05047", image: "vv880-05047.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "23.42" }
          ] },
          { name: "Ralston Walnut", sku: "VV458_02710", image: "vv458-02710.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Reserve Oak", sku: "VV458_02701", image: "vv458-02701.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Saddle Oak", sku: "CR500_04058", image: "cr500-04058.jpg",
          specs: [
            { label: "Thickness", value: "19 mm" },
            { label: "Plank size", value: "8.74\" x 72.05\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "17.49" }
          ] },
          { name: "Sand Dollar Oak", sku: "VV810_05024", image: "vv810-05024.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Sea Salt Oak", sku: "VV810_05028", image: "vv810-05028.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Spirit Oak", sku: "VV458_02706", image: "vv458-02706.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Tawny Beech", sku: "VV820_07023", image: "vv820-07023.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float or glue" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Tranquil Oak", sku: "VV880_05048", image: "vv880-05048.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float" },
            { label: "Sq ft per carton", value: "23.42" }
          ] },
          { name: "Treasure Pine", sku: "VV457_02906", image: "vv457-02906.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Tyro Walnut", sku: "VV735_03018", image: "vv735-03018.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] },
          { name: "Valor Oak", sku: "VV458_02704", image: "vv458-02704.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "7\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Accent bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "21.39" }
          ] },
          { name: "Vintage Taupe Ash", sku: "VV810_03021", image: "vv810-03021.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.47" }
          ] },
          { name: "Virtue Oak", sku: "VV457_02904", image: "vv457-02904.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "26.95" }
          ] },
          { name: "Wheat Oak", sku: "VV820_01026", image: "vv820-01026.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Installation", value: "Float or glue" },
            { label: "Sq ft per carton", value: "18.8" }
          ] },
          { name: "Zawn Oak", sku: "VV735_04021", image: "vv735-04021.jpg",
          specs: [
            { label: "Thickness", value: "7.5 mm" },
            { label: "Plank size", value: "7\" x 60\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Edge", value: "Pressed bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Installation", value: "Direct glue or float" },
            { label: "Sq ft per carton", value: "23.43" }
          ] }
      ],
    },
    {
      slug: "pro-classics",
      title: "COREtec Pro Classics",
      line: "pro",
      category: "luxury-vinyl",
      description: "Solid polymer core rather than foamed, so a denser, thinner board. Every colour here is the same 7x48 plank at 5mm.",
      specs: [
        { label: "Thickness", value: "5 mm" },
        { label: "Plank size", value: "7\" x 48\"" },
        { label: "Wear layer", value: "20 mil" },
        { label: "Core", value: "Solid Polymer Core" },
        { label: "Construction", value: "Coretec Residential SPC" },
        { label: "Edge", value: "Micro bevel" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Sq ft per carton", value: "28.84" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Bakersfield Oak", sku: "VV017_07037", image: "vv017-07037.jpg" },
          { name: "Belmont Hickory", sku: "VV017_01005", image: "vv017-01005.jpg" },
          { name: "Biscayne Oak", sku: "VV017_01008", image: "vv017-01008.jpg" },
          { name: "Cartwheel Oak", sku: "VV017_02061", image: "vv017-02061.jpg" },
          { name: "Chesapeake Oak", sku: "VV017_01001", image: "vv017-01001.jpg" },
          { name: "Copano Oak", sku: "VV017_01003", image: "vv017-01003.jpg" },
          { name: "Duxbury Oak", sku: "VV017_01012", image: "vv017-01012.jpg" },
          { name: "Elliptical Oak", sku: "VV017_02062", image: "vv017-02062.jpg" },
          { name: "Flagstaff Oak", sku: "VV017_01023", image: "vv017-01023.jpg" },
          { name: "Galveston Oak", sku: "VV017_01002", image: "vv017-01002.jpg" },
          { name: "Laguna Oak", sku: "VV017_01016", image: "vv017-01016.jpg" },
          { name: "Monterey Oak", sku: "VV017_01004", image: "vv017-01004.jpg" },
          { name: "Quincy Oak", sku: "VV017_01018", image: "vv017-01018.jpg" },
          { name: "Roswell Hickory", sku: "VV017_01019", image: "vv017-01019.jpg" },
          { name: "Springfield Oak", sku: "VV017_01020", image: "vv017-01020.jpg" }
      ],
    },
    {
      slug: "pro-enhanced",
      title: "COREtec Pro Enhanced",
      line: "pro",
      category: "luxury-vinyl",
      description: "SPC with an enhanced painted bevel, 5 to 6.5mm.",
      specs: [
        { label: "Wear layer", value: "20 mil" },
        { label: "Core", value: "Solid Polymer Core" },
        { label: "Construction", value: "Coretec Residential SPC" },
        { label: "Edge", value: "Enhanced painted bevel" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Aldergrove Oak", sku: "VV492_02029", image: "vv492-02029.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Berlin Pine", sku: "VV491_02958", image: "vv491-02958.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Cairo Oak", sku: "VV491_02956", image: "vv491-02956.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Capetown Maple", sku: "VV491_02960", image: "vv491-02960.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Dublin Pine", sku: "VV491_02959", image: "vv491-02959.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Edinburgh Oak", sku: "VV492_02001", image: "vv492-02001.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Lucent Oak", sku: "VV492_02028", image: "vv492-02028.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Lyric Oak", sku: "VV492_02027", image: "vv492-02027.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Madrid Oak", sku: "VV491_02950", image: "vv491-02950.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Madrid Oak 6.5", sku: "CR503_02950", image: "cr503-02950.jpg",
          specs: [
            { label: "Thickness", value: "6.5 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Sq ft per carton", value: "27.48" }
          ] },
          { name: "Portchester Oak", sku: "VV492_02003", image: "",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Radley Oak", sku: "VV492_05069", image: "vv492-05069.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Rocca Oak", sku: "VV492_02002", image: "vv492-02002.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "San Marino Elm", sku: "VV491_04040", image: "vv491-04040.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Sharpwell Oak", sku: "VV492_08014", image: "vv492-08014.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] },
          { name: "Suva Oak", sku: "VV491_02957", image: "vv491-02957.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 73\"" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Westlake Hickory", sku: "VV492_02045", image: "vv492-02045.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Sq ft per carton", value: "28.84" }
          ] }
      ],
    },
    {
      slug: "pro-premium",
      title: "COREtec Pro Premium",
      line: "pro",
      category: "luxury-vinyl",
      description: "The top of the SPC range, in 5.2mm and 6mm.",
      specs: [
        { label: "Wear layer", value: "20 mil" },
        { label: "Core", value: "Solid Polymer Core" },
        { label: "Construction", value: "Coretec Residential SPC" },
        { label: "Underlayment", value: "Attached Cork" },
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Bastion Elm", sku: "VV488_02095", image: "vv488-02095.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Bedford Oak", sku: "VV488_02098", image: "vv488-02098.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Berkshire Elm", sku: "VV488_02097", image: "vv488-02097.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Brookfield Maple", sku: "VV800_04039", image: "vv800-04039.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Cambridge Elm", sku: "VV488_02096", image: "vv488-02096.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Canterbury Elm", sku: "VV488_02093", image: "vv488-02093.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Cheshire Elm", sku: "VV488_02094", image: "vv488-02094.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Douglas Maple", sku: "VV800_05035", image: "vv800-05035.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Essex Maple", sku: "VV800_02035", image: "vv800-02035.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Fairhaven Oak", sku: "VV800_02036", image: "vv800-02036.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Hatfield Maple", sku: "VV800_05034", image: "vv800-05034.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Kent Oak", sku: "VV488_02100", image: "vv488-02100.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Lawrence Maple", sku: "VV800_07026", image: "vv800-07026.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Mercer Oak", sku: "VV800_08008", image: "vv800-08008.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Norfolk Maple", sku: "VV800_08007", image: "vv800-08007.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Ravenswood Oak", sku: "VV488_2091A", image: "vv488-2091a.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Southampton Oak", sku: "VV488_02099", image: "vv488-02099.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] },
          { name: "Stonehaven Maple", sku: "VV800_03024", image: "vv800-03024.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Warwick Maple", sku: "VV800_03023", image: "vv800-03023.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "7\" x 48\"" },
            { label: "Edge", value: "Enhanced integrated bevel" },
            { label: "Sq ft per carton", value: "16.97" }
          ] },
          { name: "Wiltshire Oak", sku: "VV488_02101", image: "vv488-02101.jpg",
          specs: [
            { label: "Thickness", value: "5.2 mm" },
            { label: "Plank size", value: "9\" x 72\"" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Sq ft per carton", value: "36.64" }
          ] }
      ],
    },
    {
      slug: "tile",
      title: "COREtec Tile",
      line: "tile",
      category: "luxury-vinyl",
      description: "Stone and concrete looks rather than wood, on 12x24 and 18x36 tiles. Both core types appear here - some solid polymer, some foamed.",
      specs: [
        { label: "Finish", value: "UV Acrylic" },
        { label: "Installation", value: "Direct glue or float" },
        { label: "Installation grade", value: "Above, On, Below" },
        { label: "Country of origin", value: "Imported" }
      ],
      colours: [
          { name: "Amani Marble", sku: "VV870_12253", image: "vv870-12253.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Avesta Quartz", sku: "VV872_12254", image: "vv872-12254.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Bianco Marble", sku: "VV872_12269", image: "vv872-12269.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Bronzeite Marble", sku: "CRT01_06016", image: "crt01-06016.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "18.51" }
          ] },
          { name: "Citrine Travertine", sku: "CRT01_05106", image: "crt01-05106.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "18.51" }
          ] },
          { name: "Classic Travertine", sku: "VV870_12262", image: "vv870-12262.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Cosmic Noir Marble", sku: "CRT02_09017", image: "crt02-09017.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Dolomi Limestone", sku: "VV840_12274", image: "vv840-12274.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.53" }
          ] },
          { name: "Eclipse Slate", sku: "CRT02_09015", image: "crt02-09015.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Embra Slate", sku: "VV872_12270", image: "vv872-12270.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Eterna Marble", sku: "VV840_12275", image: "vv840-12275.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.53" }
          ] },
          { name: "Ferro Sandstone", sku: "VV870_12261", image: "vv870-12261.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Foussana Limestone", sku: "VV870_12252", image: "vv870-12252.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Graphite Travertine", sku: "CRT01_07047", image: "crt01-07047.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "18.51" }
          ] },
          { name: "Iona Stone", sku: "VV872_12266", image: "vv872-12266.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Ligera Sandstone", sku: "VV872_12256", image: "vv872-12256.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Mari Travertine", sku: "VV872_12268", image: "vv872-12268.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Mineral Gray Slate", sku: "CRT02_05117", image: "crt02-05117.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Morning Fog Terrazzo", sku: "CRT02_01039", image: "crt02-01039.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Nella Sandstone", sku: "VV872_12257", image: "vv872-12257.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Nightfall Slate", sku: "CRT02_09016", image: "crt02-09016.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Opal Travertine", sku: "CRT01_08017", image: "crt01-08017.jpg",
          specs: [
            { label: "Thickness", value: "12 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "30 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Lacquered bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "18.51" }
          ] },
          { name: "Perfecta Marble", sku: "VV872_12258", image: "vv872-12258.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Raw Terra Cotta", sku: "VV840_12271", image: "vv840-12271.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.53" }
          ] },
          { name: "Romano Cement", sku: "VV840_12272", image: "vv840-12272.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.53" }
          ] },
          { name: "Serena Limestone", sku: "VV870_12251", image: "vv870-12251.jpg",
          specs: [
            { label: "Thickness", value: "5 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Silvermist Concrete", sku: "CRT02_05116", image: "crt02-05116.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Soft Umber Concrete", sku: "CRT02_02119", image: "crt02-02119.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] },
          { name: "Sonia Marble", sku: "VV872_12267", image: "vv872-12267.jpg",
          specs: [
            { label: "Thickness", value: "8 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "32.04" }
          ] },
          { name: "Vivara Terrazzo", sku: "VV840_12273", image: "vv840-12273.jpg",
          specs: [
            { label: "Thickness", value: "6 mm" },
            { label: "Plank size", value: "18\" x 36\"" },
            { label: "Wear layer", value: "20 mil" },
            { label: "Core", value: "Solid Polymer Core" },
            { label: "Construction", value: "Coretec Residential SPC" },
            { label: "Edge", value: "Micro bevel" },
            { label: "Underlayment", value: "Attached Cork" },
            { label: "Sq ft per carton", value: "28.53" }
          ] },
          { name: "Warm Biscotti Concrete", sku: "CRT02_02118", image: "crt02-02118.jpg",
          specs: [
            { label: "Thickness", value: "10.25 mm" },
            { label: "Plank size", value: "12\" x 24\"" },
            { label: "Wear layer", value: "22 mil" },
            { label: "Core", value: "Waterproof Foamed Core" },
            { label: "Construction", value: "Coretec Residential WPC" },
            { label: "Edge", value: "Enhanced painted bevel" },
            { label: "Underlayment", value: "Attached Soft Step" },
            { label: "Sq ft per carton", value: "28.03" }
          ] }
      ],
    }
    ],
  },
  {
    slug: 'urban-floor',
    name: 'Urban Floor',
    site: 'https://www.urbanfloor.com',
    blurb:
      'Engineered hardwood in six collections, almost all of it European oak — from a 5\u2033 board up to a 15 3/4\u2033 Signature plank, plus herringbone and chevron. Widths, thicknesses and wear layers vary a lot between collections, so each one lists its own.',
    imageDir: 'urban',
    lines: [
      { key: "engineered", label: "Engineered Hardwood", category: "hardwood" },
    ],
    collections: [
    {
      slug: "urban-lifestyle",
      title: "Urban Lifestyle Collection",
      line: "engineered",
      category: "hardwood",
      description: "Four boards, and the only Urban Floor collection here that is not all oak: American walnut, birch and hickory alongside one European oak. Width, thickness and wear layer all change from colour to colour, so they are listed against each one rather than at the top.",
      ownCopy: true,
      specs: [
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Installation", value: "Float, Glue, Nail/Staple" }
      ],
      colours: [
          { name: "Elephant", sku: "SA-1907", image: "sa-1907.jpg", room: "sa-1907-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Structure", value: "Engineered with HDF Core and Poplar Back Layer" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Lacquered Finish / Wirebrushed Texture" },
            { label: "Width", value: "7.5\" (nominal)" },
            { label: "Length", value: "From 28\" to 6.2\" (74 3/4\") random" },
            { label: "Thickness", value: "1/2\" (nominal)" },
            { label: "Wear layer", value: "1.2 mm" },
            { label: "Carton coverage", value: "23.19 sq ft" },
            { label: "Warranty", value: "25 Year Finish Warranty" }
          ] },
          { name: "Walnut White Mist", sku: "EX-WW318", image: "ex-ww318.jpg", room: "ex-ww318-room.jpg",
          specs: [
            { label: "Species", value: "American Walnut" },
            { label: "Structure", value: "Multi-Ply Cross Grain Core" },
            { label: "Shade", value: "Medium / Red" },
            { label: "Finish", value: "Lacquered Finish / Smooth Texture / Wirebrushed Texture" },
            { label: "Width", value: "5\"" },
            { label: "Length", value: "Random, up to 48\"" },
            { label: "Thickness", value: "9/16\" (nominal)" },
            { label: "Wear layer", value: "3 mm (nominal)" },
            { label: "Carton coverage", value: "23 sq ft" },
            { label: "Warranty", value: "35 Year Finish Warranty" }
          ] },
          { name: "Birch Storm", sku: "EX-ST319", image: "ex-st319.jpg", room: "ex-st319-room.jpg",
          specs: [
            { label: "Species", value: "Birch" },
            { label: "Structure", value: "Multi-Ply Cross Grain Core" },
            { label: "Shade", value: "Gray / Medium" },
            { label: "Finish", value: "Lacquered Finish / Smooth Texture" },
            { label: "Width", value: "5\"" },
            { label: "Length", value: "Random, up to 48\"" },
            { label: "Thickness", value: "9/16\" (nominal)" },
            { label: "Wear layer", value: "3 mm (nominal)" },
            { label: "Carton coverage", value: "23 sq ft" },
            { label: "Warranty", value: "35 Year Finish Warranty" }
          ] },
          { name: "Hickory Cloud 9", sku: "EX-HC316", image: "ex-hc316.jpg", room: "ex-hc316-room.jpg",
          specs: [
            { label: "Species", value: "American Hickory" },
            { label: "Structure", value: "Multi-Ply Cross Grain Core" },
            { label: "Shade", value: "Gray / Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Lacquered Finish / Smooth Texture / Wirebrushed Texture" },
            { label: "Width", value: "5\"" },
            { label: "Length", value: "Random, up to 83\"" },
            { label: "Thickness", value: "9/16\" (nominal)" },
            { label: "Wear layer", value: "3 mm (nominal)" },
            { label: "Carton coverage", value: "23 sq ft" },
            { label: "Warranty", value: "35 Year Finish Warranty" }
          ] }
      ],
    },
    {
      slug: "chene",
      title: "Chêne Collection",
      line: "engineered",
      category: "hardwood",
      description: "European oak at 7.5″ wide on a 1/2″ board with a 2 mm wear layer, wire-brushed and lacquered, in random lengths up to 86″. Six colours, every one of them named after a wine.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Structure", value: "Multi-Ply Cross Grain Core" },
        { label: "Shade", value: "Light" },
        { label: "Texture", value: "Brushed" },
        { label: "Finish", value: "Lacquered Finish / Wirebrushed Texture" },
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Width", value: "7.5\"" },
        { label: "Length", value: "Random up to 86\"" },
        { label: "Thickness", value: "1/2\" (nominal)" },
        { label: "Wear layer", value: "2 mm (nominal)" },
        { label: "Installation", value: "Float, Glue, Nail/Staple" },
        { label: "Carton coverage", value: "27 sq ft" },
        { label: "Warranty", value: "35 Year Finish Warranty" }
      ],
      colours: [
          { name: "Barbera", sku: "CHE-652-BAR", image: "che-652-bar.jpg", room: "che-652-bar-room.jpg" },
          { name: "Prosecco", sku: "CHE-651-PRO", image: "che-651-pro.jpg", room: "che-651-pro-room.jpg" },
          { name: "Syrah", sku: "CHE-650-SYR", image: "che-650-syr.jpg", room: "che-650-syr-room.jpg" },
          { name: "Madeira", sku: "CHE-649-MDR", image: "che-649-mdr.jpg", room: "che-649-mdr-room.jpg" },
          { name: "Champagne", sku: "CHE-643-CHM", image: "che-643-chm.jpg", room: "che-643-chm-room.jpg" },
          { name: "Dolcetto", sku: "CHE-642-DLC", image: "che-642-dlc.jpg", room: "che-642-dlc-room.jpg" }
      ],
    },
    {
      slug: "villa-caprisi",
      title: "Villa Caprisi Collection",
      line: "engineered",
      category: "hardwood",
      description: "Ultra-wide European oak — 9.5″ across on a 5/8″ board with a 4 mm wear layer, in lengths up to 7 ft 3 in. Eight colours, named after Italian towns and regions.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Structure", value: "Multi-Ply Cross Grain Core" },
        { label: "Finish", value: "Lacquered Finish / Wirebrushed Texture" },
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Width", value: "9.5\"" },
        { label: "Length", value: "Up to 7' 3\" (87\")" },
        { label: "Thickness", value: "5/8\" (nominal)" },
        { label: "Wear layer", value: "4 mm (nominal)" },
        { label: "Installation", value: "Float, Glue, Nail/Staple" },
        { label: "Carton coverage", value: "34.11 sq ft" },
        { label: "Warranty", value: "35 Year Finish Warranty" }
      ],
      colours: [
          { name: "Avellino", sku: "VCA-821", image: "vca-821.jpg", room: "vca-821-room.jpg",
          specs: [
            { label: "Shade", value: "Dark" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Umbria", sku: "VCU-820", image: "vcu-820.jpg", room: "vcu-820-room.jpg",
          specs: [
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Ravenna", sku: "VCR-818", image: "vcr-818.jpg", room: "vcr-818-room.jpg",
          specs: [
            { label: "Shade", value: "Gray / Light" }
          ] },
          { name: "Palermo", sku: "VCP-817", image: "vcp-817.jpg", room: "vcp-817-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Modena", sku: "VCM-816", image: "vcm-816.jpg", room: "vcm-816-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Lazio", sku: "VCL-801", image: "vcl-801.jpg", room: "vcl-801-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Carrara", sku: "VCC-819", image: "vcc-819.jpg", room: "vcc-819-room.jpg",
          specs: [
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" }
          ] },
          { name: "Brindisi", sku: "VCB-808", image: "vcb-808.jpg", room: "vcb-808-room.jpg",
          specs: [
            { label: "Shade", value: "Dark / Gray" }
          ] }
      ],
    },
    {
      slug: "prima-lusso",
      title: "Prima Lusso Collection",
      line: "engineered",
      category: "hardwood",
      description: "Prime-grade oak on a 3/4″ eight-ply engineered core, 9.5″ wide, finished with Bona natural UV urethane and backed by a lifetime structural warranty. Four colours. Urban Floor publishes no species for this collection — the core is listed as a birch, poplar and eucalyptus mix, and their own copy describes the surface as prime-grade oak.",
      ownCopy: true,
      specs: [
        { label: "Structure", value: "8 Cross-ply Engineered, Birch, Poplar & Eucalyptus Mix" },
        { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Width", value: "9.5\"" },
        { label: "Length", value: "Up to 7 ft." },
        { label: "Thickness", value: "3/4\" (nominal)" },
        { label: "Wear layer", value: "4 mm" },
        { label: "Installation", value: "Float, Glue, Nail/Staple" },
        { label: "Carton coverage", value: "34.11 sq ft" },
        { label: "Warranty", value: "35 Year Finish Warranty / Lifetime Structural Warranty" }
      ],
      colours: [
          { name: "Stella", sku: "PLC-STELLA", image: "plc-stella.jpg", room: "plc-stella-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" }
          ] },
          { name: "Tesoro", sku: "PLC-TESORO", image: "plc-tesoro.jpg", room: "plc-tesoro-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" }
          ] },
          { name: "Lucente", sku: "PLC-LUCENTE", image: "plc-lucente.jpg", room: "plc-lucente-room.jpg",
          specs: [
            { label: "Shade", value: "Medium" }
          ] },
          { name: "Zenith", sku: "PLC-ZENITH", image: "plc-zenith.jpg", room: "plc-zenith-room.jpg",
          specs: [
            { label: "Shade", value: "Light" }
          ] }
      ],
    },
    {
      slug: "lartiste",
      title: "L'Artiste by Timbertop Collection",
      line: "engineered",
      category: "hardwood",
      description: "Named after French painters, on the thickest boards Urban Floor makes: 13/16″ with a 6 mm wear layer at 9.5″ wide, in random lengths up to 8 feet, and a 50-year finish warranty. Degas and Chavannes are the two exceptions — a 3/4″ board at 8.625″ wide. Twelve colours.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Wear layer", value: "6 mm (nominal)" },
        { label: "Warranty", value: "50 Year Finish Warranty" }
      ],
      colours: [
          { name: "Sisley", sku: "ART-SISLEY Plus", image: "art-sisley-plus.jpg", room: "art-sisley-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Bonnard", sku: "ART-BONNARD PLUS", image: "art-bonnard-plus.jpg", room: "art-bonnard-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Marquet", sku: "ART-MARQUET Plus", image: "art-marquet-plus.jpg", room: "art-marquet-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Chantereau", sku: "ART-CHANTEREAU Plus", image: "art-chantereau-plus.jpg", room: "art-chantereau-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Rousseau", sku: "ART-ROUSSEAU Plus", image: "art-rousseau-plus.jpg", room: "art-rousseau-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Dark" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Monet", sku: "ART-MONET Plus", image: "art-monet-plus.jpg", room: "art-monet-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Matisse", sku: "ART-MATISSE Plus", image: "art-matisse-plus.jpg", room: "art-matisse-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Lorrain", sku: "ART-LORRAIN Plus", image: "art-lorrain-plus.jpg", room: "art-lorrain-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Degas", sku: "ART-DEGAS", image: "art-degas.jpg", room: "art-degas-room.jpg",
          specs: [
            { label: "Structure", value: "Multi-Ply Cross Grain Core" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "8.625\"" },
            { label: "Length", value: "85% up to 87\"" },
            { label: "Thickness", value: "3/4\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "20.84 sq ft" }
          ] },
          { name: "Bellini", sku: "ART-BELLINI Plus", image: "art-bellini-plus.jpg", room: "art-bellini-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Bazille", sku: "ART-BAZILLE Plus", image: "art-bazille-plus.jpg", room: "art-bazille-plus-room.jpg",
          specs: [
            { label: "Structure", value: "Cross-Finger Core" },
            { label: "Shade", value: "Light / Red" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\", Random" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Chavannes", sku: "ART-1610CV", image: "art-1610cv.jpg", room: "art-1610cv-room.jpg",
          specs: [
            { label: "Structure", value: "Multi-Ply Cross Grain Core" },
            { label: "Shade", value: "Light / Red" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "8.625\"" },
            { label: "Length", value: "85% up to 87\"" },
            { label: "Thickness", value: "3/4\" (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "31.26 sq ft" }
          ] }
      ],
    },
    {
      slug: "timbertop",
      title: "Timbertop Collection",
      line: "engineered",
      category: "hardwood",
      description: "Four formats under one name: eight wide planks at 9.5″, eight herringbone at 4 3/4″, two chevron at 11.5″, and three Signature boards 13 1/2″ to 15 3/4″ wide in lengths up to 13 feet. Every colour says which format it is. All European oak bar one, Douglas Fir Prima.",
      ownCopy: true,
      specs: [
        { label: "Structure", value: "Cross-Finger Core" },
        { label: "Edge", value: "Micro Bevelled" },
        { label: "Warranty", value: "35 Year Finish Warranty" }
      ],
      colours: [
          { name: "Douglas Fir Prima", sku: "DOUGLAS FIR PRIMA", image: "douglas-fir-prima.jpg", room: "douglas-fir-prima-room.jpg",
          specs: [
            { label: "Format", value: "Signature" },
            { label: "Species", value: "Douglas Fir" },
            { label: "Shade", value: "Light" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "13 1/2\"" },
            { label: "Length", value: "Up to 13'" },
            { label: "Thickness", value: "7/8\"" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Tongue & Groove" },
            { label: "Carton coverage", value: "29.28 sq ft" },
            { label: "Ultra-long planks", value: "Yes" }
          ] },
          { name: "Signature Absolute", sku: "SIGNATURE ABSOLUTE", image: "signature-absolute.jpg", room: "signature-absolute-room.jpg",
          specs: [
            { label: "Format", value: "Signature" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Light" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "15 3/4\"" },
            { label: "Length", value: "Up to 13'" },
            { label: "Thickness", value: "7/8\"" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Tongue & Groove" },
            { label: "Carton coverage", value: "34.44 sq ft" },
            { label: "Ultra-long planks", value: "Yes" }
          ] },
          { name: "Signature St. Moritz", sku: "SIGNATURE ST. MORITZ", image: "signature-st-moritz.jpg", room: "signature-st-moritz-room.jpg",
          specs: [
            { label: "Format", value: "Signature" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Handground Texture / Smooth Texture" },
            { label: "Width", value: "15 3/4\"" },
            { label: "Length", value: "Up to 13'" },
            { label: "Thickness", value: "7/8\"" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Tongue & Groove" },
            { label: "Carton coverage", value: "34.44 sq ft" }
          ] },
          { name: "Absolute Herringbone", sku: "ABSOLUTE HERRINGBONE", image: "absolute-herringbone.jpg", room: "absolute-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Light" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Vail Herringbone", sku: "VAIL HERRINGBONE", image: "vail-herringbone.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Gray / Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Treviso Herringbone", sku: "TREVISO HERRINGBONE", image: "treviso-herringbone.jpg", room: "treviso-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Dark" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Biarritz Herringbone", sku: "BIARRITZ HERRINGBONE", image: "biarritz-herringbone.jpg", room: "biarritz-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "St. Moritz Herringbone", sku: "ST MORITZ HERRINGBONE", image: "st-moritz-herringbone.jpg", room: "st-moritz-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Savona Herringbone", sku: "SAVONA HERRINGBONE", image: "savona-herringbone.jpg", room: "savona-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Mauritius Herringbone", sku: "MAURITIUS HERRINGBONE", image: "mauritius-herringbone.jpg", room: "mauritius-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Lucca Herringbone", sku: "LUCCA HERRINGBONE", image: "lucca-herringbone.jpg", room: "lucca-herringbone-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "4 3/4\"" },
            { label: "Length", value: "33 1/16\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Glue, Nail/Staple" },
            { label: "Carton coverage", value: "8.68 sq ft" }
          ] },
          { name: "Vail", sku: "LTC-VAIL", image: "ltc-vail.jpg", room: "ltc-vail-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Gray / Light" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Treviso", sku: "LTC-TREVISO", image: "ltc-treviso.jpg", room: "ltc-treviso-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Dark" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "St. Moritz", sku: "LTC-ST MORITZ", image: "ltc-st-moritz.jpg", room: "ltc-st-moritz-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Handground Texture / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Savona", sku: "LTC-SAVONA", image: "ltc-savona.jpg", room: "ltc-savona-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Dark" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Mauritius", sku: "LTC-MAURITIUS", image: "ltc-mauritius.jpg", room: "ltc-mauritius-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Gray / Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Lucca", sku: "LTC-LUCCA", image: "ltc-lucca.jpg", room: "ltc-lucca-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Brushed" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Wirebrushed Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Absolute", sku: "LTC-ABSOLUTE", image: "ltc-absolute.jpg", room: "ltc-absolute-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Light" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Biarritz", sku: "LTC-BIARRITZ", image: "ltc-biarritz.jpg", room: "ltc-biarritz-room.jpg",
          specs: [
            { label: "Format", value: "Lifestyle" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Bona® Natural UV Urethane / Smooth Texture" },
            { label: "Width", value: "9.5\"" },
            { label: "Length", value: "Up to 96\"" },
            { label: "Thickness", value: "13/16\" (nominal)" },
            { label: "Wear layer", value: "6 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "25.32 sq ft" }
          ] },
          { name: "Courchevel", sku: "CTC-203", image: "ctc-203.jpg", room: "ctc-203-room.jpg",
          specs: [
            { label: "Format", value: "Chevron" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Gray / Medium" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Smooth Texture / UV Oiled finish" },
            { label: "Width", value: "11.5\"" },
            { label: "Length", value: "57\" Fixed lengths" },
            { label: "Thickness", value: "3/4\" (nominal)" },
            { label: "Wear layer", value: "5.5 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "18.10 sq ft" }
          ] },
          { name: "Smoked Oak Rustic", sku: "CTC-201", image: "ctc-201.jpg", room: "ctc-201-room.jpg",
          specs: [
            { label: "Format", value: "Chevron" },
            { label: "Species", value: "European Oak" },
            { label: "Shade", value: "Dark" },
            { label: "Texture", value: "Smooth" },
            { label: "Finish", value: "Smooth Texture / UV Oiled finish" },
            { label: "Width", value: "11.5\"" },
            { label: "Length", value: "57\" Fixed lengths" },
            { label: "Thickness", value: "3/4\" (nominal)" },
            { label: "Wear layer", value: "5.5 mm (nominal)" },
            { label: "Installation", value: "Float, Glue, Nail/Staple" },
            { label: "Carton coverage", value: "18.10 sq ft" }
          ] }
      ],
    },
    ],
  },
  {
    slug: 'reward-flooring',
    name: 'Reward Flooring',
    site: 'https://rewardflooring.com',
    blurb:
      'Thirteen hardwood collections \u2014 twelve engineered, from a 3/8\u2033 board up to a 9-1/2\u2033 wide plank with a 4 mm sawn wear layer, plus Heritage, which is solid North American oak and maple. Every collection carries a lifetime structural warranty.',
    imageDir: 'reward',
    lines: [
      { key: "engineered", label: "Engineered Hardwood", category: "hardwood" },
      { key: "solid", label: "Solid Hardwood", category: "hardwood" },
    ],
    collections: [
    {
      slug: "terreno",
      title: "Terreno Collection",
      line: "engineered",
      category: "hardwood",
      description: "Introducing Terreno, the companion to our beloved Urbano collection. Terreno showcases the charm of European Oak in a rustic grade, boasting impressively wide 9-1/2\" planks, a robust 4mm sawn wear layer, and consistently long boards. Its subtly wire-brushed texture delicately highlights the innate grain patterns of Oak, while a captivating neutral color palette graces each plank. In every aspect, Terreno perfectly embodies Reward Flooring's commitment to delivering the harmonious blend of luxury and affordability, where you can indulge in the luxury of beautiful hardwood floors without compromising on value.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Wire Brushed" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "9-1/2\"" },
        { label: "Length", value: "RL 23\" - 86\" (70% full)" },
        { label: "Wear layer", value: "4mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Nera", sku: "REW5895TENE", image: "rew5895tene.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Conte", sku: "REW5895TECT", image: "rew5895tect.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Sila", sku: "REW5895TESL", image: "rew5895tesl.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Fiori", sku: "REW5895TEFR", image: "rew5895tefr.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Sesia", sku: "REW5895TESS", image: "rew5895tess.jpg" },
          { name: "Diano", sku: "REW5895TEDN", image: "rew5895tedn.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] }
      ],
    },
    {
      slug: "urbano",
      title: "Urbano Collection",
      line: "engineered",
      category: "hardwood",
      description: "Meet Urbano, the sister to our gorgeous Terreno collection. Urbano brings you the timeless elegance of wide-plank 9-1/2\" European Oak flooring in a Light Rustic grade, boasting fewer and smaller knots compared to most others in its class. Enhanced by a generous 4mm thick sawn wear layer, a palette of gentle, neutral hues, and a luxurious smooth finish, Urbano epitomizes accessible luxury. Its understated character provides just enough reminder that it's crafted entirely from 100% natural wood, without the more busy look of a fully rustic grade material.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Light Rustic" },
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "9-1/2\"" },
        { label: "Length", value: "RL 23\" - 86\" (50% full)" },
        { label: "Wear layer", value: "4mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Palermo", sku: "REW5895URPM", image: "rew5895urpm.jpg" },
          { name: "Ravenna", sku: "REW5895URRV", image: "rew5895urrv.jpg", room: "rew5895urrv-room.jpg" },
          { name: "Amalfi", sku: "REW5895URAF", image: "rew5895uraf.jpg", room: "rew5895uraf-room.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Milano", sku: "REW5895URML", image: "rew5895urml.jpg" },
          { name: "Napoli", sku: "REW5895URNP", image: "rew5895urnp.jpg" },
          { name: "Genoa", sku: "REW5895URGN", image: "rew5895urgn.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] }
      ],
    },
    {
      slug: "costa",
      title: "Costa Collection",
      line: "engineered",
      category: "hardwood",
      description: "Enjoy the breezy freshness of this coastal take on the rustic Old World elegance of wide-plank European Oak. The Costa Collection's natural gray, taupe and caramel tones impart an airy, expansive feeling to virtually any décor. Gentle distressing and thick wear layers insure decades of care-free enjoyment. Rustic Grade hardwood. Ultra-matte UV Urethane finish",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Subtle hand-scrape, wire-brushed" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "RL 23\" - 75\" (67% full)" },
        { label: "Wear layer", value: "4mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV urethane w/ Aluminum Oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Capri", sku: "REW5875COCP", image: "rew5875cocp.jpg" },
          { name: "Luna", sku: "REW5875COLU", image: "rew5875colu.jpg" },
          { name: "Vasto", sku: "REW5875COVS", image: "rew5875covs.jpg" },
          { name: "Conero", sku: "REW5875COCN", image: "rew5875cocn.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Nicola", sku: "REW5875CONC", image: "rew5875conc.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Testa", sku: "REW5875COTS", image: "rew5875cots.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Ancona", sku: "REW5875COAC", image: "rew5875coac.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Vela", sku: "REW5875COVL", image: "rew5875covl.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Mannu", sku: "REW5875COMU", image: "rew5875comu.jpg" },
          { name: "Leone", sku: "REW5875COLN", image: "rew5875coln.jpg" },
          { name: "Pelosa", sku: "REW5875COPE", image: "rew5875cope.jpg", room: "rew5875cope-room.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] }
      ],
    },
    {
      slug: "mill-creek",
      title: "Mill Creek Collection",
      line: "engineered",
      category: "hardwood",
      description: "Textured with genuine bandsaw marks straight from the sawmill, and colored with all-natural aging effects, the Mill Creek Collection offers the authentic look and feel of a reclaimed wood floor. Topped with a durable ultra-matte UV urethane, Mill Creek floors speak of generations past and will last for generations to come. A great option for walls as well!",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Country" },
        { label: "Texture", value: "Reclaimed look - bandsaw marks, natural patina & water marks, micro-beveled edges" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "RL 23\" - 75\" (70% full)" },
        { label: "Wear layer", value: "4mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV urethane w/ Aluminum Oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Woodson", sku: "REW5875MCEOWS", image: "rew5875mceows.jpg", room: "rew5875mceows-room.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Hopkins", sku: "REW5875MCEOHK", image: "rew5875mceohk.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Berwick", sku: "REW5875MCEOBW", image: "rew5875mceobw.jpg" },
          { name: "Stratton", sku: "REW5875MCEOST", image: "rew5875mceost.jpg", room: "rew5875mceost-room.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Nichols", sku: "REW5875MCEONC", image: "rew5875mceonc.jpg" },
          { name: "Coburn", sku: "REW5875MCEOCO", image: "rew5875mceoco.jpg" },
          { name: "Sanborn", sku: "REW5875MCEOSB", image: "rew5875mceosb.jpg", room: "rew5875mceosb-room.jpg" },
          { name: "Hatch", sku: "REW5875MCEOHC", image: "rew5875mceohc.jpg" },
          { name: "Fowler", sku: "REW5875MCEOFW", image: "rew5875mceofw.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] }
      ],
    },
    {
      slug: "sylvania",
      title: "Sylvania Collection",
      line: "engineered",
      category: "hardwood",
      description: "The Sylvania Collection offers Character White Oak and Walnut with a sawn, resandable surface in an array of colors that blends both modern European and classic American aesthetics. Each Sylvania board is hand-stained by an experienced craftsmen to achieve a more rich, subtly layered color than standard machine staining. Featuring precision milling and a silky, ultra-matte urethane finish from Germany.",
      specs: [
        { label: "Grade", value: "Character" },
        { label: "Thickness", value: "9/16\"" },
        { label: "Width", value: "7\"" },
        { label: "Length", value: "RL 17\" - 84\" (25% full)" },
        { label: "Wear layer", value: "3mm" },
        { label: "Backing", value: "Lumber Core" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "White Oak Potter", sku: "REW9167SVPT", image: "rew9167svpt.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "White Oak Butler", sku: "REW9167SVBU", image: "rew9167svbu.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "Walnut Natural", sku: "REW9167SVWN", image: "rew9167svwn.jpg",
          specs: [
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Smooth" }
          ] },
          { name: "White Oak Fayette", sku: "REW9167SVFY", image: "rew9167svfy.jpg", room: "rew9167svfy-room.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "White Oak Blair", sku: "REW9167SVBL", image: "rew9167svbl.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "White Oak Cambria", sku: "REW9167SVCB", image: "rew9167svcb.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "Walnut Clarion", sku: "REW9167SVWC", image: "rew9167svwc.jpg",
          specs: [
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Smooth" }
          ] }
      ],
    },
    {
      slug: "europa",
      title: "Europa Collection",
      line: "engineered",
      category: "hardwood",
      description: "Made in Europe with uncompromising quality, the Europa Collection offers classic Scandinavian styling. These floors feature consistently long planks in Prime Grade that is virtually free of knots, for an elegant, uniform look. The smooth European Oak floors are offered in subtle, light colors that bring a clean, modern, vibrant look to any space, finished off with a durable ultra-matte urethane finish.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Prime" },
        { label: "Thickness", value: "9/16\"" },
        { label: "Width", value: "5-1/2\"" },
        { label: "Length", value: "RL 23\" - 86\" (67% full)" },
        { label: "Wear layer", value: "3.5mm" },
        { label: "Finish", value: "UV Urethane w/ Aluminum Oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Elbe", sku: "REW916512EUEL", image: "rew916512euel.jpg",
          specs: [
            { label: "Texture", value: "Smooth, micro-beveled edges" },
            { label: "Backing", value: "Lumber Core" }
          ] },
          { name: "Loire", sku: "REW916512EULR", image: "rew916512eulr.jpg",
          specs: [
            { label: "Texture", value: "Smooth, micro-beveled edges" },
            { label: "Backing", value: "3 Ply Lumber" }
          ] },
          { name: "Tiber", sku: "REW916512EUTB", image: "rew916512eutb.jpg",
          specs: [
            { label: "Texture", value: "Wire-Brush, micro-beveled edges" },
            { label: "Backing", value: "3 Ply Lumber" }
          ] },
          { name: "Rhine", sku: "REW916512EURH", image: "rew916512eurh.jpg",
          specs: [
            { label: "Texture", value: "Smooth, micro-beveled edges" },
            { label: "Backing", value: "3 Ply Lumber" }
          ] },
          { name: "Sava", sku: "REW916512EUSV", image: "rew916512eusv.jpg",
          specs: [
            { label: "Texture", value: "Smooth, micro-beveled edges" },
            { label: "Backing", value: "3 Ply Lumber" }
          ] }
      ],
    },
    {
      slug: "islands",
      title: "Islands Collection",
      line: "engineered",
      category: "hardwood",
      description: "An upgrade to Reward's popular Shores Collection, the Islands Collection features wider and longer planks than the original classic. \"Modern luxury\" best describes this gorgeous range of colors achieved through our advanced smoking and staining technologies. These techniques result in a subtle, naturally aged appearance, with a wide range of colors to suit virtually any residential or commercial aesthetic.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Wire Brushed" },
        { label: "Thickness", value: "1/2\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "RL 23\" - 82\" (60% full)" },
        { label: "Wear layer", value: "2mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Barbados", sku: "REW1275ISBB", image: "rew1275isbb.jpg" },
          { name: "Cayman", sku: "REW1275ISCM", image: "rew1275iscm.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Curacao", sku: "REW1275ISCC", image: "rew1275iscc.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Nevis", sku: "REW1275ISNV", image: "rew1275isnv.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Aruba", sku: "REW1275ISAR", image: "rew1275isar.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Trinidad", sku: "REW1275ISTR", image: "rew1275istr.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] },
          { name: "Tortola", sku: "REW1275ISTT", image: "rew1275istt.jpg",
          specs: [
            { label: "Treatment", value: "Smoked" }
          ] }
      ],
    },
    {
      slug: "provence-iii",
      title: "Provence III Collection",
      line: "engineered",
      category: "hardwood",
      description: "The latest update to our renowned Provence series, Provence III takes this line to new heights with a longer mix of plank lengths and gorgeous new colors that meet today's demand for more neutral, natural hues. Stately 7.5\" wide boards are well suited to today's open floor plans, while the updated colors add inviting sophistication. Provence III offers quality, luxury, wide-plank flooring at a value unexpected for engineered hardwood flooring of this caliber.",
      specs: [
        { label: "Grade", value: "Rustic" },
        { label: "Thickness", value: "1/2\"" },
        { label: "Wear layer", value: "2mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane Finish w/Aluminum Oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "European Oak Auvare", sku: "REW1275P3AU", image: "rew1275p3au.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Auvare Herringbone", sku: "REW12434P3AUHB", image: "rew12434p3auhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Cheval", sku: "REW1275P3CV", image: "rew1275p3cv.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Cheval Herringbone", sku: "REW12434P3CVHB", image: "rew12434p3cvhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak La Bonde", sku: "", image: "provence-iii-european-oak-la-bonde.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak La Bonde Herringbone", sku: "REW12434P3LBHB", image: "rew12434p3lbhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak La Garde", sku: "REW1275P3LG", image: "rew1275p3lg.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak La Garde Herringbone", sku: "REW12434P3LGHB", image: "rew12434p3lghb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Lauron", sku: "REW1275P3LN", image: "rew1275p3ln.jpg", room: "rew1275p3ln-room.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Lauron Herringbone", sku: "REW12434P3LNHB", image: "rew12434p3lnhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Reverie", sku: "REW1275P3RR", image: "rew1275p3rr.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Reverie Herringbone", sku: "REW12434P3RRHB", image: "rew12434p3rrhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Rousset", sku: "REW1275P3RS", image: "rew1275p3rs.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Rousset Herringbone", sku: "REW12434P3RSHB", image: "rew12434p3rshb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Tartonne", sku: "REW1275P3TR", image: "rew1275p3tr.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue Down, Nail + Glue, or Float" }
          ] },
          { name: "European Oak Tartonne Herringbone", sku: "REW12434P3TRHB", image: "rew12434p3trhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue Down, Nail + Glue, or Float" }
          ] },
          { name: "European Oak Venelle", sku: "REW1275P3VL", image: "rew1275p3vl.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "European Oak Venelle Herringbone", sku: "REW12434P3VLHB", image: "rew12434p3vlhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "European Oak" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Hickory Pelisan", sku: "REW1275P3HPE", image: "rew1275p3hpe.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "Hickory" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Hickory Pelisan Herringbone", sku: "REW12434P3HPEHB", image: "rew12434p3hpehb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "Hickory" },
            { label: "Texture", value: "Wire-brushed finish" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Walnut Archail", sku: "REW1275P3WA", image: "rew1275p3wa.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Hand-scraped" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Walnut Archail Herringbone", sku: "REW12434P3WARHB", image: "rew12434p3warhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Hand-scraped" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Walnut Pierlas", sku: "REW1275P3WPL", image: "rew1275p3wpl.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Smooth" },
            { label: "Width", value: "7-1/2\"" },
            { label: "Length", value: "RL 20\"-75\" (62% full)" },
            { label: "Installation", value: "Glue Down, Nail + Glue, or Float" }
          ] },
          { name: "Walnut Pierlas Herringbone", sku: "REW12434P3WPLHB", image: "rew12434p3wplhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Species", value: "Walnut" },
            { label: "Texture", value: "Smooth" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "24\"" },
            { label: "Installation", value: "Glue Down, Nail + Glue, or Float" }
          ] }
      ],
    },
    {
      slug: "camino-ii",
      title: "Camino II Collection",
      line: "engineered",
      category: "hardwood",
      description: "Reward Camino II Collection offers a compilation of today's most popular American species in a wide color palette ranging from light brown to deep charcoal. Subtle hand-scraping and natural time-worn distressing give your home a casual, comfortable appeal.",
      specs: [
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Hand Scraped" },
        { label: "Thickness", value: "1/2\"" },
        { label: "Width", value: "5\"" },
        { label: "Length", value: "RL (16\"-71\")" },
        { label: "Wear layer", value: "2mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "Anti-scratch finish with Aluminum Oxide" },
        { label: "Sheen", value: "Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Maple Natural", sku: "REW125C2M", image: "rew125c2m.jpg",
          specs: [
            { label: "Species", value: "Maple" }
          ] },
          { name: "Hickory Natural", sku: "REW125C2H", image: "rew125c2h.jpg",
          specs: [
            { label: "Species", value: "Hickory" }
          ] },
          { name: "Maple Stirrup", sku: "REW125C2MS", image: "rew125c2ms.jpg", room: "rew125c2ms-room.jpg",
          specs: [
            { label: "Species", value: "Maple" }
          ] },
          { name: "Maple Bourbon", sku: "REW125C2MB", image: "rew125c2mb.jpg",
          specs: [
            { label: "Species", value: "Maple" }
          ] }
      ],
    },
    {
      slug: "avalon",
      title: "Avalon Collection",
      line: "engineered",
      category: "hardwood",
      description: "Authentic wood at a \"plastic\" wood price. What do we mean by that? Reward's Avalon collection is genuine wide plank hardwood flooring at a price that competes with the plastic 'wood look' Rigid Composite floors that have flooded the market in recent years. Real wood flooring increases the value of your home, and Avalon lets you to do that at an exceptional value. Each authentic wood plank is unique and tells its own story, avoiding the repeating patterns and \"plastic feel\" of Rigid Composite floors that scream \"artificial.\" See and feel the rustic charm and natural variation of real Avalon wood floors for yourself.",
      specs: [
        { label: "Texture", value: "Wire-brushed" },
        { label: "Thickness", value: "3/8\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "RL (16\"-82\")" },
        { label: "Wear layer", value: "1.5mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "European Oak Tristan", sku: "REW3875AVTS", image: "rew3875avts.jpg", room: "rew3875avts-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Barant", sku: "REW3875AVBR", image: "rew3875avbr.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Elyan", sku: "REW3875AVEL", image: "rew3875avel.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "Hickory Kay", sku: "REW3875AVHK", image: "rew3875avhk.jpg",
          specs: [
            { label: "Species", value: "Hickory" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Gareth", sku: "REW3875AVGR", image: "rew3875avgr.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rusticr" }
          ] },
          { name: "European Oak Galahad", sku: "REW3875AVGL", image: "rew3875avgl.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Percival", sku: "REW3875AVPV", image: "rew3875avpv.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Bruin", sku: "REW3875AVBN", image: "rew3875avbn.jpg", room: "rew3875avbn-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Lynette", sku: "REW3875AVLN", image: "rew3875avln.jpg", room: "rew3875avln-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Oberon", sku: "REW3875AVOB", image: "rew3875avob.jpg", room: "rew3875avob-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Claudin", sku: "REW3875AVCD", image: "rew3875avcd.jpg", room: "rew3875avcd-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] },
          { name: "European Oak Morien", sku: "REW3875AVMR", image: "rew3875avmr.jpg", room: "rew3875avmr-room.jpg",
          specs: [
            { label: "Species", value: "European Oak" },
            { label: "Grade", value: "Rustic" }
          ] }
      ],
    },
    {
      slug: "castillo",
      title: "Castillo Collection",
      line: "engineered",
      category: "hardwood",
      description: "Uniquely beautiful, uniquely affordable. The Castillo Collection features Arborea, a plantation-grown wood with extraordinary grain structure that is subtle from afar but spectacular up close. With a surface that is scraped with hand tools by experienced craftsmen, the inevitable dings and dents that are a part of living on hardwood will blend naturally into this floor's original rustic charm.",
      specs: [
        { label: "Species", value: "Arborea" },
        { label: "Grade", value: "Character" },
        { label: "Texture", value: "Handscraped" },
        { label: "Thickness", value: "3/8\"" },
        { label: "Width", value: "6-1/2\"" },
        { label: "Length", value: "RL 16\" - 48\" (67% full)" },
        { label: "Wear layer", value: "1.2mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Tulum", sku: "REW3865CSTU", image: "rew3865cstu.jpg" },
          { name: "Tikal", sku: "REW3865CSTK", image: "rew3865cstk.jpg" },
          { name: "Copan", sku: "REW3865CSCP", image: "rew3865cscp.jpg" },
          { name: "Alban", sku: "REW3865CSAL", image: "rew3865csal.jpg" }
      ],
    },
    {
      slug: "el-paso",
      title: "El Paso Collection",
      line: "engineered",
      category: "hardwood",
      description: "The El Paso Collection combines the durability of Hickory, our hardest North American commercial species, with timeless colors and a hand-scraped surface for maximum resistance to life's little mishaps. An American classic, at an incredible value.",
      specs: [
        { label: "Species", value: "Hickory" },
        { label: "Grade", value: "Character" },
        { label: "Texture", value: "Handscraped" },
        { label: "Thickness", value: "3/8\"" },
        { label: "Width", value: "5\"" },
        { label: "Length", value: "RL 16\" - 48\" (50% full)" },
        { label: "Wear layer", value: "1.2mm" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane finish w/ aluminum oxide" },
        { label: "Sheen", value: "Ultra-matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Natural", sku: "REW385LPHN", image: "rew385lphn.jpg" },
          { name: "Bliss", sku: "REW385LPHBL", image: "rew385lphbl.jpg" },
          { name: "Resler", sku: "REW385LPHRS", image: "rew385lphrs.jpg" },
          { name: "Sunland", sku: "REW385LPHSL", image: "rew385lphsl.jpg" },
          { name: "Falcon", sku: "REW385LPHFC", image: "rew385lphfc.jpg" }
      ],
    },
    {
      slug: "heritage",
      title: "Heritage Collection",
      line: "solid",
      category: "hardwood",
      description: "For enthusiasts of time-honored craftsmanship and the enduring allure of traditional solid North American hardwood planks, the Heritage Collection beckons. Within this collection, you'll find a treasure trove of classic aesthetics, all adorned with premium, long-lasting finishes. Crafted from the enduring strength of Canadian Hard Maple in its Select Grade, as well as both Red Oak and White Oak in a Select/#1 Grade – virtually free from knots, these floors exemplify the essence of timeless elegance. They represent more than just flooring; they are a solid testament to your investment in your home, built to stand the test of generations. The Heritage Collection is proudly born and crafted in North America reflecting the rich heritage and timeless quality of North American hardwood.",
      specs: [
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "3/4\"" },
        { label: "Length", value: "RL 12\"-72\"" },
        { label: "Finish", value: "Anti-scratch finish with Aluminum Oxide" },
        { label: "Sheen", value: "Satin" },
        { label: "Installation", value: "Nail-down only" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Maple Natural", sku: "REW34314HRMN", image: "rew34314hrmn.jpg",
          specs: [
            { label: "Species", value: "Maple" },
            { label: "Grade", value: "Select & Better" },
            { label: "Width", value: "3-1/4\"" }
          ] },
          { name: "White Oak Natural 3-1/4 In.", sku: "REW34314HRWON#2", image: "rew34314hrwon-2.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Grade", value: "#1 & Better" },
            { label: "Width", value: "3-1/4\"" }
          ] },
          { name: "Red Oak Natural 3-1/4 In.", sku: "REW34314HRRON#2", image: "rew34314hrron-2.jpg",
          specs: [
            { label: "Species", value: "Red Oak" },
            { label: "Grade", value: "#1 & Better" },
            { label: "Width", value: "3-1/4\"" }
          ] },
          { name: "White Oak Natural 2-1/4 In.", sku: "REW34214HRWON#2", image: "rew34214hrwon-2.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Grade", value: "#1 & Better" },
            { label: "Width", value: "2-1/4\"" }
          ] },
          { name: "Red Oak Natural 2-1/4 In.", sku: "REW34214HRRON#2", image: "rew34214hrron-2.jpg",
          specs: [
            { label: "Species", value: "Red Oak" },
            { label: "Grade", value: "#1 & Better" },
            { label: "Width", value: "2-1/4\"" }
          ] },
          { name: "Red Oak Gunstock", sku: "REW34314HRROG", image: "rew34314hrrog.jpg",
          specs: [
            { label: "Species", value: "Red Oak" },
            { label: "Grade", value: "#1 & Better" },
            { label: "Width", value: "3-1/4\"" }
          ] }
      ],
    },
    ],
  },

  {
    slug: 'monarch-plank',
    name: 'Monarch Plank',
    site: 'https://monarchplank.com',
    blurb:
      'Eleven prefinished collections of wide-plank engineered hardwood \u2014 European oak for the most part, plus Japanese species, Burmese teak and North American hardwoods \u2014 and unfinished French oak for anyone who wants the floor finished on site. Top layers run from 3 mm up to 6 mm, boards up to 11-3/8\u2033 wide and 10 feet long.',
    imageDir: 'monarch',
    lines: [
      { key: "prefinished", label: "Prefinished Engineered", category: "hardwood" },
      { key: "unfinished", label: "Unfinished", category: "hardwood" },
    ],
    collections: [
    {
      slug: "la-grande",
      title: "La Grande Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Building on the enormous success of our flagship Domaine II Collection, Monarch Plank has taken luxury hardwood flooring a step further with the La Grande Collection, featuring even wider and longer boards with the same premium construction. La Grande offers 11-3/8\" wide planks, 10' long boards, premium color treatments, a top-quality ultra-matte urethane finish by Bona of Sweden, and a robust 6mm thick wear layer that offers the same longevity as a solid hardwood floor. We believe La Grande is truly the best hardwood flooring money can buy. Also available by special order in even larger sizes: 13-3/8\" wide x 10' long or 15-3/4\" wide x 13' long.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Thickness", value: "25/32\"" },
        { label: "Width", value: "11-3/8\"" },
        { label: "Length", value: "10'" },
        { label: "Top layer", value: "6 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Lumber" },
        { label: "Finish", value: "Bona® UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Glue-down, Nail + Glue, or Float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Grenoble", sku: "MON341138LAGN", image: "mon341138lagn.jpg",
          specs: [
            { label: "Texture", value: "Soft hand-scrape" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Thyon", sku: "MON341138LATH", image: "mon341138lath.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Venosta", sku: "MON341138LAVN", image: "mon341138lavn.jpg", room: "mon341138lavn-room.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Smoked & Reactive Stain" }
          ] },
          { name: "Lumiere", sku: "MON341138LALM", image: "mon341138lalm.jpg", room: "mon341138lalm-room.jpg",
          specs: [
            { label: "Texture", value: "Wire Brushed" },
            { label: "Treatment", value: "Smoked & Reactive Stain" }
          ] },
          { name: "Nendaz", sku: "MON341138LANN", image: "mon341138lann.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Smoked & Reactive Stain" }
          ] },
          { name: "Parsenn", sku: "MON341138LAPR", image: "mon341138lapr.jpg", room: "mon341138lapr-room.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" }
          ] }
      ],
    },
    {
      slug: "dover-collection",
      title: "Dover Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Much like the stunning natural beauty and historical significance of the white cliffs of Dover, Monarch Plank's Dover collection stands as a symbol of opulence and craftsmanship. With consistently long 8' planks, robust 25/32\" construction, and a 4mm wear layer from authentic Western European Oak, it exudes unparalleled excellence in its class. Meticulously constructed with a formaldehyde-free adhesive and adorned with top-tier color treatments and coatings, the Dover collection offers a taste of European luxury that is both exceptional and accessible.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Thickness", value: "25/32\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "8," },
        { label: "Top layer", value: "4 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Lumber (Hevea)" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Langdon", sku: "MON3475DVLG", image: "mon3475dvlg.jpg",
          specs: [
            { label: "Texture", value: "Wire-brushed" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Bradfield", sku: "MON3475DVBR", image: "mon3475dvbr.jpg",
          specs: [
            { label: "Texture", value: "Hand-scraped" }
          ] },
          { name: "Foxley", sku: "MON3475DVFL", image: "mon3475dvfl.jpg", room: "mon3475dvfl-room.jpg",
          specs: [
            { label: "Texture", value: "Hand-scraped" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Kent", sku: "MON3475DVKN", image: "mon3475dvkn.jpg",
          specs: [
            { label: "Texture", value: "Wire-brushed" }
          ] },
          { name: "Citadel", sku: "MON3475DVCT", image: "mon3475dvct.jpg", room: "mon3475dvct-room.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Walmer", sku: "MON3475DVWM", image: "mon3475dvwm.jpg",
          specs: [
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Ashley", sku: "MON3475DVAS", image: "mon3475dvas.jpg",
          specs: [
            { label: "Texture", value: "Wire-brushed" },
            { label: "Treatment", value: "Reactive Stain" }
          ] }
      ],
    },
    {
      slug: "domaine-ii-collection",
      title: "Domaine II Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Sourced from the legendary, environmentally managed forest of France that are its namesake, Domaine II offers the highest quality European Oak in a floor of unparalleled quality and appearance. Offered in a highly durable Bona Urethane finish, Domaine II Herringbone floors curates the most sought after colors from the Domaine II collection. Long planks and wide widths are trademark features of the original planks and these matching herringbone patterns are proportionality designed. The distinctively larger than normal pieces elegantly interlock in a distinctly modern twist on arguably the most recognized pattern in hardwood floors. The herringbone pattern is perfectly matched to the respective planks, both in appearance and thickness allowing seamless transitions when used in unison on a project. Only through the most advances techniques in staining are we able to offer a urethane coated floor that has as natural an appearance as its predecessor. These heavily constructed floors have the same sanding surface as solid wood floors and will last for generations to come. The Domaine II collection is beauty without compromise, with a range of gorgeous colors created through smoking and advanced \"reactive\" stain technologies.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Thickness", value: "3/4\"" },
        { label: "Top layer", value: "6 mm Sawn Top Layer" },
        { label: "Finish", value: "Bona® UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Retz", sku: "MONSW3495D2RZ", image: "monsw3495d2rz.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Retz Herringbone", sku: "MON34434DRZ2HB", image: "mon34434drz2hb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "33\"" },
            { label: "Backing", value: "Hardwood Lumber (Hevea)" }
          ] },
          { name: "Lorraine", sku: "MONSW3495D2LO", image: "monsw3495d2lo.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Wire Brushed" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Montrichard", sku: "MONSW3495D2MC", image: "monsw3495d2mc.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Wire Brushed, Softly Hand Scraped" },
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Montrichard Herringbone", sku: "", image: "domaine-ii-montrichard-herringbone.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Texture", value: "Hand Scraped" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "33\"" },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Verte", sku: "MONSW3495D2VT", image: "monsw3495d2vt.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Smooth w/Natural wood grain" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Verte Herringbone", sku: "", image: "domaine-ii-verte-herringbone.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "33\"" },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Allier", sku: "MONSW3495D2AE", image: "monsw3495d2ae.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Hand Scraped" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Allier Herringbone", sku: "", image: "domaine-ii-allier-herringbone.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Texture", value: "Hand Scraped" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "33\"" },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Nebbia", sku: "MONSW3475VNB", image: "monsw3475vnb.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Smoked & Reactive Stain" },
            { label: "Width", value: "9- 1/2\"\"" },
            { label: "Length", value: "8," },
            { label: "Backing", value: "Hardwood Lumber" }
          ] },
          { name: "Nebbia Herringbone", sku: "", image: "domaine-ii-nebbia-herringbone-copy.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Texture", value: "Smooth" },
            { label: "Treatment", value: "Smoked & Reactive" },
            { label: "Width", value: "4-3/4\"" },
            { label: "Length", value: "33\"" },
            { label: "Backing", value: "Hardwood Lumber" }
          ] }
      ],
    },
    {
      slug: "manor",
      title: "Manor Collection",
      line: "prefinished",
      category: "hardwood",
      description: "The Manor Collection offers the dramatic plank size and robust thickness of our flagship Domaine Collection, at a value that is simply unsurpassed. Featuring Country Grade European Oak that highlights all of the natural character of the wood, including cracks from the heart of the tree, the Manor Collection is finished in beautiful tannin-reactive colors for natural, neutral hues. This is all topped off with an ultra-low gloss urethane finish by Bona of Sweden, for maximum durability and easy maintenance. Wide, long and offering as many resandings as a traditional solid wood floor, this is 'no compromise' wood flooring at remarkably accessible pricing.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Country" },
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "25/32\"" },
        { label: "Width", value: "9-1/2\"" },
        { label: "Length", value: "23\" - 96\" (84% full)" },
        { label: "Top layer", value: "6 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Lumber" },
        { label: "Finish", value: "Bona® UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Glue down, nail + glue, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Aldin", sku: "MONSW3495MAL", image: "monsw3495mal.jpg", room: "monsw3495mal-room.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Barnsley", sku: "MONSW3495MBR", image: "monsw3495mbr.jpg", room: "monsw3495mbr-room.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Coleman", sku: "MONSW3495MCL", image: "monsw3495mcl.jpg",
          specs: [
            { label: "Treatment", value: "Smoked & Reactive Stain" }
          ] },
          { name: "Campton", sku: "MONSW3495MCM", image: "monsw3495mcm.jpg", room: "monsw3495mcm-room.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Sutton", sku: "MONSW3495MSU", image: "monsw3495msu.jpg", room: "monsw3495msu-room.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Winslow", sku: "MONSW3495MWN", image: "monsw3495mwn.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" }
          ] },
          { name: "Bowden", sku: "MONSW3495MBD", image: "monsw3495mbd.jpg",
          specs: [
            { label: "Treatment", value: "Smoked & Reactive Stain" }
          ] }
      ],
    },
    {
      slug: "tableau",
      title: "Tableau Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Touched by the master's hand, each of these gorgeous colors is an interpretation of a different element in nature, designed to evoke a different sensory experience. Featuring dramatic wide planks and consistent long lengths, the Tableau collection is nature reflected through human experience, like the works of the legendary French Impressionist painters whose names the colors bear.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Wire brushed" },
        { label: "Treatment", value: "Smoked" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "8-5/8\"" },
        { label: "Length", value: "86-5/8\"" },
        { label: "Top layer", value: "4 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Monet", sku: "MONH58858TMN", image: "monh58858tmn.jpg", room: "monh58858tmn-room.jpg" },
          { name: "Renoir", sku: "MONH58858TRR", image: "monh58858trr.jpg", room: "monh58858trr-room.jpg" },
          { name: "Latour", sku: "MONH58858TLT", image: "monh58858tlt.jpg" },
          { name: "Cezanne", sku: "MONH58858TCZ", image: "monh58858tcz.jpg" },
          { name: "Matisse", sku: "MONH58858TMS", image: "monh58858tms.jpg" },
          { name: "Degas", sku: "MONH58858TDG", image: "monh58858tdg.jpg" },
          { name: "Bazille", sku: "MONH58858TBZ", image: "monh58858tbz.jpg" },
          { name: "Cassatt", sku: "MONH58858TCS", image: "monh58858tcs.jpg" },
          { name: "Sisley", sku: "MONH58858TSS", image: "monh58858tss.jpg" },
          { name: "Forain", sku: "MONH58858TFR", image: "monh58858tfr.jpg" },
          { name: "Morisot", sku: "MONH58858TMR", image: "monh58858tmr.jpg" },
          { name: "Van Gogh", sku: "MONH58858TVG", image: "monh58858tvg.jpg" }
      ],
    },
    {
      slug: "hokkaido",
      title: "Hokkaido Collection",
      line: "prefinished",
      category: "hardwood",
      description: "The Hokkaido Collection Long used in traditional Japanese furniture and construction, these gorgeous woods have never before been available as flooring in North America. Through trusted relationships within the tight-knit circle of suppliers in the rugged mountains off northern Japan, Monarch Plank can now offer exclusive access to these very special materials. True to the traditions of Japanese design and architecture, the Hokkaido collection venerates these woods by presenting them in pure, minimalist refinement. Offered in wide planks with a clear, ultra-matte finish that showcases the natural color and grain, the Hokkaido Collection caters to those who seek and appreciate understated elegance.",
      specs: [
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "7-1/2\"" },
        { label: "Length", value: "23\"-75\"" },
        { label: "Top layer", value: "4 mm Dry-Sawn Top Layer" },
        { label: "Backing", value: "Harwood Plywood" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" }
      ],
      colours: [
          { name: "Nara Natural", sku: "MON5875HJONN", image: "mon5875hjonn.jpg", room: "mon5875hjonn-room.jpg",
          specs: [
            { label: "Species", value: "Nara (Japanese Oak)" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
          ] },
          { name: "Nara Raw Look", sku: "MON5875HJONR", image: "mon5875hjonr.jpg", room: "mon5875hjonr-room.jpg",
          specs: [
            { label: "Species", value: "Nara (Japanese Oak)" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial. Click to View our Hokkaido Collection Brochure" }
          ] },
          { name: "Nara Smoked", sku: "MON5875HJONS", image: "mon5875hjons.jpg", room: "mon5875hjons-room.jpg",
          specs: [
            { label: "Species", value: "Nara (Japanese Oak)" },
            { label: "Treatment", value: "Smoked" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial. Click to View our Hokkaido Collection Brochure" }
          ] },
          { name: "Nara Light Smoked", sku: "MON5875HJONLS", image: "mon5875hjonls.jpg", room: "mon5875hjonls-room.jpg",
          specs: [
            { label: "Species", value: "Nara (Japanese Oak)" },
            { label: "Treatment", value: "Smoked" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial. Click to View our Hokkaido Collection Brochure" }
          ] },
          { name: "Kuri Smoked", sku: "MON5875HJCS", image: "mon5875hjcs.jpg", room: "mon5875hjcs-room.jpg",
          specs: [
            { label: "Species", value: "Kuri (Japanese Chestnut)" },
            { label: "Treatment", value: "Smoked" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial. Click to View our Hokkaido Collection Brochure" }
          ] },
          { name: "Tamo Raw Look", sku: "MON5875HJAR", image: "mon5875hjar.jpg", room: "mon5875hjar-room.jpg",
          specs: [
            { label: "Species", value: "Tamo (Japanese Ash)" },
            { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial. Click to View our Hokkaido Collection Brochure" }
          ] }
      ],
    },
    {
      slug: "regent",
      title: "Regent Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Discover the epitome of European elegance with a contemporary twist in our Regent Collection. Featuring pure Prime Grade European Oak, this flooring exudes timeless allure with its clarity that is virtually free of knots or excessive character. Its understated and refined neutral hues seamlessly complement modern designs. With a premium ultra-matte urethane coating by Bona of Sweden, these luxury engineered floors flaunt consistently lengthy planks and a substantial 4mm thick top layer, ensuring durability and style that endure the test of time. Welcome to the world of sophistication—welcome to the Regent Collection.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Prime" },
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "7- 1/2\"" },
        { label: "Top layer", value: "4 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Lumber (Hevea)" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Juliana", sku: "MON5875REJU", image: "mon5875reju.jpg", room: "mon5875reju-room.jpg",
          specs: [
            { label: "Length", value: "84\"" },
            { label: "Installation", value: "Nail-down, glue-down, or float" }
          ] },
          { name: "Isabella", sku: "MON5875REIS", image: "mon5875reis.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Length", value: "84\"" },
            { label: "Installation", value: "Nail-down, glue-down, or float" }
          ] },
          { name: "Carolina", sku: "MON5875RECL", image: "mon5875recl.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Length", value: "84\"" },
            { label: "Installation", value: "Nail-down, glue-down, or float" }
          ] },
          { name: "Eleanor", sku: "MON5875REEL8", image: "mon5875reel8.jpg",
          specs: [
            { label: "Length", value: "23\" - 96\" (84% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Margaret", sku: "MON5875REMG8", image: "mon5875remg8.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Length", value: "23\" - 96\" (84% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Anna", sku: "MON5875REAN", image: "mon5875rean.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Length", value: "23\" - 96\" (84% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] },
          { name: "Elizabeth", sku: "MON5875REEB", image: "mon5875reeb.jpg",
          specs: [
            { label: "Treatment", value: "Reactive Stain" },
            { label: "Length", value: "23\" - 96\" (84% full)" },
            { label: "Installation", value: "Glue down, nail + glue, or float" }
          ] }
      ],
    },
    {
      slug: "premio",
      title: "Premio Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Introducing the Premio Collection, where the luxurious allure of Prime Grade Oak takes center stage. This exquisite collection offers American Oak in its pristine Prime Grade form, virtually devoid of knots, all at an extraordinary value that defies the standards of its caliber and thickness. Leveraging an innovative proprietary process, we have mastered the art of taming the inherent pink and yellow undertones characteristic of American Oak, resulting in a palette of light, neutral shades that were once exclusively associated with European Oak materials. For discerning customers in pursuit of a refined and elegant Prime Grade flooring solution, who may have experienced astonishment at the price tags of some Prime Grade European Oak alternatives, the Premio Collection is a source of pure delight.",
      specs: [
        { label: "Species", value: "Red Oak" },
        { label: "Grade", value: "Prime" },
        { label: "Texture", value: "Smooth" },
        { label: "Treatment", value: "Smoked & Reactive Stain" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Length", value: "Random 23\"-86\"" },
        { label: "Top layer", value: "4 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Veranda", sku: "MON5875PRVR", image: "mon5875prvr.jpg",
          specs: [
            { label: "Width", value: "7-1/2\"" }
          ] },
          { name: "Bella", sku: "MON5875PRBL", image: "mon5875prbl.jpg",
          specs: [
            { label: "Width", value: "7-1/2\"" }
          ] },
          { name: "Cielo", sku: "MON5875PRCL", image: "mon5875prcl.jpg",
          specs: [
            { label: "Width", value: "7-1/2\"" }
          ] },
          { name: "Duna", sku: "MON5865PRDU", image: "mon5865prdu.jpg", room: "mon5865prdu-room.jpg",
          specs: [
            { label: "Width", value: "6- 1/2\"" }
          ] },
          { name: "Aria", sku: "MON5865PRAR", image: "mon5865prar.jpg", room: "mon5865prar-room.jpg",
          specs: [
            { label: "Width", value: "6- 1/2\"" }
          ] },
          { name: "Vista", sku: "MON5875PRVS", image: "mon5875prvs.jpg",
          specs: [
            { label: "Width", value: "7-1/2\"" }
          ] },
          { name: "Vento", sku: "MON5865PRVT", image: "mon5865prvt.jpg", room: "mon5865prvt-room.jpg",
          specs: [
            { label: "Width", value: "6- 1/2\"" }
          ] }
      ],
    },
    {
      slug: "vinland",
      title: "Vinland Collection",
      line: "prefinished",
      category: "hardwood",
      description: "Until now, it has been hard to find prefinished engineered flooring that features traditional North American species in their natural beauty, combined with thick, top quality construction. Recognizing that need, we built the Vinland collection using premium Northern Appalachian hardwoods, a Bona High Durability(insert registered trademark symbol here) crystal-clear matte finish, hardwood plywood backing, longer average lengths than the competition, and a thick, resandable 4mm wear layer. With wide widths and your choice of Select Grade or Light Rustic grade in every species, the Vinland Collection ignites the passions of connoisseurs of these classic American hardwoods.",
      specs: [
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Length", value: "24\"-94.5\"" },
        { label: "Top layer", value: "4 mm Dry-Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "Bona® UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "White Oak Select", sku: "MONVL586SEWO", image: "monvl586sewo.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Grade", value: "Select" },
            { label: "Width", value: "6\"" }
          ] },
          { name: "White Oak Light Rustic", sku: "MONVL587LRWO", image: "monvl587lrwo.jpg", room: "monvl587lrwo-room.jpg",
          specs: [
            { label: "Species", value: "White Oak" },
            { label: "Grade", value: "Light Rustic" },
            { label: "Width", value: "7\"" }
          ] },
          { name: "Walnut Select", sku: "MONVL586SEW", image: "monvl586sew.jpg",
          specs: [
            { label: "Species", value: "Walnut" },
            { label: "Grade", value: "Select" },
            { label: "Width", value: "6\"" }
          ] },
          { name: "Red Oak Light Rustic", sku: "MONVL587LRRO", image: "monvl587lrro.jpg",
          specs: [
            { label: "Species", value: "Red Oak" },
            { label: "Grade", value: "Light Rustic" },
            { label: "Width", value: "7\"" }
          ] },
          { name: "Hickory Light Rustic", sku: "MONVL587LRH", image: "monvl587lrh.jpg",
          specs: [
            { label: "Species", value: "Hickory" },
            { label: "Grade", value: "Light Rustic" },
            { label: "Width", value: "7\"" }
          ] },
          { name: "Maple Light Rustic", sku: "MONVL587LRM", image: "monvl587lrm.jpg",
          specs: [
            { label: "Species", value: "Maple" },
            { label: "Grade", value: "Light Rustic" },
            { label: "Width", value: "7\"" }
          ] },
          { name: "Walnut Light Rustic", sku: "MONVL587LRW", image: "monvl587lrw.jpg",
          specs: [
            { label: "Species", value: "Walnut" },
            { label: "Grade", value: "Light Rustic" },
            { label: "Width", value: "7\"" }
          ] },
          { name: "Red Oak Select", sku: "MONVL586SERO", image: "monvl586sero.jpg",
          specs: [
            { label: "Species", value: "Red Oak" },
            { label: "Grade", value: "Select" },
            { label: "Width", value: "6\"" }
          ] },
          { name: "Hickory Select", sku: "MONVL586SEH", image: "monvl586seh.jpg",
          specs: [
            { label: "Species", value: "Hickory" },
            { label: "Grade", value: "Select" },
            { label: "Width", value: "6\"" }
          ] },
          { name: "Maple Select", sku: "MONVL586SEM", image: "monvl586sem.jpg",
          specs: [
            { label: "Species", value: "Maple" },
            { label: "Grade", value: "Select" },
            { label: "Width", value: "6\"" }
          ] }
      ],
    },
    {
      slug: "true-teak",
      title: "True Teak Collection",
      line: "prefinished",
      category: "hardwood",
      description: "For centuries, genuine Burmese Teak (Tectona grandis) has been one of the most precious and sought after woods on Earth. Revered not only for its exquisite aesthetics but also for its remarkable resistance to decay, as well as its ability to withstand the challenges of moisture-induced expansion and contraction. Teak has long been the cherished choice of artisans in the realms of upscale furniture crafting, boat construction, and woodworking. Teak's deep chestnut brown color punctuated by subtle black streaks and unique grain structure make it among the most beautiful woods available. Monarch Plank is proud to offer genuine Teak in an engineered format made with formaldehyde-free adhesive, featuring a thick, 4mm sawn wear layer and a silky, ultra-matte finish. 100% of the wood in our True Teak flooring comes from responsibly managed plantation forests in Thailand.",
      specs: [
        { label: "Species", value: "Teak" },
        { label: "Grade", value: "Light Rustic" },
        { label: "Texture", value: "Smooth" },
        { label: "Thickness", value: "5/8\"" },
        { label: "Width", value: "7-1/4\"" },
        { label: "Length", value: "23-1/2\"-82-1/2\"" },
        { label: "Top layer", value: "4 mm Dry-Sawn Top Layer" },
        { label: "Backing", value: "Solid Lumber Core, 100% Teak in all layers" },
        { label: "Finish", value: "UV Urethane" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Natural Light Rustic", sku: "MON58714TT3LRN", image: "mon58714tt3lrn.jpg" },
          { name: "Bleached Light Rustic", sku: "MON58714TT3LRB", image: "mon58714tt3lrb.jpg",
          specs: [
            { label: "Treatment", value: "Reactive" }
          ] }
      ],
    },
    {
      slug: "lago",
      title: "Lago Collection",
      line: "prefinished",
      category: "hardwood",
      description: "The Lago collection's timeless colors blend well with anything from Mediterranean to ultra-modern design, offering old world elegance at a price that defies its regal look. These floors feature an ultra low-gloss urethane finish that provides the look of an oil finish, with simpler maintenance.",
      specs: [
        { label: "Species", value: "European Oak" },
        { label: "Grade", value: "Rustic" },
        { label: "Texture", value: "Wire-brushed" },
        { label: "Thickness", value: "9/16\"" },
        { label: "Top layer", value: "3 mm Sawn Top Layer" },
        { label: "Backing", value: "Hardwood Plywood" },
        { label: "Finish", value: "UV Urethane Finish" },
        { label: "Gloss level", value: "Ultra-Matte" },
        { label: "Installation", value: "Nail-down, glue-down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Finish warranty", value: "25 Year Residential and 3 Year Light Commercial" }
      ],
      colours: [
          { name: "Como", sku: "MONC9167LEOCM", image: "monc9167leocm.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Devero", sku: "MONC9167LEODV", image: "monc9167leodv.jpg", room: "monc9167leodv-room.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Como Herringbone", sku: "MONC9167LEOCMHB", image: "monc9167leocmhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] },
          { name: "Devero Herringbone", sku: "MONC9164LEODVHB", image: "monc9164leodvhb.jpg", room: "monc9164leodvhb-room.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] },
          { name: "Ampola", sku: "MONC9167LEOAP", image: "monc9167leoap.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Ampola Herringbone", sku: "MONC9164LEOAPHB", image: "monc9164leoaphb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] },
          { name: "Belviso", sku: "MONC9167LEOBV", image: "monc9167leobv.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Treatment", value: "Carbonized" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Belviso Herringbone", sku: "MONC9167LEOBVHB", image: "monc9167leobvhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Treatment", value: "Carbonized" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] },
          { name: "Bolsena", sku: "MONC9167LEOBL", image: "monc9167leobl.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Bolsena Herringbone", sku: "MONC9164LEOBLHB", image: "monc9164leoblhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] },
          { name: "Moro", sku: "MONC9167LEOMR", image: "monc9167leomr.jpg",
          specs: [
            { label: "Format", value: "Plank" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "7\"" },
            { label: "Length", value: "Random 23\"-86\"" }
          ] },
          { name: "Moro Herringbone", sku: "MONC9167LEOMRHB", image: "monc9167leomrhb.jpg",
          specs: [
            { label: "Format", value: "Herringbone" },
            { label: "Treatment", value: "Smoked" },
            { label: "Width", value: "4-3/8\"" },
            { label: "Length", value: "26\"" }
          ] }
      ],
    },
    {
      slug: "unfinished-french-oak",
      title: "Unfinished French Oak",
      line: "unfinished",
      category: "hardwood",
      description: "Supplied raw, to be sanded and finished after it is laid — not prefinished. Monarch's French oak is single-origin, from Burgundy, and comes in two grades plus a herringbone. Stock sizes run from a 5/8\" x 7\" board with a 4 mm top layer up to 25/32\" x 10\" with 6 mm, in lengths to 13 feet; what is held in each is listed against it, and Monarch will mill other sizes to order.",
      ownCopy: true,
      specs: [
        { label: "Species", value: "French Oak, single-origin" },
        { label: "Backing", value: "Exterior-grade hardwood plywood, waterproof formaldehyde-free adhesive" },
        { label: "Installation", value: "Glue down, nail + glue, nail down, or float" },
        { label: "Structural warranty", value: "Lifetime" },
        { label: "Origin", value: "Burgundy, France" },
        { label: "Surface", value: "Pre-sanded, precision-milled" },
        { label: "Emissions", value: "No added urea formaldehyde (NAUF)" },
        { label: "Radiant heat", value: "Depends on species and width — see Monarch’s installation instructions" }
      ],
      colours: [
          { name: "Prime Grade", sku: "", image: "unfinished-french-oak-prime.jpg",
          specs: [
            { label: "Grade character", value: "Only occasional, very small knots, with minimal sapwood and far fewer character marks than Rustic Grade" },
            { label: "Stock sizes", value: "5/8\" x 7\" with a 4 mm top layer, RL 2'-8' · 3/4\" x 7\", 5 mm · 3/4\" x 8\", 5 mm · 25/32\" x 10\", 6 mm, RL 3'-13'" },
            { label: "Edges", value: "Square" }
          ] },
          { name: "Rustic Grade", sku: "", image: "unfinished-french-oak-rustic.jpg",
          specs: [
            { label: "Grade character", value: "Knots, lighter new-growth sapwood, mineral streaks and small cracks" },
            { label: "Stock sizes", value: "5/8\" x 7\" with a 4 mm top layer, RL 2'-10' · 3/4\" x 5\", 5 mm · 3/4\" x 7\", 5 mm · 3/4\" x 8\", 5 mm · 3/4\" x 11-3/4\", 5 mm, RL 7'-13' · 25/32\" x 10\", 6 mm, RL 3'-13'" },
            { label: "Edges", value: "Square" }
          ] },
          { name: "Herringbone", sku: "", image: "unfinished-french-oak-herringbone.jpg",
          specs: [
            { label: "Grade character", value: "Rustic Grade as standard; Prime Grade and a chevron pattern available to order" },
            { label: "Stock sizes", value: "3/4\" x 4\" with a 5 mm top layer, 28\" fixed length" },
            { label: "Edges", value: "Square (beveling available by request)" }
          ] }
      ],
    },
    ],
  },
];

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);

/** Collections a brand offers within one of this site's categories. */
export const collectionsFor = (brand: Brand, category: string) =>
  brand.collections.filter((c) => c.category === category);

/** Total colours a brand offers, optionally within one category. */
export const colourCount = (brand: Brand, category?: string) =>
  brand.collections
    .filter((c) => !category || c.category === category)
    .reduce((n, c) => n + c.colours.length, 0);
