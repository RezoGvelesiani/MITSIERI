// MITSIERI: single source of truth for prices, sizes and contact details.
// Every page and PDF reads from here. Change a value once, then re-render.
window.MITSIERI = {
  brand: { ka: "მიწიერი", en: "MITSIERI", region: "Imereti, Georgia" },
  // TO CONFIRM before anything goes public: domain and mailbox are not registered yet.
  contact: { email: "hello@mitsieri.ge", web: "mitsieri.ge" },
  priceYear: 2027,
  validUntil: "28 February 2027",
  currency: "EUR",
  deposit: 40, // % at order, balance before dispatch
  // Indicative prices, EUR excl. VAT, delivered (DAP) to a winery in mainland EU.
  // Prices from the business plan update (Dec 2026): reduced 15%, then twice 10%.
  // Production weeks for 2,000 L are an estimate to confirm with the master.
  sizes: [
    { l: 300,  price: 1515, weeks: 10, use: "Trials, single-parcel whites and skin-contact lots" },
    { l: 500,  price: 2203, weeks: 12, use: "Cuvées and reserve lots" },
    { l: 1000, price: 3787, weeks: 14, use: "The classic cellar qvevri" },
    { l: 2000, price: 6747, weeks: 18, use: "Larger lots and reds" }
  ],
  models: [
    { code: "MIT-CL", name: "Classic qvevri", ka: "კლასიკური ჭური", text: "Rounded body with a defined neck. The traditional Imeretian profile.", img: "classic.jpg" },
    { code: "MIT-WM", name: "Wide-mouth qvevri", ka: "ფართოყელიანი ჭური", text: "Wider opening for easier cleaning, punch-downs and skin removal. Inner diameter agreed before production.", img: "wide-mouth.jpg" },
    { code: "MIT-TL", name: "Tall qvevri", ka: "მაღალი ჭური", text: "Elongated profile for a smaller footprint. Height checked against your cellar access.", img: "tall.jpg" },
    { code: "MIT-CU", name: "Made-to-order", ka: "ინდივიდუალური ჭური", text: "Your capacity and dimensions, drawn and approved before the clay is prepared.", img: "clay-pair.jpg" }
  ],
  included: [
    "Hand-built qvevri from an Imeretian workshop, lined with beeswax",
    "Signed drawing approved by you before production",
    "Qvevri Passport: measured capacity, dimensions, weight, build photos",
    "72-hour water-tightness test before crating",
    "Lead and cadmium migration test by an accredited laboratory, report attached",
    "ISPM 15 wooden crate with shock and tilt indicators",
    "Transit insurance and delivery to your winery (DAP, mainland EU)",
    "Installation guide and a video call during burial"
  ],
  excluded: [
    "Import VAT in your country",
    "Unloading equipment at your cellar (forklift or crane)",
    "Excavation, sand and lime for burial"
  ],
  season: [
    { when: "Nov – Feb", what: "Order", text: "Drawing, passport specification, 40% deposit. Kiln time reserved." },
    { when: "Mar – Jun", what: "Build", text: "Shaped layer by layer, dried, fired, waxed and tested. Photos at each stage." },
    { when: "Jun – Jul", what: "Ship", text: "Balance paid, crated and insured. Grouped road freight via Türkiye, 2 to 4 weeks." },
    { when: "Jul – Aug", what: "Install", text: "Burial in sand and lime, guided by video call. Ready for harvest." }
  ]
};
window.MITSIERI.capRange = () => { const z = window.MITSIERI.sizes; return z[0].l.toLocaleString("en-GB") + " to " + z[z.length-1].l.toLocaleString("en-GB") + " L"; };
window.MITSIERI.capCount = () => ["zero","one","two","three","four","five","six","seven"][window.MITSIERI.sizes.length];
window.MITSIERI.eur = n => "€ " + n.toLocaleString("en-GB");
