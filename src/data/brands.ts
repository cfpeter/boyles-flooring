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

   Specifications are deliberately absent: the manufacturer's storefront does
   not publish per-colour dimensions, and guessing them would be worse than
   omitting them. Add a `specs` block per collection once confirmed.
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
      'Waterproof laminate and rigid-core vinyl built around a triple moisture barrier. One of the lines on the showroom floor, so you can walk on it before you decide.',
    imageDir: 'republic',
    lines: [
      { key: "woodmax", label: "WoodMax — Waterproof Laminate", category: "laminate" },
      { key: "pure-spc", label: "Pure SPC", category: "luxury-vinyl" },
      { key: "spc-max", label: "SPC Max", category: "luxury-vinyl" },
      { key: "designer-pro", label: "Designer Pro", category: "luxury-vinyl" },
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
          { name: "Bear Oak", sku: "bear-oak", image: "bear-oak.jpg" },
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
          { name: "California Gold", sku: "california-gold", image: "california-gold.jpg" },
          { name: "Coastal Sand", sku: "coastal-sand", image: "coastal-sand.jpg" },
          { name: "Norway Oak", sku: "norway-oak", image: "norway-oak.jpg" },
          { name: "Southern Magnolia", sku: "southern-magnolia", image: "southern-magnolia.jpg" },
          { name: "Silver Elm", sku: "silver-elm", image: "silver-elm.jpg" },
          { name: "River Cypress", sku: "river-cypress", image: "river-cypress.jpg" }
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
    }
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
    ],
  },
  {
    slug: 'oasis',
    name: 'Oasis',
    site: 'https://oasiswoodflooring.com',
    blurb:
      'Water-resistant laminate named after the Sierra Nevada — Clark Range, El Capitan, Mirror Lake. Two plank formats, thirteen colours.',
    imageDir: 'oasis',
    lines: [
      { key: "laminate", label: "Water-Resistant Laminate", category: "laminate" },
    ],
    collections: [
    {
      slug: "water-resistant-laminate",
      title: "Water-Resistant Laminate",
      line: "laminate",
      category: "laminate",
      description: "Oasis's water-resistant laminate, named after the Sierra Nevada. Supplied in two plank formats — a 1215x195x8mm board and a longer, thicker 1515x238x12mm board — so the size is listed against each colour.",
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
    }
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
