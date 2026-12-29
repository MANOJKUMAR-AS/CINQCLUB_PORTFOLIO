export const SERVICES = [
  {
    id: 'web-development',
    number: '01',
    condition: 'if (idea.needs === "a website") {',
    lines: ['WEB', 'DEVELOPMENT'],
    fullTitle: 'WEB DEVELOPMENT',
    theme: 'burgundy',
    visual: 'windows',
    summary: 'Creating responsive, modern and interactive websites and web applications.',
    description:
      'End-to-end websites and web apps engineered for speed, clarity, and smooth interactions across every screen size.',
    deliverables: [
      'Frontend development',
      'Backend development',
      'Responsive websites',
      'UI/UX implementation',
      'Interactive web experiences',
    ],
    deliverableDetails: [
      {
        title: 'Frontend development',
        detail: 'Clean, component-based interfaces built for fast load times, smooth transitions, and maintainable code.',
      },
      {
        title: 'Backend development',
        detail: 'Reliable server logic, APIs, and data handling structured to keep your site secure and scalable.',
      },
      {
        title: 'Responsive websites',
        detail: 'Fluid layouts tested across phones, tablets, laptops, and wide displays with zero horizontal clipping.',
      },
      {
        title: 'UI/UX implementation',
        detail: 'Pixel-accurate typography, spacing, and visual hierarchy translated faithfully from concept to browser.',
      },
      {
        title: 'Interactive web experiences',
        detail: 'Purposeful motion, micro-interactions, and scroll choreography that elevate usability without clutter.',
      },
    ],
  },
  {
    id: 'seo-analysis',
    number: '02',
    condition: 'else if (business.needs === "visibility") {',
    lines: ['SEO ANALYSIS', '& MARKETING'],
    fullTitle: 'SEO ANALYSIS & MARKETING',
    theme: 'cream',
    visual: 'grid3x3',
    summary: 'Improving online visibility and audience reach through SEO, content planning and focused digital marketing strategies.',
    description:
      'Data-informed search optimization and digital campaigns focused on getting your brand discovered by the right audience.',
    deliverables: [
      'SEO audit',
      'Keyword research',
      'On-page optimization',
      'Digital marketing',
      'Social media marketing',
    ],
    deliverableDetails: [
      {
        title: 'SEO audit',
        detail: 'Technical and content health checks covering crawlability, page speed, metadata, and ranking gaps.',
      },
      {
        title: 'Keyword research',
        detail: 'Intent-driven search term mapping to prioritize the topics your target audience actively looks for.',
      },
      {
        title: 'On-page optimization',
        detail: 'Structured headings, meta tags, internal linking, and copy refinement to improve organic visibility.',
      },
      {
        title: 'Digital marketing',
        detail: 'Focused campaign planning and messaging aligned with your launch goals and conversion paths.',
      },
      {
        title: 'Social media marketing',
        detail: 'Consistent content direction and platform-ready strategy designed to grow reach and engagement.',
      },
    ],
  },
  {
    id: 'editing',
    number: '03',
    condition: 'else if (story.needs === "a film") {',
    lines: ['EDITING'],
    fullTitle: 'EDITING',
    theme: 'charcoal',
    visual: 'matrix',
    summary: 'Creating polished and engaging video content through professional editing, effects and visual storytelling.',
    description:
      'Sharp pacing, color-balanced cuts, and dynamic motion crafted to hold attention from the first frame to the last.',
    deliverables: [
      'Video editing',
      'Motion graphics',
      'Transitions and effects',
      'Promotional videos',
      'Creative storytelling',
    ],
    deliverableDetails: [
      {
        title: 'Video editing',
        detail: 'Tight timeline cutting, audio syncing, and color polish for reels, shorts, and long-form videos.',
      },
      {
        title: 'Motion graphics',
        detail: 'Animated titles, callouts, and branded visual overlays that clarify key moments on screen.',
      },
      {
        title: 'Transitions and effects',
        detail: 'Seamless scene transitions and tasteful visual effects tailored to the tone and rhythm of the edit.',
      },
      {
        title: 'Promotional videos',
        detail: 'High-impact launch teasers, product showcases, and event recaps formatted for web and social.',
      },
      {
        title: 'Creative storytelling',
        detail: 'Narrative flow, beat-matched pacing, and visual structure that turns raw clips into a cohesive story.',
      },
    ],
  },
  {
    id: 'designing',
    number: '04',
    condition: 'else {',
    lines: ['DESIGNING'],
    fullTitle: 'DESIGNING',
    theme: 'burgundy',
    visual: 'starburst',
    summary: 'Creating memorable visual identities and promotional materials that communicate your brand clearly.',
    description:
      'Bold, cohesive brand visuals and graphic collateral crafted to stand out across print and digital touchpoints.',
    deliverables: [
      'Poster designing',
      'Logo designing',
      'Brand identity',
      'Social media creatives',
      'Graphic design',
    ],
    deliverableDetails: [
      {
        title: 'Poster designing',
        detail: 'Print- and screen-ready posters combining striking typography, composition, and clear event messaging.',
      },
      {
        title: 'Logo designing',
        detail: 'Distinctive, scalable marks engineered to stay sharp from favicons to large-format banners.',
      },
      {
        title: 'Brand identity',
        detail: 'Unified color palettes, type pairings, and visual rules so every touchpoint feels unmistakably yours.',
      },
      {
        title: 'Social media creatives',
        detail: 'Consistent carousels, covers, and campaign graphics sized cleanly for each platform feed.',
      },
      {
        title: 'Graphic design',
        detail: 'Custom promotional materials, decks, and digital visuals tailored to communicate clearly at a glance.',
      },
    ],
  },
];
