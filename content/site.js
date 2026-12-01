const site = {
  name: 'Nocturne',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.5 14.2A8.6 8.6 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z"/></svg>',
  meta: {
    title: 'Nocturne — Extrait de Parfum',
    description: 'Nocturne makes extrait de parfum in small batches: four scents, high concentration, no filler. Made in Cairo, sold in a handful of rooms.',
    home: 'Extrait de parfum',
    about: 'The house',
    services: 'Fragrances',
    work: 'The making',
    pricing: 'The collection',
    journal: 'Journal',
    faq: 'Questions',
    contact: 'Contact',
    careers: 'Atelier',
  },
  nav: [
    { label: 'Fragrances', href: '/services' },
    { label: 'The making', href: '/work' },
    { label: 'House', href: '/about' },
    { label: 'Collection', href: '/pricing' },
    { label: 'Journal', href: '/journal' },
  ],
  headerCta: { label: 'Find your scent', href: '/contact' },
  contact: { email: 'atelier@nocturne.example', phone: '+20 100 000 0000', address: '9 Sharia El Nil, Zamalek, Cairo', hours: 'Tuesday to Saturday, 12:00 – 20:00' },
  footer: {
    blurb: 'Extrait de parfum, 30% concentration, made in batches of four hundred bottles in Cairo.',
    columns: [
      { title: 'House', links: [ { label: 'The house', href: '/about' }, { label: 'Atelier', href: '/careers' }, { label: 'Journal', href: '/journal' }, { label: 'Contact', href: '/contact' } ] },
      { title: 'Fragrances', links: [ { label: 'Vesper', href: '/services/vesper' }, { label: 'Ember', href: '/services/ember' }, { label: 'Lilith', href: '/services/lilith' }, { label: 'Ash', href: '/services/ash' } ] },
      { title: 'Practical', links: [ { label: 'The collection', href: '/pricing' }, { label: 'Questions', href: '/faq' }, { label: 'The making', href: '/work' } ] },
    ],
    legal: '© 2026 Nocturne Parfums. Demonstration website.',
    note: 'A fictional house built as a frontend showcase.',
  },
  pages: {
    home: [
      { type: 'hero', scene: 'bottle', variant: 'full', eyebrow: 'Extrait de parfum · Cairo', title: 'Scent that stays after the room empties.', sub: 'Four fragrances at 30% concentration. Made in batches of four hundred bottles, by hand, in a workshop in Zamalek.', image: '/images/nocturne-hero.jpg', imageAlt: 'Perfume bottle with smoke', actions: [ { label: 'Discover the four', href: '/services' }, { label: 'Visit the atelier', href: '/contact', style: 'ghost' } ], meta: ['30% extrait', 'Four scents', 'Cairo'] },
      { type: 'stats', items: [ { value: '30%', label: 'Concentration' }, { value: '4', label: 'Fragrances' }, { value: '400', label: 'Bottles a batch' }, { value: '12h', label: 'On skin' } ] },
      { type: 'cards', eyebrow: 'The four', title: 'Four scents, one house style.', text: 'Each is built around a single material, overdosed, with nothing added to round off its edges.', action: { label: 'All fragrances', href: '/services' }, cols: 4, items: [
        { num: '01', title: 'Vesper', text: 'Oud, saffron and a cold iris. The darkest of the four.', href: '/services/vesper' },
        { num: '02', title: 'Ember', text: 'Amber, tobacco absolute and dried fig. Warm, not sweet.', href: '/services/ember' },
        { num: '03', title: 'Lilith', text: 'Rose de mai over leather and incense. Worn by more women than men, sold to more men.', href: '/services/lilith' },
        { num: '04', title: 'Ash', text: 'Vetiver, smoke and wet stone. The quietest, and the one that lasts longest.', href: '/services/ash' },
      ] },
      { type: 'split', eyebrow: 'The method', title: 'Extrait, not eau de parfum.', body: ['Concentration changes everything. At 30% the materials sit on skin rather than evaporating off it, which means the scent develops over hours instead of minutes.', 'It also means we cannot hide a cheap material behind alcohol. Every batch is macerated for six weeks and filtered twice before it is bottled.'], bullets: ['30% concentration', 'Six-week maceration', 'Filtered twice, by hand', 'No colourants, no fixatives'], image: '/images/nocturne-notes.jpg', imageAlt: 'Perfumery ingredients' },
      { type: 'gallery', eyebrow: 'The house', title: 'Made in a room with two windows.', items: [ { src: '/images/nocturne-atelier.jpg', alt: 'Perfumer atelier', span: 8 }, { src: '/images/nocturne-flacon.jpg', alt: 'Flacon detail', span: 4 }, { src: '/images/nocturne-boutique.jpg', alt: 'Boutique interior', span: 12 } ] },
      { type: 'steps', eyebrow: 'Buying', title: 'How to choose a scent you cannot smell online.', items: [
        { title: 'Order the discovery set', text: 'Four 2 ml vials, enough for two wearings each. The price is credited against a full bottle.' },
        { title: 'Wear them, not just smell them', text: 'A fragrance is not the top note. Give each one a full day on skin before deciding.' },
        { title: 'Choose the bottle', text: '50 ml or 100 ml, with a refill available at a lower price once you know.' },
        { title: 'Refills and returns', text: 'Refills cost 30% less. Unopened bottles can be returned within thirty days.' },
      ] },
      { type: 'statement', quote: 'A perfume should be a decision, not a mood.', cite: 'Nocturne house note' },
      { type: 'cta', title: 'Start with the discovery set.', text: 'Four vials, posted anywhere in Egypt, credited against your first bottle.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ],
    about: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'House' } ], title: 'A perfumer, a bench, and four hundred bottles.', text: 'Nocturne started in 2019 as a side project and became a house when the first batch sold out in nine days.' },
      { type: 'split', eyebrow: 'The house', title: 'We only make what we can smell every day.', body: ['There are four fragrances because four is the number we can keep in our heads. Each new one has to replace one or wait.', 'The workshop is on the second floor of a building in Zamalek, with two windows and a fume hood. Every bottle is filled, capped and boxed by hand.'], bullets: ['Founded 2019 in Cairo', 'Four fragrances, no seasonal releases', 'Batches of 400 bottles', 'Every bottle filled by hand'], image: '/images/nocturne-atelier.jpg', imageAlt: 'The atelier' },
      { type: 'cards', eyebrow: 'Principles', title: 'What we will not do.', cols: 2, items: [
        { num: '01', title: 'No flankers.', text: 'We do not release Vesper Intense, Vesper Summer, Vesper Noir. A scent is finished when it is finished.' },
        { num: '02', title: 'No undisclosed synthetics.', text: 'Every material is listed on the box, including the aromachemicals that hold a composition together.' },
        { num: '03', title: 'No animal testing.', text: 'Never, on any material, at any stage, by us or by a supplier.' },
        { num: '04', title: 'No discounts.', text: 'The price is the same in every room that sells it. We would rather lose a sale than a standard.' },
      ] },
      { type: 'index', eyebrow: 'Timeline', title: 'Seven years.', items: [
        { title: '2019 — First batch', meta: '120 bottles of Vesper', href: '/about' },
        { title: '2021 — Ember', meta: 'Second fragrance', href: '/services/ember' },
        { title: '2023 — Zamalek atelier', meta: 'First permanent workshop', href: '/about' },
        { title: '2025 — Lilith and Ash', meta: 'The house reaches four', href: '/services/lilith' },
        { title: '2026 — Refills', meta: 'Bottle return programme', href: '/pricing' },
      ] },
      { type: 'cta', title: 'Come and smell them.', text: 'The atelier is open Tuesday to Saturday, no appointment needed.', actions: [ { label: 'Visit us', href: '/contact' } ] },
    ],
    services: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Fragrances' } ], title: 'Fragrances', text: 'Four extraits. Each page lists the full composition, the materials and how it behaves over twelve hours.' },
      { type: 'faq', eyebrow: 'Choosing', title: 'Which one is for you.', items: [
        { q: 'I like oud but find it heavy.', a: 'Vesper is oud over cold iris, which keeps it from becoming syrup. Spray once, not three times.' },
        { q: 'Something for the office?', a: 'Ash. It sits close to skin and does not announce itself across a desk.' },
        { q: 'Something for evening?', a: 'Ember or Lilith. Both are warm and both last through a long dinner.' },
      ] },
      { type: 'cta', title: 'Order the discovery set.', text: 'Four vials, credited against your first bottle.', actions: [ { label: 'See the collection', href: '/pricing' } ] },
    ],
    work: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'The making' } ], title: 'The making', text: 'How a Nocturne is composed, macerated, filtered and bottled. Three notes from the bench.' },
      { type: 'cta', title: 'Read the notes, then smell the result.', text: 'The discovery set is the cheapest way to judge whether we are right.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ],
    pricing: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collection' } ], title: 'The collection', text: 'Bottles, sets and refills, with prices that are the same everywhere we are sold.' },
      { type: 'pricing', eyebrow: 'Formats', title: 'Three ways to buy.', text: 'All prices in Egyptian pounds, including VAT.', items: [
        { name: 'Discovery set', price: 'EGP 1,450', unit: '4 × 2 ml', text: 'Try all four before committing.', features: ['Four 2 ml vials', 'Enough for two wearings each', 'Credited against a first bottle', 'Posted anywhere in Egypt'], cta: 'Order' },
        { name: '50 ml extrait', price: 'EGP 4,200', unit: '', text: 'The standard bottle.', features: ['30% concentration', 'Glass flacon, brass cap', 'Six-week maceration', 'Refillable'], featured: true, cta: 'Order' },
        { name: '100 ml extrait', price: 'EGP 6,400', unit: '', text: 'For the one you already know.', features: ['Same composition', 'Lower price per ml', 'Refillable', 'Gift box included'], cta: 'Order' },
      ] },
      { type: 'table', eyebrow: 'Refills', title: 'Return the bottle, pay less.', head: ['Format', 'First bottle', 'Refill'], rows: [ ['50 ml', 'EGP 4,200', 'EGP 2,950'], ['100 ml', 'EGP 6,400', 'EGP 4,500'], ['Discovery set', 'EGP 1,450', '—'] ] },
      { type: 'faq', eyebrow: 'Practical', title: 'Buying questions.', items: [
        { q: 'Do you ship outside Egypt?', a: 'Yes, to the Gulf and Europe, by courier with tracking. Alcohol-based fragrances travel by road within the region.' },
        { q: 'Can I return an opened bottle?', a: 'No. Unopened bottles can be returned within thirty days; that is why the discovery set exists.' },
        { q: 'Are the bottles refillable?', a: 'Yes. Bring or post the empty bottle and we refill it at the price in the table above.' },
      ] },
      { type: 'cta', title: 'Not sure which?', text: 'Tell us what you wear now and we will point you at one of the four.', actions: [ { label: 'Ask us', href: '/contact' } ] },
    ],
    journal: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal' } ], title: 'Journal', text: 'Notes on materials, concentration, and the arguments that happen at the bench.' },
      { type: 'cta', title: 'One letter a season.', text: 'We write when a batch is ready, which is four times a year.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    faq: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Questions' } ], title: 'Questions', text: 'Wearing, keeping and buying. Answered without the usual perfume language.' },
      { type: 'faq', eyebrow: 'Wearing', title: 'On skin.', items: [
        { q: 'How much should I spray?', a: 'One or two sprays. At 30% concentration, more is not stronger, it is just louder in the first hour and gone by the fourth.' },
        { q: 'Why does it smell different on me?', a: 'Skin temperature, acidity and the materials you already use all change a composition. That is why the discovery set exists.' },
        { q: 'How should I store it?', a: 'In the box, away from light and heat. A bathroom shelf will shorten its life by years.' },
        { q: 'How long does a bottle last?', a: 'Unopened, at least five years. Opened, two to three years before the top notes soften.' },
      ] },
      { type: 'faq', eyebrow: 'The house', title: 'How we work.', items: [
        { q: 'Are your materials natural?', a: 'Mostly, with disclosed synthetics where they do a job naturals cannot, such as making a citrus last past the first hour.' },
        { q: 'Do you make custom scents?', a: 'Not any more. We did for two years and found we were selling the client\'s taste rather than ours.' },
        { q: 'Where can I smell them?', a: 'The Zamalek atelier, and three stockists in Cairo and Alexandria.' },
      ] },
      { type: 'cta', title: 'Ask something else.', text: 'We answer every message ourselves.', actions: [ { label: 'Contact us', href: '/contact' } ] },
    ],
    contact: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Contact' } ], title: 'Find your scent.', text: 'Tell us what you wear now and what you dislike. We will answer with one of the four, not a sales pitch.' },
      { type: 'form', eyebrow: 'Enquiries', title: 'Write to the atelier.', body: ['Every message is read by the person who makes the perfume.', 'If you are in Cairo, come to Zamalek instead — smelling is faster than reading.'], details: [
        { label: 'Atelier', value: '9 Sharia El Nil, Zamalek, Cairo' },
        { label: 'Telephone', value: '+20 100 000 0000' },
        { label: 'Email', value: 'atelier@nocturne.example' },
        { label: 'Hours', value: 'Tuesday to Saturday, 12:00 – 20:00' },
      ], fields: { label: 'What brings you here', options: ['Ordering a set', 'A specific fragrance', 'Refill', 'Stockist enquiry', 'Something else'] } },
      { type: 'info', items: [
        { label: 'Atelier', lines: ['9 Sharia El Nil, Zamalek', 'No appointment needed'] },
        { label: 'Stockists', lines: ['Cairo — two rooms', 'Alexandria — one room'] },
        { label: 'Response', lines: ['Within two days', 'Same day for orders'] },
      ] },
    ],
    careers: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Atelier' } ], title: 'Atelier', text: 'A small house with two people and a bench. We hire when a bench needs a person, not before.' },
      { type: 'split', eyebrow: 'Working here', title: 'You will smell things you dislike.', body: ['Training starts with raw materials: forty vials, a notebook, and an honest reaction to each. Then you learn the four compositions by heart, because you cannot sell what you cannot describe.', 'It is not a glamorous job. There is a lot of decanting, labelling and carrying boxes.'], bullets: ['Training in raw materials', 'Four-day week in the atelier', 'Profit share after a year', 'No commission on sales'], image: '/images/nocturne-notes.jpg', imageAlt: 'Raw materials' },
      { type: 'cards', eyebrow: 'Open roles', title: 'One position.', cols: 2, items: [
        { num: 'Part time', title: 'Atelier assistant', text: 'Decanting, packing and helping clients on Saturdays. Three days a week, training provided.', href: '/contact', cta: 'Apply' },
      ] },
      { type: 'cta', title: 'No role that fits?', text: 'Write anyway. We keep letters, not CVs.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
  },
  services: [
    { slug: 'vesper', title: 'Vesper', summary: 'Oud, saffron and cold iris. The darkest of the four.', cardImage: '/images/nocturne-hero.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Fragrances', href: '/services' }, { label: 'Vesper' } ], title: 'Vesper', text: 'Oud and saffron, held down by cold iris. Twelve hours on skin, three on a scarf.' },
      { type: 'split', eyebrow: 'The composition', title: 'A dark scent that refuses to become sweet.', body: ['Most oud fragrances soften themselves with amber and vanilla. Vesper does the opposite: the iris keeps the oud cold and slightly metallic, and the saffron gives it an edge that reads as leather on some skin.', 'The first hour is the hardest. If you can wear it through the first hour, the rest of the day is easier.'], bullets: ['Oud, saffron, iris', 'Leather and labdanum base', '30% extrait', '12 hours on skin'], image: '/images/nocturne-notes.jpg', imageAlt: 'Oud and saffron materials' },
      { type: 'table', eyebrow: 'Composition', title: 'Vesper, in full.', head: ['', 'Detail'], rows: [ ['Top', 'Saffron, pink pepper'], ['Heart', 'Oud, iris, rose'], ['Base', 'Leather, labdanum, vetiver'], ['Concentration', '30% extrait'], ['Longevity', '10 – 12 hours'], ['Price', 'EGP 4,200 / 50 ml'] ] },
      { type: 'cta', title: 'Try it before the bottle.', text: 'Vesper is in the discovery set, with two wearings per vial.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'ember', title: 'Ember', summary: 'Amber, tobacco absolute and dried fig. Warm, not sweet.', cardImage: '/images/nocturne-flacon.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Fragrances', href: '/services' }, { label: 'Ember' } ], title: 'Ember', text: 'Amber and tobacco, dried fig instead of vanilla. The warmest thing we make.' },
      { type: 'split', eyebrow: 'The composition', title: 'Warm without sugar.', body: ['The easy version of this scent is amber and vanilla. We used dried fig and a little immortelle instead, which gives sweetness without the syrup, and tobacco absolute for the smoke.', 'It is the fragrance clients describe as "winter" even when they first smell it in August.'], bullets: ['Amber, tobacco absolute, fig', 'Immortelle and tonka base', '30% extrait', '8 – 10 hours on skin'], image: '/images/nocturne-atelier.jpg', imageAlt: 'Atelier bench' },
      { type: 'table', eyebrow: 'Composition', title: 'Ember, in full.', head: ['', 'Detail'], rows: [ ['Top', 'Dried fig, bergamot'], ['Heart', 'Tobacco absolute, immortelle'], ['Base', 'Amber, tonka, cedar'], ['Concentration', '30% extrait'], ['Longevity', '8 – 10 hours'], ['Price', 'EGP 4,200 / 50 ml'] ] },
      { type: 'cta', title: 'The easiest of the four.', text: 'Ember is the one we recommend to people who have never worn an extrait.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'lilith', title: 'Lilith', summary: 'Rose de mai over leather and incense.', cardImage: '/images/nocturne-boutique.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Fragrances', href: '/services' }, { label: 'Lilith' } ], title: 'Lilith', text: 'Rose de mai, leather, incense. The one men buy after saying they do not wear rose.' },
      { type: 'split', eyebrow: 'The composition', title: 'A rose with a shadow.', body: ['Rose de mai is bright and almost fruity on its own. We put it over leather and incense so the brightness arrives first and the shadow follows.', 'It is the most worn of the four and the one we are asked to make flankers of, which we do not do.'], bullets: ['Rose de mai, leather, incense', 'Patchouli and musk base', '30% extrait', '9 – 11 hours on skin'], image: '/images/nocturne-boutique.jpg', imageAlt: 'Boutique shelves' },
      { type: 'table', eyebrow: 'Composition', title: 'Lilith, in full.', head: ['', 'Detail'], rows: [ ['Top', 'Rose de mai, blackcurrant'], ['Heart', 'Leather, incense, clove'], ['Base', 'Patchouli, musk, oakmoss'], ['Concentration', '30% extrait'], ['Longevity', '9 – 11 hours'], ['Price', 'EGP 4,200 / 50 ml'] ] },
      { type: 'cta', title: 'Wear it for a day.', text: 'Lilith changes more over twelve hours than the others.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'ash', title: 'Ash', summary: 'Vetiver, smoke and wet stone. The quietest of the four.', cardImage: '/images/nocturne-atelier.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Fragrances', href: '/services' }, { label: 'Ash' } ], title: 'Ash', text: 'Vetiver and wet stone, with a smoke note that reads as clean rather than burnt.' },
      { type: 'split', eyebrow: 'The composition', title: 'A scent for close rooms.', body: ['Ash sits close to skin. It is the one to wear to work, on a plane, or in a room where someone else is speaking.', 'The vetiver is Haitian, the smoke comes from a small amount of birch tar, and the stone note is a mineral accord that took eleven attempts.'], bullets: ['Vetiver, birch tar, mineral accord', 'Iris and ambrette base', '30% extrait', '6 – 8 hours on skin'], image: '/images/nocturne-atelier.jpg', imageAlt: 'Atelier' },
      { type: 'table', eyebrow: 'Composition', title: 'Ash, in full.', head: ['', 'Detail'], rows: [ ['Top', 'Grapefruit, mineral accord'], ['Heart', 'Vetiver, iris'], ['Base', 'Birch tar, ambrette, cedar'], ['Concentration', '30% extrait'], ['Longevity', '6 – 8 hours'], ['Price', 'EGP 4,200 / 50 ml'] ] },
      { type: 'cta', title: 'The quiet one.', text: 'Start with a vial in the discovery set.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
  ],
  work: [
    { slug: 'macerating-vesper', title: 'Six weeks in the dark', summary: 'Why Vesper is macerated for six weeks and what happens if you rush it.', cardImage: '/images/nocturne-atelier.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'The making', href: '/work' }, { label: 'Maceration' } ], title: 'Six weeks in the dark', text: 'The step nobody photographs, and the one that decides whether a batch is worth bottling.' },
      { type: 'gallery', items: [ { src: '/images/nocturne-atelier.jpg', alt: 'Atelier bench', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'What maceration is' }, { type: 'p', text: 'Once the concentrate is blended, it is left in the dark to rest. The materials continue to react with each other: harsh edges soften, the composition rounds, and the alcohol stops smelling of alcohol.' }, { type: 'h2', text: 'What rushing costs' }, { type: 'p', text: 'A batch macerated for two weeks smells fine in the bottle and thin on skin four hours later. We tried it once, in 2020, and sold it as a discounted batch to people who knew what they were buying. We have not done it since.' }, { type: 'h2', text: 'The number' }, { type: 'p', text: 'Six weeks, then two filtrations three days apart. The second filtration catches what the first one loosened.' } ] },
      { type: 'cta', title: 'Smell the difference.', text: 'The discovery set is the cheapest way to check whether the six weeks show.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'eleven-attempts', title: 'Eleven attempts at wet stone', summary: 'The mineral accord in Ash took eleven tries. Here are the nine that failed.', cardImage: '/images/nocturne-notes.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'The making', href: '/work' }, { label: 'Wet stone' } ], title: 'Eleven attempts at wet stone', text: 'A note that does not exist in nature, built from materials that do.' },
      { type: 'gallery', items: [ { src: '/images/nocturne-notes.jpg', alt: 'Raw materials', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The problem' }, { type: 'p', text: 'Rain on stone is not a smell, it is a memory of one. The materials that produce it are geosmin and a handful of dusty-woody molecules, and they are powerful enough to ruin a composition at a fraction of a percent.' }, { type: 'h2', text: 'The failures' }, { type: 'p', text: 'Attempts one to four smelled like wet cardboard. Five and six smelled like a cellar. Seven was correct for twenty minutes and then collapsed into mildew. Eight was too sharp, nine too sweet, ten was right but disappeared by the second hour.' }, { type: 'h2', text: 'The eleventh' }, { type: 'p', text: 'The answer was less geosmin and more iris, which holds the mineral note up without adding weight. It is 0.04% of the concentrate.' } ] },
      { type: 'cta', title: 'Ash is the result.', text: 'One vial in the discovery set.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'no-flankers', title: 'Why there is no Vesper Intense', summary: 'The commercial case for not releasing a second version of a bestseller.', cardImage: '/images/nocturne-boutique.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'The making', href: '/work' }, { label: 'No flankers' } ], title: 'Why there is no Vesper Intense', text: 'A rule that costs us money every year, and the reasoning behind it.' },
      { type: 'gallery', items: [ { src: '/images/nocturne-boutique.jpg', alt: 'Boutique', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The easy money' }, { type: 'p', text: 'A flanker sells to everyone who already bought the original, and it costs almost nothing to develop. Every house does it because it works.' }, { type: 'h2', text: 'Why we do not' }, { type: 'p', text: 'Four scents is a promise: the one you bought will not be superseded, discontinued or improved. It also means the person at the bench is working on something new rather than a variation.' }, { type: 'h2', text: 'The cost' }, { type: 'p', text: 'We grow more slowly than we could. In 2025 we turned down a distribution offer that was conditional on two flankers a year. The house is still four scents.' } ] },
      { type: 'cta', title: 'Four is the number.', text: 'See all four, or start with the set.', actions: [ { label: 'Fragrances', href: '/services' } ] },
    ] },
  ],
  posts: [
    { slug: 'concentration-explained', title: 'Concentration, explained without percentages', date: '18 November 2026', excerpt: 'Eau de toilette, eau de parfum, extrait: what the numbers actually change, and what they do not.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Concentration' } ], title: 'Concentration, explained without percentages', text: 'By the house perfumer · 18 November 2026 · 5 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'Concentration is the ratio of perfume oil to alcohol. It is the least interesting number on a box and the one people quote most.' }, { type: 'h2', text: 'What it changes' }, { type: 'p', text: 'More oil means the materials sit closer to skin and last longer, but it also means the top notes have less room to lift. A 30% extrait does not smell "stronger" in the first minute; it smells quieter and stays longer.' }, { type: 'h2', text: 'What it does not change' }, { type: 'p', text: 'Quality. A cheap composition at 30% is a loud cheap composition. Concentration amplifies whatever is already there, including the flaws.' }, { type: 'quote', text: 'You cannot concentrate your way out of a bad formula.' } ] },
      { type: 'cta', title: 'Try the difference on skin.', text: 'The discovery set is four extraits at 30%.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
    { slug: 'storing-perfume', title: 'Where to keep a bottle', date: '2 October 2026', excerpt: 'The bathroom shelf is the worst place in the house. Here is where a bottle should live, and why.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Storage' } ], title: 'Where to keep a bottle', text: 'By the house perfumer · 2 October 2026 · 3 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'Heat, light and oxygen are the three things that age a fragrance. A bathroom has all three, plus steam.' }, { type: 'h2', text: 'The rules' }, { type: 'ul', items: ['Keep it in the box, in a cupboard, away from a radiator.', 'Do not decant into a smaller bottle unless you are travelling.', 'Keep the cap on; the seal is not decorative.', 'A fridge is fine, but only if the bottle never goes in and out.'] }, { type: 'h2', text: 'How long' }, { type: 'p', text: 'Unopened, five years is realistic for an extrait. Opened and stored properly, two to three years before the citrus top notes flatten.' } ] },
      { type: 'cta', title: 'Refills keep the bottle.', text: 'Return an empty and we refill it at a lower price.', actions: [ { label: 'Refill prices', href: '/pricing' } ] },
    ] },
    { slug: 'sampling-problem', title: 'The sampling problem', date: '9 September 2026', excerpt: 'Nobody can judge a fragrance from a card in a shop. What we do instead, and what it costs us.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Sampling' } ], title: 'The sampling problem', text: 'By the house perfumer · 9 September 2026 · 4 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'A paper strip shows you the top notes and the first ten minutes. It tells you almost nothing about the eight hours that follow, which is what you are actually buying.' }, { type: 'h2', text: 'What we do' }, { type: 'p', text: 'The discovery set exists for this reason and is priced at cost. It is credited against a bottle, which means the sampling is effectively free if you buy.' }, { type: 'h2', text: 'What it costs us' }, { type: 'p', text: 'Sets are expensive to fill by hand and most people who buy one do not buy a bottle. We keep it because the alternative is selling bottles to people who will not wear them.' } ] },
      { type: 'cta', title: 'Start there.', text: 'Four vials, credited against your first bottle.', actions: [ { label: 'Order the set', href: '/pricing' } ] },
    ] },
  ],
};

export default site;
