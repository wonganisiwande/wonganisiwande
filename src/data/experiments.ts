// Content for the Experiments page. Pure data, no JSX and no
// browser APIs, so the prerender script can import it at build time as well as
// the page itself.

export type Archive = {
  id: number;
  slug: string;
  published: string;
  title: string;
  category: string;
  description: string;
  // One line, his opinion. See thoughts.ts.
  verdict: string;
  body: string[];
  // Three lines a client can read in ten seconds, always at the end of a case.
  three?: { call: string; detail: string; result: string };
  link?: { to: string; label: string };
};

export const archiveItems: Archive[] = [
  {
    id: 1,
    slug: 'the-bachelor-at-amaryllis',
    published: '2026-07-04',
    title: "The Bachelor, at Amaryllis Residences",
    verdict: "A home gets finished by meaning, not by furniture.",
    category: "Case Studies",
    description: "An eight episode lifestyle series inside a serviced residence in Mount Pleasant. One loft, one resident and a glove that keeps turning up. A house is just a house... until it’s yours.",
    body: [
      "This one started small and a little cinematic. Eight episodes inside a serviced residence in Mount Pleasant: one man, one loft, and the slow work of turning a space into a life.",
      "It opens by handing the audience a question, which of two apartments he should take, and from there it keeps coming back to one object. A glove. The glove is the whole point. A home gets finished by meaning, not by furniture.",
      "The look stays warm and filmic, one grade the whole way through, with something in the foreground sweeping past the lens to hide every cut. The sign off never changes. A house is just a house... until it’s yours."
    ],
    three: {
      call: "An eight episode series for a serviced residence, not a property ad.",
      detail: "One glove keeps coming back, so the home gets finished by meaning.",
      result: "The Resident, the opening film, is out."
    },
    link: { to: '/presence', label: 'Watch The Resident' }
  },
  {
    id: 2,
    slug: 'the-amaryllis-editorial',
    published: '2026-07-04',
    title: "The Amaryllis Editorial",
    verdict: "Make an apartment feel like a person.",
    category: "Collaborations",
    description: "Five looks in one morning with photographer Keong Kadango. One warm grade, no wasted frames, and an address that ended up feeling like a person.",
    body: [
      "Five looks in a single morning, shot with Keong Kadango. The brief fit in one line: make an apartment feel like a person.",
      "So we kept it to one warm grade and didn’t waste a frame. If you want the thinking behind it, the full write up is in Thoughts. If you just want to look, the whole set is in Presence."
    ],
    link: { to: '/thoughts/the-amaryllis-editorial', label: 'Read the piece' }
  },
  {
    id: 3,
    slug: 'denim-in-bloom',
    published: '2026-07-04',
    title: "Denim in Bloom",
    verdict: "Denim wants to be casual. The flowers refuse to let it.",
    category: "Case Studies",
    description: "When you bring on the right people, you do not need more people. The campaign for the Denim Chill show, kept small on purpose.",
    body: [
      "Denim Chill was a fashion show I walked in, built around Tikonze Apapa’s upcycled denim. Before the runway it needed a campaign, and the brief was to make people feel the show before a single ticket was sold.",
      "So we let the outfit argue with itself. Shorts cut at the knee, a white shirt worn easy, flowers where a tie would normally go. Denim wants to be casual and the flowers refuse to let it, and that argument became the whole campaign. It ran across an editorial set and three films with Tikonze Apapa and Ruva Flowerhouse.",
      "It did what it was meant to do. The look set the tone for the runway, and the films took the show onto feeds it would never have reached on its own."
    ],
    three: {
      call: "Sell the show before a single ticket, with jeans and flowers.",
      detail: "Flowers where a tie would normally go.",
      result: "An editorial set, three films and a great turnout at the show."
    },
    link: { to: '/thoughts/directing-denim-in-bloom', label: 'Read the piece' }
  },
  {
    id: 4,
    slug: 'sambas-three-ways',
    published: '2026-07-04',
    title: "Sambas, Three Ways",
    verdict: "A signature does more work than a whole wardrobe.",
    category: "Prototypes",
    description: "One shoe, three moods, and the question of how far a single silhouette can stretch before it breaks. It doesn’t.",
    body: [
      "Same shoe, three different moods, one clean edit. I wanted to see how far a single silhouette could stretch before it broke (it didn’t).",
      "It’s built to be quick and repeatable, which is the point. A signature does more work than a whole wardrobe, and this was a small way of proving it."
    ],
    link: { to: '/presence', label: 'Watch the film' }
  },
  {
    id: 5,
    slug: 'the-glove-edit',
    published: '2026-07-04',
    title: "The Glove Edit",
    verdict: "The last thing you add is the thing people remember.",
    category: "Prototypes",
    description: "A series about finishing details, because the gap between fine and unforgettable is usually one small thing.",
    body: [
      "This series runs on one idea: the last thing you add is the thing people remember. It’s about finishing details, the gap between fine and unforgettable.",
      "It started with the glove, which went on to become the recurring symbol of the Amaryllis series. Small object, big claim."
    ]
  },
  {
    id: 6,
    slug: 'tikonze-apapa-ambassador',
    published: '2026-07-04',
    title: "Tikonze Apapa, Brand Ambassador",
    verdict: "A brand with a real point of view, and a story worth wearing.",
    category: "Collaborations",
    description: "I’m the official face of Tikonze Apapa, the Malawian label turning upcycled denim into fashion with a conscience. Campaigns, content and the runway.",
    body: [
      "I’m an official brand ambassador for Tikonze Apapa, a Malawian label built on upcycled denim, ethical fashion and giving back to the community it comes from.",
      "The work is ongoing. Every month there’s content across Instagram and TikTok, plus campaign shoots and their events, including the Denim Chill fashion show and the Jean Drive. Denim in Bloom, the campaign for the show, came straight out of this partnership.",
      "This is the kind of collaboration I say yes to on purpose. A brand with a real point of view, and a story worth wearing."
    ],
    link: { to: '/presence', label: 'Watch Jean Drive' }
  },
  {
    id: 7,
    slug: 'memona-pharmacy',
    published: '2026-11-11',
    title: "Memona Pharmacy: The Lean, The Drop, The Rack",
    verdict: "Remember who told you the fact.",
    category: "Case Studies",
    description: "A neighbourhood pharmacy with a young, mostly male audience. Twelve videos shot on a phone, and a three part signature so people remember who told them the fact.",
    body: [
      "Memona is a pharmacy in Blantyre with a loyal walk in crowd, young and mostly male. They didn’t need a campaign, they needed a system: twelve videos, shot on a phone, that people would actually watch and send to a friend.",
      "So the strategy started with who walks through the door. A young audience means TikTok grammar, trending audio, quick cuts and bold captions. The older third means Facebook first, a clear voiceover and bigger text. Twelve ideas came out of that split, from quick fact drops and myth busting reactions to a men’s health series made to take the shame out of asking.",
      "The part I care about most is the signature. I don’t need people to remember the fact. I need them to remember who told them the fact. So every video carries three things. The Lean: the pharmacist leans in at the moment of truth, so it works even on mute. The Drop: a random aside before the fact, sport, food, politics, different every time. The Rack: every video ends on the same slow focus pull from the pharmacist to the Memona sign. The camera points at Memona as the answer, every single time.",
      "Four films are out so far, including a short documentary portrait of the pharmacist. The rest of the system is written and ready to shoot."
    ],
    three: {
      call: "Twelve videos, not a campaign, built for who actually walks through the door.",
      detail: "Every film ends on the same slow focus pull to the Memona sign.",
      result: "Four films delivered, including the documentary. The rest written and ready to shoot."
    },
    link: { to: '/presence/memona-pharmacist-documentary', label: 'Watch the documentary' }
  },
  {
    id: 8,
    slug: 'mlky-bar-three-rounds',
    published: '2026-11-11',
    title: "MLKY Bar: Three Rounds",
    verdict: "The audience learns one thing at a time.",
    category: "Collaborations",
    description: "A mimosa, an Aperol spritz and a coffee martini, co-hosted with Tyra Sabadia. Released in three drops: hands first, then the drinks, then the reveal.",
    body: [
      "Episode one of a series with MLKY Bar, co-hosted with Tyra Sabadia. Three rounds and three drinks, a mimosa, an Aperol spritz and a coffee martini, made over one afternoon behind the bar, with recipe cards to match.",
      "How it came out mattered as much as the shoot. We sorted one hundred and ninety seven frames into three drops. First, nine frames of hands and glasses where you can’t tell who anyone is. Then the drinks take over, with the two of us out of focus behind them. Then the full reveal: both faces, the build, the tasting, the toast, and the golden hour table at the end. Then the film.",
      "Holding back means the audience learns one thing at a time. Two people, a bar, three glasses. Then what’s being made. Then who’s making it.",
      "Episode two, MLKY Holidays, followed in December: a Christmas punch bowl, a Don Pedro, and the watermelon martini we promised in episode one. It’s in Presence."
    ],
    three: {
      call: "Release the set in three drops instead of all at once.",
      detail: "Nine faceless frames of hands and glasses to open it.",
      result: "A gallery, recipe cards and a film, released one step at a time."
    },
    link: { to: '/presence/mlky-bar-three-rounds', label: 'See the set' }
  },
  {
    id: 9,
    slug: 'road-to-relief',
    published: '2026-11-11',
    title: "Road to Relief: Twenty Beds",
    verdict: "Let the room speak first.",
    category: "Case Studies",
    description: "A short documentary for the dialysis ward at Queen Elizabeth Central Hospital, made as a volunteer. Five beds today, twenty if the room gets built.",
    body: [
      "Road to Relief is a Blantyre charity raising money to expand the dialysis ward at Queen Elizabeth Central Hospital. The ward has five beds and sees fewer than twenty patients a month. The plan is a twenty bed unit that could treat around a hundred. I directed the documentary for the campaign, and the promo for Padel for a Purpose, the fundraiser that brought in more than twenty corporate sponsors. Both as a volunteer.",
      "The brief I set myself was quiet and observational. No dramatics, no narration until the very end. Let the room speak first: the machines, the worn chair, a nurse adjusting a drip, sunlight on the wall. Then the doctor, in his own words, with the captions kept raw. The numbers come in only after you have seen the place they describe.",
      "It is the kind of film I want to make more of. Point the camera at the people doing the work, keep the camera still, and get out of the way."
    ],
    three: {
      call: "No narration until the end. Let the ward speak first.",
      detail: "The worn dialysis chair, before any of the numbers.",
      result: "A documentary and a fundraiser promo for a twenty bed unit, both made as a volunteer."
    }
  },
  {
    id: 10,
    slug: 'kaleki-this-december',
    published: '2026-12-22',
    title: "Parfum by Kaleki: This December",
    verdict: "So they know you’ve arrived.",
    category: "Collaborations",
    description: "A festive fragrance campaign for Parfum by Kaleki, the Malawian house that makes its own blends and will refill any bottle, designer ones included.",
    body: [
      "Parfum by Kaleki makes its own fragrance blends, and will refill any bottle, designer ones included. For December the line was simple: so they know you’ve arrived. Fragrance for the festive season.",
      "I did the creative direction. The campaign ran in two halves: a shoot with Keong Kadango covering the whole range, the perfumes, the body mists and the oils, in hands, on skin, in a bag on the way out and hanging from a rear-view mirror, and Girl to Girl, a run of short videos about the questions December brings with it: matching pyjamas, regifting, gatekeeping, December money and whether perfume makes a good gift."
    ],
    link: { to: '/presence/kaleki-this-december', label: 'See the campaign' }
  }
];
