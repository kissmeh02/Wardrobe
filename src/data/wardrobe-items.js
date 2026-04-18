/**
 * Master wardrobe inventory.
 * Each category contains items with pricing, descriptions, and tags.
 */
export const WARDROBE_CATEGORIES = [
  {
    id: "denim",
    name: "Raw Selvedge Denim — Bootcut / Wide Leg",
    filter: "everyday",
    note: "Fit: Waist 33-34 · Bootcut or wide leg · Order W34 in Japanese brands for a true 33 waist on raw unsanforized denim",
    items: [
      { id: "d1", name: "Momotaro #400 Standard Wide 14.7oz — Tokuno Indigo", brand: "Momotaro Jeans", qty: 1, price: 450, desc: "Wide straight silhouette, loose thigh, high rise. The flagship wide cut — deep Tokuno Blue indigo with GTB stripe. Available W33 and W34.", link: "https://momotaro-jeans.com", tags: ["size"] },
      { id: "d2", name: "Momotaro #400 Standard Wide 14.7oz — Black", brand: "Momotaro Jeans", qty: 1, price: 450, desc: "Same wide #400 cut in double-black sulfur-dyed fabric. Rich deep black. Available W33 and W34.", link: "https://momotaro-jeans.com", tags: ["size"] },
      { id: "d3", name: "IH-634S-142 21oz Wide Straight", brand: "Iron Heart", qty: 1, price: 430, desc: "Iron Heart wide straight in their 21oz selvedge. Opens perfectly at the hem over boots. W33/W34 available. Your work denim.", link: "https://ironheart.co.uk", tags: ["work", "size"] },
      { id: "d4", name: "Pure Blue Japan GRE-019 14oz Wide Tapered", brand: "Pure Blue Japan", qty: 1, price: 375, desc: "Wide-leg with a unique greencast indigo selvedge. Exceptional fades into blue-green. Available W33/W34 via Self Edge. Stands apart from straight indigo.", link: "https://www.selfedge.com", tags: ["size"] },
    ],
  },
  {
    id: "thermals",
    name: "Thermals & Base Layers",
    filter: "everyday",
    items: [
      { id: "t1", name: "IH-536S Long Sleeve Crew — Black x6", brand: "Iron Heart", qty: 6, price: 140, desc: "Heavyweight supima cotton shirts. Worn as thermals or standalone — built to last decades.", link: "https://ironheart.co.uk", tags: [] },
      { id: "t2", name: "IH-536S Long Sleeve Crew — Grey x6", brand: "Iron Heart", qty: 6, price: 140, desc: "Same bombproof construction in mid-grey.", link: "https://ironheart.co.uk", tags: [] },
      { id: "t3", name: "IH-536S Long Sleeve Crew — White x6", brand: "Iron Heart", qty: 6, price: 140, desc: "Clean white for a sharper look under layers.", link: "https://ironheart.co.uk", tags: [] },
      { id: "t4", name: "K2 FR Long Sleeve Thermal — Work x6", brand: "Carhartt", qty: 6, price: 65, desc: "Flame-resistant FR thermal for the jobsite. No compromise on safety.", link: "https://www.carhartt.com", tags: ["work"] },
    ],
  },
  {
    id: "underwear",
    name: "Underwear",
    filter: "everyday",
    items: [
      { id: "u1", name: "Cotton Stretch Trunk — Work x9", brand: "Hugo Boss", qty: 9, price: 38, desc: "Boss cotton-stretch trunks. Exceptional fit, structured waistband that holds all day.", link: "https://www.hugoboss.com", tags: [] },
      { id: "u2", name: "Modal Boxer Brief — Premium x9", brand: "Hugo Boss", qty: 9, price: 42, desc: "Modal-blend boxer briefs. Softer than cotton, temperature-regulating.", link: "https://www.hugoboss.com", tags: [] },
      { id: "u3", name: "Kinetic Boxer Brief — Sport x9", brand: "SAXX", qty: 9, price: 38, desc: "BallPark Pouch anatomical architecture. Best functional fit for active days.", link: "https://www.saxxunderwear.com", tags: [] },
    ],
  },
  {
    id: "tshirts",
    name: "T-Shirts",
    filter: "everyday",
    items: [
      { id: "ts1", name: "Loopwheeled Heavyweight Tee — Black x6", brand: "Merz b. Schwanen", qty: 6, price: 120, desc: "German loopwheeled 5.4oz tee. The best everyday tee made — soft, built for decades.", link: "https://www.merz-b-schwanen.com", tags: [] },
      { id: "ts2", name: "Loopwheeled Heavyweight Tee — White x6", brand: "Merz b. Schwanen", qty: 6, price: 120, desc: "Same loopwheeled construction in optical white.", link: "https://www.merz-b-schwanen.com", tags: [] },
    ],
  },
  {
    id: "socks",
    name: "Socks",
    filter: "everyday",
    note: "A complete wardrobe needs a complete sock system.",
    items: [
      { id: "sk1", name: "Merino Wool Dress Sock — Over Calf x12", brand: "Boardroom Socks", qty: 12, price: 22, desc: "67%+ merino, over-the-calf. Stay up all day, no leg showing when seated. The only dress sock worth owning.", link: "https://boardroomsocks.com", tags: ["formal"] },
      { id: "sk2", name: "Everyday Crew Sock — Merino x12", brand: "Darn Tough", qty: 12, price: 28, desc: "Vermont-made, lifetime guarantee. Toughest merino crew sock made. They replace any pair that wears out, forever.", link: "https://darntough.com", tags: [] },
      { id: "sk3", name: "Cushioned Boot Sock — Work x12", brand: "Darn Tough", qty: 12, price: 32, desc: "Full cushion merino boot sock. Moisture-wicking, rated for all-day work boot use.", link: "https://darntough.com", tags: ["work"] },
      { id: "sk4", name: "Thermal Winter Sock — Extreme Cold x6", brand: "Smartwool", qty: 6, price: 35, desc: "Heavyweight merino for extreme cold boots. Rated for -30C inside Baffin or Sorel.", link: "https://www.smartwool.com", tags: ["cold"] },
    ],
  },
  {
    id: "footwear",
    name: "Everyday Footwear",
    filter: "footwear",
    note: "Size US 11.5-12 · Order true to size on On Running and Clarks · Standard D width for a clean silhouette without duck feet",
    items: [
      { id: "f1", name: "Cloudmonster 2 — Black", brand: "On Running", qty: 1, price: 220, desc: "Maximum cushion CloudTec sole. Most comfortable everyday sneaker On makes. Order US 12 true to size. Low-profile toe — no excess width.", link: "https://www.on.com", tags: ["size"] },
      { id: "f2", name: "Cloudmonster 2 — White", brand: "On Running", qty: 1, price: 220, desc: "Same platform in all-white. Order US 12 true to size.", link: "https://www.on.com", tags: ["size"] },
      { id: "f3", name: "Desert Boot Original — Suede", brand: "Clarks Originals", qty: 1, price: 230, desc: "The original 1949 design. Crepe sole, unlined suede. Order UK 11 (US 12). Slim last — no excess volume.", link: "https://www.clarks.com", tags: ["size"] },
      { id: "f4", name: "Wallabee — Tan Suede", brand: "Clarks Originals", qty: 1, price: 245, desc: "Moccasin construction. Infinitely comfortable. Order UK 11 (US 12). Wallabee runs slightly wide — size down half a size if between.", link: "https://www.clarks.com", tags: ["size"] },
      { id: "f5", name: "Leather Flip-Flop Sandal", brand: "Rainbow Sandals", qty: 1, price: 75, desc: "Triple-layer leather sole, nubuck strap. Summer essential — breaks in to fit your foot exactly. Order L (US 11-12).", link: "https://www.rainbowsandals.com", tags: ["size"] },
    ],
  },
  {
    id: "heated",
    name: "Heated Jacket",
    filter: "cold",
    items: [
      { id: "hj1", name: "M12 ToughShell Heated Jacket", brand: "Milwaukee Tool", qty: 1, price: 380, desc: "Carbon fibre heating elements, 12hr runtime on low, 5 heat zones, DWR coating. Best-in-class heated workwear jacket.", link: "https://www.milwaukeetool.com", tags: ["work", "cold"] },
    ],
  },
  {
    id: "longjohns",
    name: "Long Johns & Cold Suits",
    filter: "cold",
    items: [
      { id: "lj1", name: "Classic Thermal Merino 1/4 Zip — Mid Cold x6", brand: "Smartwool", qty: 6, price: 130, desc: "100% Merino. Top-rated in exhaustive expert testing. -5C to -20C range.", link: "https://www.smartwool.com", tags: ["cold"] },
      { id: "lj2", name: "260 Series Heavyweight Set — Extreme Cold x6", brand: "Icebreaker", qty: 6, price: 160, desc: "Rated for -40C. Full merino heavyweight sets. Layer under Milwaukee jacket.", link: "https://na.icebreaker.com", tags: ["cold"] },
      { id: "lj3", name: "Mach 5 One-Piece Extreme Suit x2", brand: "Baffin", qty: 2, price: 480, desc: "Full-body Tundra-rated insulated suit. Multi-layer construction tested to -60C.", link: "https://www.baffin.com", tags: ["cold"] },
    ],
  },
  {
    id: "hoodies",
    name: "Hoodies & Zip-Ups",
    filter: "everyday",
    items: [
      { id: "h1", name: "100-Year Hoodie x6", brand: "Vollebak", qty: 6, price: 450, desc: "Indestructible nylon-ceramic shell. Designed to outlast the wearer.", link: "https://vollebak.com/en-ca", tags: [] },
      { id: "h2", name: "Midweight Terry Zip Hoodie x6", brand: "Reigning Champ", qty: 6, price: 295, desc: "Heavyweight Canadian-made terry cloth zip-up. Best domestic hoodie.", link: "https://reigningchamp.com", tags: [] },
      { id: "h3", name: "Signature Zip Hoodie x6", brand: "Hugo Boss", qty: 6, price: 220, desc: "Modal-cotton blend. Polished casual layer for office transitions.", link: "https://www.hugoboss.com", tags: [] },
    ],
  },
  {
    id: "outerwear",
    name: "Outerwear",
    filter: "cold",
    items: [
      { id: "ow1", name: "Beta SL Gore-Tex Rain Jacket", brand: "Arc'teryx", qty: 1, price: 875, desc: "3L Gore-Tex ePE, RECCO, pit zips. Used by SAR teams and alpine guides. The best rain jacket made.", link: "https://arcteryx.com", tags: [] },
      { id: "ow2", name: "Perfecto 613 Sherpa-Lined Leather Jacket", brand: "Schott NYC", qty: 1, price: 850, desc: "Handcrafted in USA since 1928. The original leather jacket with shearling lining.", link: "https://www.schottnyc.com", tags: [] },
      { id: "ow3", name: "Heavy Fisherman Sweater x3", brand: "S.N.S. Herning", qty: 3, price: 580, desc: "Danish-made heavy-gauge fisherman sweaters. Woven for the North Atlantic.", link: "https://snsherning.com", tags: [] },
      { id: "ow4", name: "Expedition Down Parka — Extreme Cold", brand: "Canada Goose", qty: 1, price: 1495, desc: "Rated -30C. 625-fill down, Arctic Tech fabric. The Canadian benchmark.", link: "https://www.canadagoose.com", tags: ["cold"] },
    ],
  },
  {
    id: "bottoms",
    name: "Sweatpants & Lounge",
    filter: "everyday",
    items: [
      { id: "sp1", name: "Midweight Terry Sweatpant x10", brand: "Reigning Champ", qty: 10, price: 195, desc: "Best sweatpant made in Canada. Heavyweight fleece-back terry, tapered cut.", link: "https://reigningchamp.com", tags: [] },
      { id: "lp1", name: "Lounge Bottom x9", brand: "Hugo Boss", qty: 9, price: 95, desc: "Stretch-cotton lounge trousers. Clean minimal look for home office.", link: "https://www.hugoboss.com", tags: [] },
      { id: "lp2", name: "Lounge Top x9", brand: "Hugo Boss", qty: 9, price: 85, desc: "Matching long-sleeve lounge tops in Boss cotton-modal blend.", link: "https://www.hugoboss.com", tags: [] },
    ],
  },
  {
    id: "sleep",
    name: "Sleepwear",
    filter: "everyday",
    items: [
      { id: "sw1", name: "Pajama Top x6", brand: "Derek Rose", qty: 6, price: 195, desc: "London finest sleepwear house since 1926. Brushed cotton or silk.", link: "https://www.derek-rose.com", tags: [] },
      { id: "sw2", name: "Pajama Bottom x6", brand: "Derek Rose", qty: 6, price: 195, desc: "Matching bottoms. Woven cotton, elasticated waist.", link: "https://www.derek-rose.com", tags: [] },
    ],
  },
  {
    id: "athletic",
    name: "Athletic & Gym Wear",
    filter: "everyday",
    note: "Dedicated training kit that matches the rest of this wardrobe.",
    items: [
      { id: "at1", name: "Pace Breaker Short 7in x5", brand: "Lululemon", qty: 5, price: 88, desc: "The best athletic short made. Liner, phone pocket, anti-stink fabric. Pairs with On Running shoes.", link: "https://www.lululemon.com", tags: [] },
      { id: "at2", name: "Metal Vent Tech Tee x5", brand: "Lululemon", qty: 5, price: 78, desc: "Best gym tee. Anti-stink, four-way stretch, slim cut that looks sharp.", link: "https://www.lululemon.com", tags: [] },
      { id: "at3", name: "ABC Slim-Fit Pant x3", brand: "Lululemon", qty: 3, price: 148, desc: "Anti-Ball Crushing pant. Looks like chinos, performs like activewear. Best travel and casual office trouser.", link: "https://www.lululemon.com", tags: [] },
    ],
  },
  {
    id: "boots",
    name: "Boots",
    filter: "footwear",
    note: "Size US 12 — Standard D width recommended for a sharp silhouette. Avoid wide toe boxes at this size.",
    items: [
      { id: "b1", name: "Impact Insulated — Extreme Cold", brand: "Baffin", qty: 1, price: 395, desc: "Rated -60C. Multi-layer inner boot with vaporized aluminum membrane. Order US 12. Apex of Canadian extreme cold footwear.", link: "https://www.baffin.com", tags: ["cold", "size"] },
      { id: "b2", name: "Caribou Waterproof — Winter Walker", brand: "Sorel", qty: 1, price: 280, desc: "Canadian institution since 1960s. Rated -40F. 9mm ThermoPlus liner. Order US 12. Runs slightly large — go half down if between sizes.", link: "https://www.sorel.com", tags: ["cold", "size"] },
      { id: "b3", name: "Country Chukka — Fall Boot", brand: "Tricker's", qty: 1, price: 650, desc: "Northampton handwelt since 1829. Order UK 11 (US 12). Narrow E fitting for clean toe. Dainite sole.", link: "https://www.trickers.com", tags: ["size"] },
      { id: "b4", name: "All-Terrain Thermal Chelsea — Rain", brand: "Blundstone", qty: 1, price: 295, desc: "Waterproof, Thermolite lined, oil-resistant sole. Order US 11.5 — Blundstone runs wide.", link: "https://www.blundstone.com", tags: ["size"] },
      { id: "b5", name: "Iron Ranger 8111 — Heritage", brand: "Red Wing", qty: 1, price: 400, desc: "Amber Harness leather, Vibram mini-lug sole, triple-stitch. The iconic American work boot. Order US 11.5 — runs half size large.", link: "https://www.redwingshoes.com", tags: ["work", "size"] },
    ],
  },
  {
    id: "suits",
    name: "Bespoke Suits & Shirts",
    filter: "formal",
    items: [
      { id: "bs1", name: "Full Bespoke 3-Piece Suit x4", brand: "Garrison Bespoke / Harry Rosen MTM", qty: 4, price: 4500, desc: "Two fittings minimum. Super 120s-150s wool from Loro Piana or Dormeuil. $4,000-$7,000 CAD each. Garrison Bespoke is Toronto best.", link: "https://www.garrisonbespoke.com", tags: ["formal", "bespoke"] },
      { id: "bs2", name: "Bespoke Oxford Dress Shirt x6", brand: "Bespoke Shirtmaker", qty: 6, price: 650, desc: "Cut to your exact measurements. Sea Island cotton or Thomas Mason fabric. Recommended: Ascot Chang via Toronto.", link: "https://ascotchang.com", tags: ["formal", "bespoke"] },
    ],
  },
  {
    id: "bespoke-shoes",
    name: "Bespoke Shoes",
    filter: "footwear",
    note: "US 12 / UK 11 — Request E (not EEE) width for comfort without excess toe box. Keeps silhouette sharp.",
    items: [
      { id: "bsh1", name: "Bespoke Oxford / Derby x4", brand: "Gaziano & Girling / Crockett & Jones", qty: 4, price: 2800, desc: "Goodyear welt or bench-made. US 12 UK 11, E fitting. G&G bespoke ~$5,000 USD. Crockett MTO ~$800-$1,200 CAD.", link: "https://www.gazianogirling.com", tags: ["formal", "bespoke", "size"] },
    ],
  },
  {
    id: "formal-accs",
    name: "Formal Accessories",
    filter: "accessories",
    items: [
      { id: "fa1", name: "Woven Silk Tie x6", brand: "Drake's London", qty: 6, price: 185, desc: "Hand-rolled edges, 7-fold construction. Pinnacle of British tie-making.", link: "https://drakes.com", tags: ["formal"] },
      { id: "fa2", name: "Silk / Linen Pocket Square x6", brand: "Drake's London", qty: 6, price: 125, desc: "Hand-rolled pocket squares. Silk twill, linen and cotton mix.", link: "https://drakes.com", tags: ["formal"] },
      { id: "fa3", name: "Dress Belt x2", brand: "Saddler's Union", qty: 2, price: 320, desc: "Vegetable-tanned full-grain leather, solid brass roller buckle.", link: "https://www.saddlersunion.com", tags: ["formal"] },
      { id: "fa4", name: "Western Buckle Belt x2", brand: "Kirkpatrick Leather", qty: 2, price: 280, desc: "Hand-tooled leather with sterling silver or brass cowboy buckle.", link: "https://www.kirkpatrickleather.com", tags: [] },
      { id: "fa5", name: "Silk Braces / Suspenders x6", brand: "Albert Thurston", qty: 6, price: 195, desc: "Most respected braces maker since 1820. Box-cloth or silk.", link: "https://www.albertthurston.com", tags: ["formal"] },
      { id: "fa6", name: "Cufflinks — Silver x3 Pairs", brand: "Deakin & Francis", qty: 3, price: 295, desc: "Birmingham-made since 1786. Sterling silver mechanical cufflinks. The best in the business.", link: "https://deakinandfrancis.co.uk", tags: ["formal", "bespoke"] },
    ],
  },
  {
    id: "watch",
    name: "Dress Watch",
    filter: "accessories",
    items: [
      { id: "w1", name: "Seamaster Aqua Terra", brand: "Omega", qty: 1, price: 8500, desc: "Master Chronometer certified. Best all-round dress-sport watch under $10K.", link: "https://www.omegawatches.com", tags: ["formal"] },
    ],
  },
  {
    id: "gloves",
    name: "Winter Gloves",
    filter: "cold",
    items: [
      { id: "g1", name: "Army Leather Heli Ski Glove", brand: "Hestra", qty: 1, price: 320, desc: "Swedish-made gold standard. CZone waterproof membrane, removable liner.", link: "https://www.hestragloves.com", tags: ["cold"] },
      { id: "g2", name: "John Dress Glove", brand: "Hestra", qty: 1, price: 185, desc: "Vegetable-tanned peccary leather dress glove. For suit days in the cold.", link: "https://www.hestragloves.com", tags: ["formal"] },
    ],
  },
  {
    id: "hats",
    name: "Hats & Headwear",
    filter: "accessories",
    note: "Head protection for all seasons — sun, cold, and formal occasions.",
    items: [
      { id: "ht1", name: "Merino Watch Cap x3", brand: "Darn Tough", qty: 3, price: 35, desc: "Merino wool beanie. Same lifetime guarantee as their socks. Tight knit, no itch, stays put.", link: "https://darntough.com", tags: ["cold"] },
      { id: "ht2", name: "Flat Cap — Tweed", brand: "Lock & Co. Hatters", qty: 1, price: 195, desc: "London's oldest hat shop (since 1676). Harris Tweed flat cap. Pairs with bespoke outerwear.", link: "https://lockhatters.com", tags: ["formal"] },
      { id: "ht3", name: "Ball Cap — Waxed Cotton", brand: "Filson", qty: 1, price: 55, desc: "Tin Cloth waxed cotton cap. Water-resistant, breaks in beautifully. Casual everyday headwear.", link: "https://www.filson.com", tags: [] },
    ],
  },
  {
    id: "scarves",
    name: "Scarves & Neckwear",
    filter: "accessories",
    items: [
      { id: "sc1", name: "Cashmere Scarf x2", brand: "Johnstons of Elgin", qty: 2, price: 285, desc: "Scottish cashmere since 1797. The benchmark for luxury scarves. Neutral tones that layer with everything.", link: "https://www.johnstonsofelgin.com", tags: ["cold", "formal"] },
      { id: "sc2", name: "Merino Neck Gaiter x2", brand: "Buff", qty: 2, price: 45, desc: "Lightweight merino wool gaiter. Covers from extreme cold to wind protection. Multi-use: balaclava, headband, neck wrap.", link: "https://www.buff.com", tags: ["cold", "work"] },
    ],
  },
  {
    id: "bags",
    name: "Bags & Travel",
    filter: "accessories",
    note: "Every wardrobe this calibre needs matching carry.",
    items: [
      { id: "bg1", name: "Original Carry-On Aluminum Suitcase", brand: "Rimowa", qty: 1, price: 1175, desc: "German-made grooved aluminum, TSA lock, multi-wheel. The benchmark carry-on. Lasts forever.", link: "https://www.rimowa.com", tags: [] },
      { id: "bg2", name: "Full-Grain Leather Briefcase", brand: "Saddleback Leather", qty: 1, price: 850, desc: "100-year warranty. Gets better with every year of use.", link: "https://saddlebackleather.com", tags: ["work"] },
      { id: "bg3", name: "Premium Daypack", brand: "Bellroy", qty: 1, price: 320, desc: "Melbourne-made, clean lines, laptop sleeve, sustainable materials.", link: "https://bellroy.com", tags: [] },
      { id: "bg4", name: "Garment Bag — Suit Carrier", brand: "Briggs & Riley", qty: 1, price: 450, desc: "Simple as That lifetime warranty. Keeps suits wrinkle-free in transit. Essential for bespoke suits.", link: "https://www.briggs-riley.com", tags: ["formal"] },
    ],
  },
  {
    id: "grooming",
    name: "Grooming & Fragrance",
    filter: "accessories",
    note: "The wardrobe is complete; the presentation layer matters.",
    items: [
      { id: "gr1", name: "Aventus Eau de Parfum", brand: "Creed", qty: 1, price: 580, desc: "The most respected men's fragrance in the world. Smoky birch, blackcurrant, ambergris. One bottle lasts 1-2 years.", link: "https://www.creedfragrances.com", tags: ["formal"] },
      { id: "gr2", name: "Full Skincare System", brand: "Aesop", qty: 1, price: 280, desc: "Face wash, moisturizer, shave serum. Gold standard men's skincare. Fragrance-neutral — does not conflict with Creed.", link: "https://www.aesop.com", tags: [] },
      { id: "gr3", name: "Shoe Care Kit", brand: "Saphir Medaille d'Or", qty: 1, price: 120, desc: "French shoe polish trusted by every bespoke shoemaker. Renovateur cream, mirror gloss, brushes. Your bespoke shoes need this.", link: "https://saphir.fr", tags: ["formal"] },
      { id: "gr4", name: "Premium Sunglasses — Polarized", brand: "Persol", qty: 1, price: 420, desc: "Italian handmade since 1917. Meflecto flex hinge, crystal polarized lenses. Steve McQueen's choice. Timeless design.", link: "https://www.persol.com", tags: [] },
    ],
  },
  {
    id: "workwear",
    name: "Work Pants & Workwear",
    filter: "work",
    note: "Dedicated worksite bottoms — separate from your raw denim. These get abused.",
    items: [
      { id: "wk1", name: "Rugged Flex Rigby Double-Front Pant x4", brand: "Carhartt", qty: 4, price: 75, desc: "Double-front reinforcement, stretch canvas, triple-stitched seams. The work pant benchmark.", link: "https://www.carhartt.com", tags: ["work"] },
      { id: "wk2", name: "FR Force Relaxed Fit Pant x4", brand: "Carhartt", qty: 4, price: 95, desc: "Flame-resistant work pant. Matches K2 FR thermal tops. Full compliance.", link: "https://www.carhartt.com", tags: ["work"] },
      { id: "wk3", name: "Hi-Vis Safety Vest x2", brand: "Milwaukee Tool", qty: 2, price: 45, desc: "ANSI/CSA Class 2 hi-vis vest. Required on most Canadian jobsites.", link: "https://www.milwaukeetool.com", tags: ["work"] },
    ],
  },
  {
    id: "work-boots",
    name: "Work Boots",
    filter: "footwear",
    note: "CSA-approved for Canadian jobsites. US 12, standard width.",
    items: [
      { id: "wb1", name: "CSA Wedge 6-Inch — Waterproof", brand: "Red Wing", qty: 1, price: 350, desc: "CSA Grade 1 toe, electrical hazard rated. Wedge sole for concrete comfort. The tradesman standard. Order US 11.5.", link: "https://www.redwingshoes.com", tags: ["work", "size"] },
      { id: "wb2", name: "Composite Toe Wellington — Pull-On", brand: "Carhartt", qty: 1, price: 265, desc: "Waterproof, composite safety toe, EH rated. Quick on-and-off for site visits. Order US 12.", link: "https://www.carhartt.com", tags: ["work", "size"] },
    ],
  },
];
