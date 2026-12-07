export interface DesignVariation {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  layoutFocus: string;
  heroPattern: string;
  bestFor: string;
  summary: string;
  highlights: string[];
  sectionsShown: string[];
}

export const DESIGN_VARIATIONS: DesignVariation[] = [
  {
    id: 'marketplace-classic',
    indexLabel: '01.',
    title: 'Envato Classic Showcase',
    subtitle: 'Centered Hero & Staggered Asset Strip',
    imageSrc: '/src/assets/images/affinityhub_var1_marketplace_1796603585074.jpg',
    layoutFocus: 'Marketplace Discovery',
    heroPattern: 'Centered Display + Dual CTAs',
    bestFor: 'Immediate visual breadth and high-energy marketplace feel',
    summary:
      'Centers the value proposition above a two-row staggered preview stream of UI kits, brush textures, packaging mockups, and scripts, anchored by a full-width category search bar.',
    highlights: [
      'Full-width rounded search bar directly beneath sticky header',
      'Dual-row staggered asset marquee immediately visible above the fold',
      'Clear electric lime primary CTA paired with outlined community submission button',
    ],
    sectionsShown: ['Sticky Header', 'Integrated Search', 'Centered Hero', 'Asset Stream', 'Category Explorer'],
  },
  {
    id: 'bento-studio',
    indexLabel: '02.',
    title: 'Split Editorial Bento',
    subtitle: 'Asymmetric Hero & 2×2 Feature Grid',
    imageSrc: '/src/assets/images/affinityhub_var2_bento_studio_1796603585497.jpg',
    layoutFocus: 'App Suite Clarity',
    heroPattern: 'Split 50/50 + Architectural Bento',
    bestFor: 'Highlighting Affinity Designer, Photo, and Publisher side by side',
    summary:
      'Pairs bold left-aligned display typography with a 2×2 bento showcase on the right that maps directly to Designer vector kits, Photo macros, ink brushes, and Publisher mockups.',
    highlights: [
      'Left-aligned display headline keeps copy compact and punchy',
      'Right-hand bento cleanly showcases all three Affinity apps plus texture packs',
      'Smooth transition into the 3-column workflow highlight band below the fold',
    ],
    sectionsShown: ['Top Nav & Search', 'Split Hero', '2×2 App Bento', 'Workflow Triad'],
  },
  {
    id: 'discovery-grid',
    indexLabel: '03.',
    title: 'Catalog-First Mosaic',
    subtitle: 'Filter Tabs & 4-Column Category Grid',
    imageSrc: '/src/assets/images/affinityhub_var3_discovery_grid_1796603587817.jpg',
    layoutFocus: 'Utility & Speed',
    heroPattern: 'Compact Header + Immediate 4-Col Grid',
    bestFor: 'Returning creatives who want to search, filter, and download fast',
    summary:
      'Brings the search bar, interactive category filter tabs, and the full 8-card category explorer into the initial viewport with tabular asset counts and app compatibility indicators.',
    highlights: [
      'Interactive filter tabs sit right under the search bar for zero-scroll filtering',
      '8 category tiles (Scripts, Mockups, Templates, Brushes, Macros, UI Kits, Palettes, Print)',
      'Inline app compatibility markers across every category card',
    ],
    sectionsShown: ['Minimal Header', 'Search & Filter Tabs', 'Compact Statement', '8-Tile Category Grid'],
  },
  {
    id: 'editorial-dark',
    indexLabel: '04.',
    title: 'Community Editorial Gallery',
    subtitle: 'Statement Typography & Manifesto Bento',
    imageSrc: '/src/assets/images/affinityhub_var4_editorial_dark_1796603587828.jpg',
    layoutFocus: 'Open Community Identity',
    heroPattern: 'Statement Hero + Manifesto Grid',
    bestFor: 'Emphasizing independent creators, zero paywalls, and curated craft',
    summary:
      'Leads with bold gallery-scale display type and a 4-up horizontal asset showcase, flowing directly into the community manifesto card, creator quotes, and top downloads.',
    highlights: [
      'High-contrast gallery presentation for tactile mockups, zines, and ink packs',
      'Dedicated manifesto anchor reinforces the 100% free community ethos',
      'Asymmetric creator proof cards blended with featured asset tiles',
    ],
    sectionsShown: ['Gallery Header', 'Statement Hero', '4-Up Asset Strip', 'Community Manifesto Bento'],
  },
];

export const COLOR_TOKENS = [
  { name: 'Canvas Obsidian', hex: '#0E0E0E', role: 'Primary page background (60%)', swatchClass: 'bg-[#0E0E0E]' },
  { name: 'Surface Elevated', hex: '#18181B', role: 'Asset & category cards (30%)', swatchClass: 'bg-[#18181B]' },
  { name: 'Surface Hover', hex: '#26262B', role: 'Interactive card hover state', swatchClass: 'bg-[#26262B]' },
  { name: 'Electric Lime', hex: '#87E64B', role: 'Primary CTAs & active tabs (10%)', swatchClass: 'bg-[#87E64B]' },
  { name: 'Designer Blue', hex: '#1B72E8', role: 'Affinity Designer compatibility', swatchClass: 'bg-[#1B72E8]' },
  { name: 'Photo Purple', hex: '#A855F7', role: 'Affinity Photo compatibility', swatchClass: 'bg-[#A855F7]' },
  { name: 'Publisher Orange', hex: '#F97316', role: 'Affinity Publisher compatibility', swatchClass: 'bg-[#F97316]' },
];

export const BRIEF_SECTIONS = [
  '01. Sticky Header & Integrated Search Bar',
  '02. Hero Section & Visual Showcase Strip',
  '03. Interactive Category Explorer & Value Strip',
  '04. Workflow Highlights (3-Column Feature Cards)',
  '05. Community Manifesto & Social Proof Wall',
  '06. Curated Collections Horizontal Carousel',
  '07. Single-Column FAQ Accordion',
  '08. Multi-Column Footer & Disclaimer',
];
