export type AffinityApp = 'Designer' | 'Photo' | 'Publisher';
export type ExplorerTab =
  | 'all'
  | 'scripts'
  | 'templates'
  | 'brushes';

export type SearchCategory =
  | 'All Categories'
  | 'Scripts'
  | 'Templates'
  | 'Mockups'
  | 'Brushes'
  | 'Macros';

export interface HeroBentoTile {
  id: string;
  title: string;
  subtitle: string;
  app: AffinityApp | 'All Suite';
  accentHex: string;
  countLabel: string;
  imageSrc: string;
  targetTab: ExplorerTab;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  count: string;
  tab: Exclude<ExplorerTab, 'all'>;
  searchCategory: Exclude<SearchCategory, 'All Categories'>;
  apps: AffinityApp[];
  formats: string;
  dpiOrSpec: string;
  fileSize: string;
  author: string;
  downloads: string;
  description: string;
  imageSrc?: string;
  visualVariant?: 'palette' | 'uikit' | 'macros' | 'scripts-code';
}

export interface CollectionItem {
  id: string;
  title: string;
  itemCount: string;
  apps: AffinityApp[];
  curator: string;
  imageSrc?: string;
  visualVariant?: 'palette' | 'uikit';
  targetTab: ExplorerTab;
}

export interface CreatorQuote {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: string;
  quote: string;
  accentHex: string;
}

export interface FeaturedDownload {
  id: string;
  title: string;
  category: string;
  apps: AffinityApp[];
  downloads: string;
  format: string;
  author: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const APP_COLORS: Record<AffinityApp, string> = {
  Designer: '#1B72E8',
  Photo: '#A855F7',
  Publisher: '#F97316',
};

export const HERO_BENTO_TILES: HeroBentoTile[] = [
  {
    id: 'bento-designer',
    title: 'Affinity Designer',
    subtitle: 'Vector Systems & UI Kits',
    app: 'Designer',
    accentHex: '#1B72E8',
    countLabel: '420+ kits',
    imageSrc: '/src/assets/images/bento_designer_vectors_1796604211028.jpg',
    targetTab: 'templates',
  },
  {
    id: 'bento-photo',
    title: 'Affinity Photo',
    subtitle: 'Macros, LUTs & Retouching',
    app: 'Photo',
    accentHex: '#A855F7',
    countLabel: '310+ presets',
    imageSrc: '/src/assets/images/bento_photo_macros_1796604211305.jpg',
    targetTab: 'scripts',
  },
  {
    id: 'bento-brushes',
    title: 'Analog Ink Brushes',
    subtitle: 'Sumi, Charcoal & Paper Grain',
    app: 'All Suite',
    accentHex: '#d4ff00',
    countLabel: '640+ packs',
    imageSrc: '/src/assets/images/bento_analog_brushes_1796604212041.jpg',
    targetTab: 'brushes',
  },
  {
    id: 'bento-packaging',
    title: '3D Packaging Mockups',
    subtitle: 'Print, Editorial & Box Dies',
    app: 'Publisher',
    accentHex: '#F97316',
    countLabel: '1,200+ scenes',
    imageSrc: '/src/assets/images/bento_packaging_mockup_1796604211878.jpg',
    targetTab: 'templates',
  },
];

export const CATEGORY_ITEMS: CategoryCardItem[] = [
  {
    id: 'cat-scripts',
    title: 'Scripts',
    count: '240+',
    tab: 'scripts',
    searchCategory: 'Scripts',
    apps: ['Designer', 'Photo', 'Publisher'],
    formats: '.js · .afscripts',
    dpiOrSpec: 'Affinity V2.5+ Scripting API',
    fileSize: '4.2 MB Bundle',
    author: '@mira_automates',
    downloads: '18,420',
    description:
      'Batch artboard renaming, auto-bleed alignment guides, SVG export optimizers, and multi-page bleed validators.',
    imageSrc: '/src/assets/images/collection_script_automation_1796604212312.jpg',
  },
  {
    id: 'cat-mockups',
    title: 'Product Mockups',
    count: '1,200+',
    tab: 'templates',
    searchCategory: 'Mockups',
    apps: ['Photo', 'Designer'],
    formats: '.afphoto · Embedded Live Mesh',
    dpiOrSpec: '4500×3000px · 300 DPI',
    fileSize: '84 MB',
    author: '@nordic_studio',
    downloads: '41,900',
    description:
      'Smart-layer packaging boxes, matte bottle labels, apparel tags, and studio stationery scenes ready for instant artwork drop-in.',
    imageSrc: '/src/assets/images/bento_packaging_mockup_1796604211878.jpg',
  },
  {
    id: 'cat-templates',
    title: 'Graphic Templates',
    count: '850+',
    tab: 'templates',
    searchCategory: 'Templates',
    apps: ['Designer', 'Publisher'],
    formats: '.afdesign · .afpub',
    dpiOrSpec: 'CMYK & RGB · Bleed Ready',
    fileSize: '26 MB',
    author: '@atelier_k',
    downloads: '29,310',
    description:
      'Modular social carousels, poster series, brand identity guidelines, and multi-format presentation decks with global text styles.',
    imageSrc: '/src/assets/images/bento_designer_vectors_1796604211028.jpg',
  },
  {
    id: 'cat-brushes',
    title: 'Brushes & Textures',
    count: '640+',
    tab: 'brushes',
    searchCategory: 'Brushes',
    apps: ['Photo', 'Designer'],
    formats: '.afbrushes · 16-bit PNG Grain',
    dpiOrSpec: 'Pressure & Tilt Calibrated',
    fileSize: '58 MB',
    author: '@sumi_press',
    downloads: '36,750',
    description:
      'Dry-brush sumi ink strokes, gritty risograph halftones, charcoal pencils, and seamless cotton paper texture overlays.',
    imageSrc: '/src/assets/images/bento_analog_brushes_1796604212041.jpg',
  },
  {
    id: 'cat-macros',
    title: 'Macros & LUTs',
    count: '310+',
    tab: 'scripts',
    searchCategory: 'Macros',
    apps: ['Photo'],
    formats: '.afmacros · .cube LUT',
    dpiOrSpec: '16-bit Non-Destructive Stack',
    fileSize: '12 MB',
    author: '@darkroom_lab',
    downloads: '22,180',
    description:
      'One-click frequency separation, film grain emulation curves, monochrome split-toning, and automated web export resizing.',
    imageSrc: '/src/assets/images/bento_photo_macros_1796604211305.jpg',
  },
  {
    id: 'cat-uikits',
    title: 'UI Kits',
    count: '420+',
    tab: 'templates',
    searchCategory: 'Templates',
    apps: ['Designer'],
    formats: '.afdesign · Component Symbols',
    dpiOrSpec: '8px Grid · Auto-Constraints',
    fileSize: '19 MB',
    author: '@sys_craft',
    downloads: '19,840',
    description:
      'Synced vector symbols, responsive dashboard wireframes, dark-mode design tokens, and mobile navigation kits.',
    visualVariant: 'uikit',
  },
  {
    id: 'cat-palettes',
    title: 'Palettes',
    count: '190+',
    tab: 'brushes',
    searchCategory: 'Brushes',
    apps: ['Designer', 'Photo', 'Publisher'],
    formats: '.afpalette · ASE Compatible',
    dpiOrSpec: 'CMYK Print + P3 Wide Gamut',
    fileSize: '1.4 MB',
    author: '@chroma_archive',
    downloads: '14,620',
    description:
      'Curated Swiss print swatches, vintage riso spot colors, high-contrast UI dark themes, and skin-tone illustration sets.',
    visualVariant: 'palette',
  },
  {
    id: 'cat-print',
    title: 'Print & Editorial',
    count: '500+',
    tab: 'templates',
    searchCategory: 'Templates',
    apps: ['Publisher'],
    formats: '.afpub · Master Pages',
    dpiOrSpec: '300 DPI · Baseline Grid',
    fileSize: '34 MB',
    author: '@grid_foundry',
    downloads: '25,490',
    description:
      'Swiss-grid independent zines, monograph book layouts, lookbooks, and trim-ready architectural portfolios with master pages.',
    imageSrc: '/src/assets/images/collection_zine_editorial_1796604212131.jpg',
  },
];

export const CURATED_COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-automation',
    title: 'Essential Automation Scripts',
    itemCount: '34 items',
    apps: ['Designer', 'Photo', 'Publisher'],
    curator: 'Curated by @mira_automates',
    imageSrc: '/src/assets/images/collection_script_automation_1796604212312.jpg',
    targetTab: 'scripts',
  },
  {
    id: 'col-packaging',
    title: 'Photorealistic Packaging Mockups',
    itemCount: '68 items',
    apps: ['Photo', 'Designer'],
    curator: 'Curated by @nordic_studio',
    imageSrc: '/src/assets/images/bento_packaging_mockup_1796604211878.jpg',
    targetTab: 'templates',
  },
  {
    id: 'col-zines',
    title: 'Print-Ready Zine Templates',
    itemCount: '42 items',
    apps: ['Publisher'],
    curator: 'Curated by @grid_foundry',
    imageSrc: '/src/assets/images/collection_zine_editorial_1796604212131.jpg',
    targetTab: 'templates',
  },
  {
    id: 'col-ink',
    title: 'Analog Ink Brush Packs',
    itemCount: '55 items',
    apps: ['Photo', 'Designer'],
    curator: 'Curated by @sumi_press',
    imageSrc: '/src/assets/images/bento_analog_brushes_1796604212041.jpg',
    targetTab: 'brushes',
  },
  {
    id: 'col-uikit',
    title: 'Dark Mode UI Component Kits',
    itemCount: '29 items',
    apps: ['Designer'],
    curator: 'Curated by @sys_craft',
    visualVariant: 'uikit',
    targetTab: 'templates',
  },
];

export const CREATOR_QUOTES: CreatorQuote[] = [
  {
    id: 'quote-1',
    name: 'Elena Rostova',
    handle: '@erostova_type',
    initials: 'ER',
    role: 'Editorial Book Designer, Berlin',
    quote:
      'Moved our entire studio off subscription templates. The Publisher master-page zine grids saved 6 hours on our quarterly monograph.',
    accentHex: '#F97316',
  },
  {
    id: 'quote-2',
    name: 'Kenji Takahashi',
    handle: '@kenji_vectors',
    initials: 'KT',
    role: 'Product & Brand Illustrator, Tokyo',
    quote:
      'Having native .afbrushes and batch export scripts in one clean library without paywalls changed how fast I ship client identity packs.',
    accentHex: '#1B72E8',
  },
];

export const FEATURED_DOWNLOADS: FeaturedDownload[] = [
  {
    id: 'feat-1',
    title: 'Auto-Bleed & Artboard Renamer v2',
    category: 'Scripts',
    apps: ['Designer', 'Publisher'],
    downloads: '8,410 downloads',
    format: '.js',
    author: '@mira_automates',
    description: 'Normalizes artboard naming and injects 3mm print bleed across all pages in one command.',
  },
  {
    id: 'feat-2',
    title: 'Matte Kraft & Obsidian Box Scene',
    category: 'Mockups',
    apps: ['Photo'],
    downloads: '12,930 downloads',
    format: '.afphoto',
    author: '@nordic_studio',
    description: 'Editable perspective live-projection layers with separated ambient shadow controls.',
  },
  {
    id: 'feat-3',
    title: 'Sumi Dry-Brush & Paper Grain 48',
    category: 'Brushes',
    apps: ['Photo', 'Designer'],
    downloads: '15,220 downloads',
    format: '.afbrushes',
    author: '@sumi_press',
    description: 'High-resolution raster & vector ink strokes sampled from handmade Kozo paper.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-free',
    question: 'Are all scripts, templates, and mockups on AffinityHub really 100% free?',
    answer:
      'Yes. Every asset in the catalog is completely free to download with no paywalls, download caps, or subscription tiers. Community creators share their work openly so Affinity designers and illustrators can build faster.',
  },
  {
    id: 'faq-license',
    question: 'Can I use AffinityHub downloads for commercial client projects?',
    answer:
      'Every submission ships with a verified commercial-friendly license (CC0 or MIT for scripts, and Commercial Use Permitted for design assets). You may use outputs in client deliverables, print runs, and commercial products—only direct re-uploading or reselling of raw source files is prohibited.',
  },
  {
    id: 'faq-install',
    question: 'How do I install .afbrushes, .afmacros, and .js scripts into Affinity?',
    answer:
      'Brushes and macros import directly via Studio > Brushes > Import Brushes (or Drag & Drop into any Affinity V2 window). JavaScript automation files install cleanly into your Affinity Scripts folder and appear inside Window > Scripts.',
  },
  {
    id: 'faq-submit',
    question: 'How can I submit my own Affinity assets to the community?',
    answer:
      'Click "Submit Your Work" in the hero or footer to package your native .afdesign, .afphoto, .afpub, .afbrushes, or .js file along with a preview image and app compatibility tags. Community maintainers verify layer cleanliness before publishing with full creator attribution.',
  },
  {
    id: 'faq-compat',
    question: 'Do these assets work on Affinity V2 and iPadOS?',
    answer:
      'Over 94% of catalog files are built natively for Affinity V2 across macOS, Windows, and iPadOS. Each card clearly marks Designer, Photo, and Publisher compatibility along with minimum version specs before you download.',
  },
];
