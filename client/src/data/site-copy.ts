import type { LlmPage } from '../lib/llms/types';
import { siteUrl } from '../lib/site';

export const CONTACT_EMAIL = 'gday@buildaustralia.com';

export const SHARED_CONTACT_COPY = {
  heading: ['Join the', 'Movement'],
  paragraphs: [
    'Our community is open and ambitious. We are entrepreneurs, creators, builders. People who believe, who try.',
    'High agency, with high expectations that we can build a better Australia.',
  ],
};

export const HOME_COPY = {
  title: 'Build Australia',
  description: 'Build Australia is a movement and mindset shift to shake this country out of stagnation. Join us.',
  sections: [
    {
      heading: 'The Old Australian Dream is dead.',
      body: ['For too long, Australia has relied on digging up rocks, selling houses, and banking on being lucky.'],
    },
    {
      heading: "But being lucky isn't a strategy.",
      body: [
        'We have traded the hard yakka of building for the easy comfort of rent-seeking. It has left us with an economy that is fragile, a culture that feels stuck, and a living standard starting to dip.',
      ],
    },
    {
      heading: 'Building is how ordinary people get ahead.',
      body: [
        'We believe the best way to raise living standards is to build. A shift from rent-seeking to risk-taking.',
        'We need capital flowing into productive and creative industries - companies, factories, infrastructure, culture, and abundant energy - not just investment properties.',
      ],
    },
    {
      heading: "This is how we restore the Fair Go.",
      body: [
        "Industry at scale creates the high-wage jobs and lower costs that allow Australian families to thrive, rather than just survive. It ensures our children inherit a nation of opportunity, not just a housing market they can't afford.",
        'We have the land, the potential energy, the creativity, and the talent. Now we need the courage.',
        "Let's make Australia a nation that makes stuff again.",
      ],
    },
  ],
};

export const ABOUT_BELIEFS = [
  {
    title: 'Bias to Building',
    description: 'Pessimism is easy and plentiful. Building is hard. We choose hard.',
  },
  {
    title: 'Less rent-seeking, more risk taking',
    description:
      'We back the people creating value, not extracting it. We reject tall-poppy syndrome and champion those who back themselves and their fellow Australians.',
  },
  {
    title: 'Restore the Fair Go',
    description:
      'Egalitarianism and hard yakka are fading to nostalgia. We must revive them as principles of a culture that shares its prosperity.',
  },
  {
    title: 'Dream bigger',
    description:
      "We don't let the unimaginative control the narrative. We inspire Australians to dream bigger, and support each other through risky endeavours.",
  },
  {
    title: 'Not Left or Right, but forward',
    description:
      'We are tired of short-term thinking, division, and spin from both sides. We stand for truth-telling, even when uncomfortable.',
  },
  {
    title: 'Australian and proud',
    description:
      'Many Australians are no longer proud of our country. We must restore national cohesion through transparency, optimism, and ambition.',
  },
];

export const ABOUT_FAQS = [
  {
    question: 'Is Build Australia politically-affiliated?',
    answer:
      'No. Build Australia is explicitly non-partisan. We are not aligned with any political party, faction or candidate. We are not a thinktank nor formal lobbying organisation. We are a movement for all who believe Australia can be better, and that a stronger future will come from building more of what matters: companies, industries, infrastructure, culture and capability.\n\nWe care about outcomes. If a good idea helps Australia become more productive, ambitious and prosperous, we are interested in it.',
  },
  {
    question: 'How are donations used?',
    answer:
      'Build Australia (Society for the Enhancement of Australian Prosperity Inc.) is a registered not-for-profit and charitable organisation. 100% of donations help us build and run the movement from digital infrastructure, to community activities, operations and more.\n\nAs Build Australia grows, we will be clear about how support is used and to direct resources toward work that expands our impact and helps more Australians get involved.',
  },
  {
    question: 'What does Build Australia do?',
    answer:
      "Build Australia is at the beginning of its journey. We will be hosting events, publishing essays and content, empowering builders, and launching our own projects and initiatives. Sign up to our newsletter for updates or let us know if you're keen to [get involved](/get-involved).",
  },
  {
    question: 'Who is behind the project?',
    answer:
      'Build Australia is a collective of passionate volunteers and supporters, with a [small team](http://linkedin.com/company/buildaustralia/) guiding its direction.',
  },
  {
    question: 'How are you funded?',
    answer:
      'Build Australia is funded by donations, merchandise, and supporters who proudly display the Build Australia flag. If you would like to support us, please donate here or head to [our store](https://store.buildaustralia.com/).',
  },
  {
    question: 'What is your goal?',
    answer:
      'Our initial goals are to plant a flag around this much-needed change in mindset, and to get Australians discussing openly and earnestly the need to build. This building must take many forms - we need more people starting companies, restoring national pride, and advocating for actions that lead to structural change.',
  },
  {
    question: 'How do I join the movement?',
    answer:
      "Anyone who wants to be a part of Build Australia is welcome. We acknowledge that patriotism has different meanings for each Australian, but are optimistic we can build a more unified and capable country, together.\n\nWe'll be hosting a wide range of activities, many of which will present opportunities for people of all skills and backgrounds to get directly involved.\n\nPlease complete our form to stay up to date on all relevant opportunities to get involved. Follow us on [LinkedIn](http://linkedin.com/company/buildaustralia/), [X](https://x.com/build_aus), [Instagram](https://instagram.com/build_aus).",
  },
];

export const ABOUT_COPY = {
  title: 'About Build Australia',
  description:
    "Build Australia is a movement and mindset shift to shake this country out of stagnation. Our mission is to reignite Australian industry, creativity, and ambition. We aim to empower our nation's builders with belief, while pushing for an Australia where innovation and entrepreneurship can flourish.",
  vision:
    'The new Australian dream must be bigger: a nation that makes things, that exports ideas, not just resources, that builds companies and culture the world admires, and that leaves future generations with greater prosperity.',
  goal:
    'We acknowledge our growth engine has stalled, and our culture is divided. Our goal is for Australia to achieve 5% real GPD per capita growth by 2035 and increase number of businesses created.',
  beliefs: ABOUT_BELIEFS,
  faqs: ABOUT_FAQS,
};

export const MANIFESTO_COPY = {
  title: 'A call to Build Australia',
  description:
    'Build Australia is a movement to shake us out of stagnation and reignite Australian industry, excellence, and ambition.',
  introduction: [
    'Build Australia is a movement to shake us out of stagnation and reignite Australian industry, excellence, and ambition. We exist to ensure our luck persists for generations to come.',
    'We believe Australia is the best country in the world, and with enough courage, we can be better still.',
    'We will tell a story of forward-looking optimism. A future that inspires Australians to build, dream bigger and unlock our full potential.',
    'The best way to raise living standards for all Australians is to create value at scale, unlocking builders today so future generations can thrive.',
  ],
  sections: [
    {
      heading: 'Principles for a new national ambition',
      items: [
        ['Bias to build.', 'We wish to re-industrialise Australia and make things again. This means that capital must flow into productive enterprises, not passive assets.'],
        ['Strategy over symbolism.', 'Not everything must be built onshore, but where national capacity matters, we build.'],
        ['Structural change.', 'Australia needs audacious leaps, not timid tweaks.'],
        ['Think in decades.', 'Politicians think in terms; builders think in generations.'],
        ['Love of risk.', 'We must valourise risk-takers and normalise failure as a precondition of creativity, innovation, and invention.'],
        ['Restoring the fair go.', 'Egalitarianism and hard yakka are fading to nostalgia. We must revive them as living principles of a culture that builds together and shares its prosperity.'],
      ],
    },
    {
      heading: 'A cultural reset',
      body: [
        'Australia is firmly in the grips of a cultural malaise. We have lost the optimism and reformist zeal of eras past, when building great things was a duty rather than an ideal. Build Australia champions a cultural reset:',
      ],
      items: [
        ['Celebrate builders.', 'Job creation and company building are acts of national service, not slogans. We are pro-excellence, and champion those having a crack.'],
        ['Anti-doomer optimism.', 'Pessimism is easy; building requires courage. We will champion the great in our society, and stand against tall poppy syndrome.'],
        ['Community and connection.', 'Building does not mean sterile industry alone; it means culture, arts, sport - cities, regions, and expanses alive with possibility, rich local communities, and mateship between all Australians.'],
        ['Beauty matters.', 'Aesthetics, design and taste are intrinsic to things that are worth building. Acts of creation should inspire.'],
        ['Building an Australia to be proud of.', 'Many young Australians are no longer proud of Australia nor proud to be Australian. We need to change that.'],
      ],
    },
    {
      heading: 'An economic imperative',
      body: [
        'We are pro-growth, pro-innovation, pro-dynamism. We put productivity and prosperity first. We believe this is achieved through a mix of state capacity, markets and individuals alike.',
        'We reject the archaic mercantilism of eras past and are eager to usher in a new era of economic prosperity defined by risk-taking, dynamism, and Australian excellence.',
        "We disrespect rent-seeking of all forms - we don't need handbrakes holding our builders back, but abundant energy, an empowered people, and accessible opportunity.",
        'We champion innovation, research, creativity, and ownership; undertakings that expand the frontier of possibility, creating and sustaining value. We are a movement made of entrepreneurs, scientists, artists, and tradespeople: builders of all kinds.',
        "We stand against pessimism, zero-sum politics or those that say it can't be done because it's too hard.",
      ],
    },
    {
      heading: 'Building the new Australian Dream',
      body: [
        'The old Australian dream was a quarter-acre block in quiet coastal suburbia. The new dream must be bigger: a nation that makes things, that exports ideas, not just resources, that builds companies and culture the world admires, that inspires its young with projects grander than themselves.',
        'From expansive lands, abundant energy and material resources, to a highly educated workforce, innovative culture, and access to mountains of capital - we have everything we need today to build this dream.',
        'With the right balance of values and ambition, we believe we can build products, industries, and cultural institutions that endure for decades. That we can once again make Australia a country defined not by what it digs up, but by what it builds.',
        'Now is the time to reset the narrative, reject inertia, and restore national pride and prosperity for ourselves, and every Australian to come.',
        'The new Australian Dream must promise something larger: shared prosperity built on what we create, so young people and their families can look forward to a future of genuine prosperity once again.',
        "This is a call to all who seek a brighter future. It's time to Build Australia.",
      ],
    },
  ],
};

export const PROJECTS_COPY = {
  title: 'What Can Australia Build?',
  description:
    'Explore data and software projects that represent a truthful picture of Australia \u2013 what has gone wrong, and the opportunities that remain.',
  comingSoon:
    "We're working on additional data analysis tools and interactive visualizations.",
  idea:
    "We're always looking for new ways to visualize and analyze data that matters to Australia.",
};

export const WCAB_ABOUT_COPY = {
  title: 'What Can Australia Build?',
  description:
    'A tool to help Australians discover what goods are manufactured locally, supporting Australian-made products and industries.',
  mission: [
    'For users, "What Can Australia Build?" is a tool that lets people learn and realize what goods are built in Australia.',
    'Over the long run, we hope this can educate and inspire more Australians to build, buy, and support manufacturing in Australia.',
  ],
  provides: [
    'Searchable database to show whether products are built in Australia',
    'Context and manufacturer links for Australian-made goods',
    'Search logging for products not yet in our database',
    'Browsable database with filtering by category and build status',
  ],
  steps: [
    ['Search for a Product', "Enter any product you're curious about - chairs, cars, solar panels, or anything else."],
    ['Discover Australian Makers', "If we have it in our database, you'll see whether it's made in Australia, plus links to manufacturers."],
    ['Help Us Grow', "Don't see your product? We log your search and work to add it to our database."],
  ],
  statusGuide: [
    ['YES', 'Product is primarily manufactured in Australia with local materials and labor'],
    ['MIXED', 'Product involves Australian manufacturing but may use imported components or materials'],
    ['NO', 'Product is not currently manufactured in Australia in any significant way'],
  ],
  futureFeatures: [
    'Raw materials and supply chain information',
    'Energy usage and environmental impact data',
    'Historical manufacturing trends',
    'Interactive graphs and analytics',
    'Mobile app for "Build Australia" product discovery',
  ],
};

export const NEWSLETTER_COPY = {
  title: 'Newsletter',
  description:
    "Stay updated on Australia's progress with monthly insights, data updates, and analysis on the metrics that matter.",
};

export const CONTACT_COPY = {
  title: 'Contact',
  description: `Got something to share or just want to chat? Email us at ${CONTACT_EMAIL}.`,
};

export const GET_INVOLVED_COPY = {
  title: 'Get Involved',
  description:
    'Our community is open and ambitious. We are entrepreneurs, creators, builders, creatives, technologists, and tradespeople. People who believe, and who try.',
};

export const STORE_COPY = {
  title: 'Store',
  description:
    "Support the movement. 100% of every purchase goes directly toward Build Australia's mission.",
};

export const STATIC_LLM_PAGES: LlmPage[] = [
  {
    title: HOME_COPY.title,
    url: siteUrl('/'),
    description: HOME_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: HOME_COPY.sections,
  },
  {
    title: ABOUT_COPY.title,
    url: siteUrl('/about'),
    description: ABOUT_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [
      { heading: 'Vision', body: [ABOUT_COPY.vision] },
      { heading: 'Goal', body: [ABOUT_COPY.goal] },
      {
        heading: 'Beliefs',
        bullets: ABOUT_COPY.beliefs.map((belief) => `${belief.title}: ${belief.description}`),
      },
      {
        heading: 'FAQs',
        bullets: ABOUT_COPY.faqs.map((faq) => `${faq.question} ${faq.answer}`),
      },
    ],
  },
  {
    title: MANIFESTO_COPY.title,
    url: siteUrl('/manifesto'),
    description: MANIFESTO_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [
      { heading: 'Introduction', body: MANIFESTO_COPY.introduction },
      ...MANIFESTO_COPY.sections.map((section) => ({
        heading: section.heading,
        body: section.body,
        bullets: section.items?.map(([title, body]) => `${title} ${body}`),
      })),
    ],
  },
  {
    title: 'Projects',
    url: siteUrl('/projects'),
    description: PROJECTS_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [{ heading: PROJECTS_COPY.title, body: [PROJECTS_COPY.description] }],
  },
  {
    title: WCAB_ABOUT_COPY.title,
    url: siteUrl('/projects/what-can-australia-build/about'),
    description: WCAB_ABOUT_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [
      { heading: 'Mission', body: WCAB_ABOUT_COPY.mission },
      { heading: 'What We Provide', bullets: WCAB_ABOUT_COPY.provides },
      { heading: 'How It Works', bullets: WCAB_ABOUT_COPY.steps.map(([title, body]) => `${title}: ${body}`) },
      { heading: 'Build Status Guide', bullets: WCAB_ABOUT_COPY.statusGuide.map(([title, body]) => `${title}: ${body}`) },
      { heading: 'Future Features', bullets: WCAB_ABOUT_COPY.futureFeatures },
    ],
  },
  {
    title: 'Essays',
    url: siteUrl('/essays'),
    description: 'Long-form writing on Australian manufacturing, industry, and the case for building.',
    includeInIndex: true,
    includeInFull: false,
    sections: [],
  },
  {
    title: NEWSLETTER_COPY.title,
    url: siteUrl('/newsletter'),
    description: NEWSLETTER_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [{ heading: 'Newsletter', body: [NEWSLETTER_COPY.description] }],
  },
  {
    title: CONTACT_COPY.title,
    url: siteUrl('/contact'),
    description: CONTACT_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [{ heading: 'Contact', body: [CONTACT_COPY.description] }],
  },
  {
    title: GET_INVOLVED_COPY.title,
    url: siteUrl('/get-involved'),
    description: GET_INVOLVED_COPY.description,
    includeInIndex: true,
    includeInFull: true,
    sections: [{ heading: 'Get Involved', body: [GET_INVOLVED_COPY.description, SHARED_CONTACT_COPY.paragraphs.join(' ')] }],
  },
];
