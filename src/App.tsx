import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Menu,
  X,
} from 'lucide-react';
import {
  APP_COLORS,
  AffinityApp,
  CATEGORY_ITEMS,
  CREATOR_QUOTES,
  CURATED_COLLECTIONS,
  CategoryCardItem,
  ExplorerTab,
  FAQ_ITEMS,
  FEATURED_DOWNLOADS,
  SearchCategory,
} from './data/catalog';
import { CategoryVisual } from './components/CategoryVisual';
import {
  AssetPreviewModal,
  JoinCommunityModal,
  SubmitAssetModal,
} from './components/Modals';

const EXPLORER_TABS: { id: ExplorerTab; label: string }[] = [
  { id: 'all', label: 'All Assets' },
  { id: 'scripts', label: 'Scripts & Automation' },
  { id: 'templates', label: 'Templates & Mockups' },
  { id: 'brushes', label: 'Brushes & Add-ons' },
];

const SEARCH_CATEGORIES: SearchCategory[] = [
  'All Categories',
  'Scripts',
  'Templates',
  'Mockups',
  'Brushes',
  'Macros',
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchCategory, setSearchCategory] = useState<SearchCategory>('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<ExplorerTab>('all');
  const [activeAppFilter, setActiveAppFilter] = useState<AffinityApp | 'All'>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [workflowPlatform, setWorkflowPlatform] = useState<'V2 Desktop' | 'iPadOS'>('V2 Desktop');
  const [scriptSynced, setScriptSynced] = useState(false);

  const [previewAsset, setPreviewAsset] = useState<CategoryCardItem | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [downloadedFeatId, setDownloadedFeatId] = useState<string | null>(null);

  const workspaceScrollRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredCategories = useMemo(() => {
    return CATEGORY_ITEMS.filter((item) => {
      const matchesTab = activeTab === 'all' || item.tab === activeTab;
      const matchesApp =
        activeAppFilter === 'All' || item.apps.includes(activeAppFilter);
      const matchesSearchCategory =
        searchCategory === 'All Categories' ||
        item.searchCategory === searchCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.formats.toLowerCase().includes(q) ||
        item.apps.some((app) => app.toLowerCase().includes(q));

      return matchesTab && matchesApp && matchesSearchCategory && matchesQuery;
    });
  }, [activeTab, activeAppFilter, searchCategory, searchQuery]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToCatalogWithFilter = (
    tab: ExplorerTab,
    searchCat: SearchCategory = 'All Categories'
  ) => {
    setActiveTab(tab);
    setSearchCategory(searchCat);
    scrollToSection('catalog');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('all');
    scrollToSection('catalog');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSearchCategory('All Categories');
    setActiveTab('all');
    setActiveAppFilter('All');
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  const handleFeaturedDownload = (id: string) => {
    setDownloadedFeatId(id);
    window.setTimeout(() => setDownloadedFeatId(null), 2200);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-[#f8f7f4] lg:grid lg:h-screen lg:grid-rows-[auto_1fr_auto] lg:overflow-hidden">
      {/* Header: 3-zone brutalist top bar */}
      <header className="relative z-40 border-b-[1.5px] border-[#f8f7f4] bg-[#0b0b0d]">
        <div className="flex items-center justify-between gap-8 px-6 py-4 lg:grid lg:grid-cols-[260px_1fr_auto] lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-xl font-extrabold tracking-[-0.04em] text-[#f8f7f4]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2.5L21.5 19.5H2.5L12 2.5Z" stroke="#d4ff00" strokeWidth="2" />
            </svg>
            AffinityHub
          </a>

          <nav
            aria-label="Primary categories"
            className="hidden items-center justify-center gap-7 lg:flex"
          >
            <button
              type="button"
              onClick={() => jumpToCatalogWithFilter('scripts', 'Scripts')}
              className="whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/60 transition-colors hover:text-[#f8f7f4] cursor-pointer"
            >
              Scripts
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalogWithFilter('templates', 'Templates')}
              className="whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/60 transition-colors hover:text-[#f8f7f4] cursor-pointer"
            >
              Templates
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalogWithFilter('templates', 'Mockups')}
              className="whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/60 transition-colors hover:text-[#f8f7f4] cursor-pointer"
            >
              Mockups
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalogWithFilter('brushes', 'Brushes')}
              className="whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/60 transition-colors hover:text-[#f8f7f4] cursor-pointer"
            >
              Brushes
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('collections')}
              className="whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/60 transition-colors hover:text-[#f8f7f4] cursor-pointer"
            >
              Collections
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setJoinModalOpen(true)}
              className="whitespace-nowrap shrink-0 bg-[#d4ff00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#0b0b0d] transition-colors hover:bg-[#e5ff54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4ff00] cursor-pointer"
            >
              Join Free
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="border border-[#f8f7f4]/30 p-2 text-[#f8f7f4] hover:border-[#f8f7f4] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#f8f7f4]/20 bg-[#0b0b0d] px-6 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.1em] text-[#f8f7f4]/75">
              <button
                type="button"
                onClick={() => jumpToCatalogWithFilter('scripts', 'Scripts')}
                className="py-1.5 text-left hover:text-[#f8f7f4] cursor-pointer"
              >
                Scripts
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalogWithFilter('templates', 'Templates')}
                className="py-1.5 text-left hover:text-[#f8f7f4] cursor-pointer"
              >
                Templates
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalogWithFilter('templates', 'Mockups')}
                className="py-1.5 text-left hover:text-[#f8f7f4] cursor-pointer"
              >
                Mockups
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalogWithFilter('brushes', 'Brushes')}
                className="py-1.5 text-left hover:text-[#f8f7f4] cursor-pointer"
              >
                Brushes
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collections')}
                className="py-1.5 text-left hover:text-[#f8f7f4] cursor-pointer"
              >
                Collections
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSubmitModalOpen(true);
                }}
                className="mt-2 border border-[#f8f7f4] px-4 py-2.5 text-center font-bold text-[#f8f7f4] cursor-pointer"
              >
                Submit Your Work
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Split Workspace */}
      <main className="lg:grid lg:grid-cols-[1fr_400px] lg:overflow-hidden">
        {/* Left Scrollable Primary Column */}
        <div
          ref={workspaceScrollRef}
          className="lg:overflow-y-auto lg:border-r-[1.5px] lg:border-[#f8f7f4]"
        >
          {/* Hero Section */}
          <section
            id="top"
            className="flex flex-col justify-center border-b-[1.5px] border-[#f8f7f4] px-6 py-12 sm:px-10 lg:min-h-[calc(100vh-142px)] lg:px-16 lg:py-14"
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
              Community Asset Hub · 100% Free
            </span>

            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,5.4vw,5.25rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em] text-[#f8f7f4] [text-wrap:balance]">
              Your all-in-one free toolkit.
            </h1>

            <p className="mt-7 max-w-[600px] text-base leading-relaxed text-[#f8f7f4]/65 sm:text-lg">
              Native vector kits, packaging mockups, analog ink brushes, macros, and automation
              scripts crafted by independent Affinity creatives—zero paywalls, always ready for
              commercial work.
            </p>

            {/* Sharp Brutalist Search Container */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-9 flex max-w-[700px] flex-col border-[1.5px] border-[#f8f7f4] sm:flex-row"
            >
              <div className="relative border-b-[1.5px] border-[#f8f7f4] sm:w-[175px] sm:border-b-0 sm:border-r-[1.5px]">
                <label htmlFor="search-category" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="search-category"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value as SearchCategory)}
                  className="h-full w-full appearance-none bg-[#0b0b0d] px-4 py-3.5 pr-8 text-xs font-semibold uppercase tracking-wider text-[#f8f7f4] focus:outline-none cursor-pointer"
                >
                  {SEARCH_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#0b0b0d] text-[#f8f7f4]">
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#f8f7f4]/70"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 items-center">
                <label htmlFor="asset-search-input" className="sr-only">
                  Search Affinity scripts, mockups, templates
                </label>
                <input
                  id="asset-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Affinity scripts, mockups, templates..."
                  className="w-full bg-transparent px-4 py-3.5 text-sm text-[#f8f7f4] placeholder:text-[#f8f7f4]/40 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="px-3 text-[#f8f7f4]/60 hover:text-[#f8f7f4] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="whitespace-nowrap shrink-0 bg-[#f8f7f4] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0b0b0d] transition-colors hover:bg-[#d4ff00] cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Stats Strip & Secondary Actions */}
            <div className="mt-9 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap gap-8">
                <div className="min-w-[105px] border-t-[1.5px] border-[#d4ff00] pt-2">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                    Total Assets
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-bold text-[#f8f7f4] tabular-nums">
                    4,350+
                  </span>
                </div>
                <div className="min-w-[105px] border-t-[1.5px] border-[#d4ff00] pt-2">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                    Mockup Scenes
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-bold text-[#f8f7f4] tabular-nums">
                    1,200+
                  </span>
                </div>
                <div className="min-w-[105px] border-t-[1.5px] border-[#d4ff00] pt-2">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                    Vector Kits
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-bold text-[#f8f7f4] tabular-nums">
                    420+
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('catalog')}
                  className="inline-flex items-center gap-2 whitespace-nowrap border border-[#f8f7f4]/30 px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8f7f4] transition-colors hover:border-[#d4ff00] hover:text-[#d4ff00] cursor-pointer"
                >
                  Explore Catalog
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="whitespace-nowrap border border-[#f8f7f4]/30 px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8f7f4]/75 transition-colors hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
                >
                  Submit Your Work
                </button>
              </div>
            </div>
          </section>

          {/* Interactive Catalog Explorer */}
          <section id="catalog" className="border-b-[1.5px] border-[#f8f7f4] px-6 py-14 sm:px-10 lg:px-16">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                  Browse Library
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f8f7f4] [text-wrap:balance]">
                  Everything for Affinity, in one place.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter asset categories"
                className="flex flex-wrap border border-[#f8f7f4]/25 bg-[#0b0b0d]"
              >
                {EXPLORER_TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#d4ff00] text-[#0b0b0d]'
                          : 'text-[#f8f7f4]/65 hover:text-[#f8f7f4]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* App Filter Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#f8f7f4]/15 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/50">
                  App:
                </span>
                {(['All', 'Designer', 'Photo', 'Publisher'] as const).map((app) => {
                  const active = activeAppFilter === app;
                  return (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setActiveAppFilter(app)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                        active
                          ? 'border-[#d4ff00] bg-[#d4ff00]/10 text-[#d4ff00]'
                          : 'border-[#f8f7f4]/15 text-[#f8f7f4]/65 hover:border-[#f8f7f4]/40 hover:text-[#f8f7f4]'
                      }`}
                    >
                      {app !== 'All' && (
                        <span
                          className="h-2 w-2"
                          style={{ backgroundColor: APP_COLORS[app] }}
                          aria-hidden="true"
                        />
                      )}
                      {app === 'All' ? 'All Suite' : app}
                    </button>
                  );
                })}
              </div>

              {(searchQuery.trim() !== '' ||
                searchCategory !== 'All Categories' ||
                activeTab !== 'all' ||
                activeAppFilter !== 'All') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d4ff00] hover:underline cursor-pointer"
                >
                  Reset Filters ({filteredCategories.length})
                </button>
              )}
            </div>

            {/* Category Cards Grid */}
            {filteredCategories.length === 0 ? (
              <div className="mt-8 border border-[#f8f7f4]/20 p-10 text-center">
                <p className="font-display text-lg font-extrabold uppercase text-[#f8f7f4]">
                  No Matching Asset Packs
                </p>
                <p className="mt-2 text-sm text-[#f8f7f4]/60">
                  Clear your search query or switch back to All Assets.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 bg-[#d4ff00] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0b0b0d] hover:bg-[#e5ff54] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {filteredCategories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreviewAsset(item)}
                    className="group flex flex-col border border-[#f8f7f4]/20 bg-[#0b0b0d] text-left transition-colors hover:border-[#d4ff00] cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#f8f7f4]/15 bg-[#0b0b0d]">
                      <CategoryVisual
                        title={item.title}
                        imageSrc={item.imageSrc}
                        visualVariant={item.visualVariant}
                        className="grayscale opacity-75 transition-all duration-300 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:opacity-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#f8f7f4]">{item.title}</h3>
                          <span className="font-mono text-[11px] font-bold text-[#d4ff00] tabular-nums shrink-0">
                            {item.count}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#f8f7f4]/50">
                          {item.formats}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#f8f7f4]/10 pt-3">
                        <span className="inline-flex items-center gap-2">
                          {item.apps.map((app) => (
                            <span
                              key={app}
                              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#f8f7f4]/65"
                            >
                              <span
                                className="h-1.5 w-1.5"
                                style={{ backgroundColor: APP_COLORS[app] }}
                                aria-hidden="true"
                              />
                              {app}
                            </span>
                          ))}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#f8f7f4]/70 group-hover:text-[#d4ff00]">
                          Inspect →
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* 3-Column Value Strip */}
            <div className="mt-12 grid grid-cols-1 border border-[#f8f7f4]/20 md:grid-cols-3 md:divide-x md:divide-[#f8f7f4]/20">
              <div className="p-6">
                <span className="font-mono text-xs font-bold text-[#d4ff00] tabular-nums">01.</span>
                <h3 className="mt-2 text-base font-bold text-[#f8f7f4]">100% Free Downloads</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f8f7f4]/65">
                  No credit packs, no daily limits, and no paywalls. Every script, brush, and
                  mockup stays free forever.
                </p>
              </div>
              <div className="border-t border-[#f8f7f4]/20 p-6 md:border-t-0">
                <span className="font-mono text-xs font-bold text-[#d4ff00] tabular-nums">02.</span>
                <h3 className="mt-2 text-base font-bold text-[#f8f7f4]">Native Affinity Formats</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f8f7f4]/65">
                  Clean .afdesign, .afphoto, .afpub, and .js files built directly for Affinity’s
                  studio engine.
                </p>
              </div>
              <div className="border-t border-[#f8f7f4]/20 p-6 md:border-t-0">
                <span className="font-mono text-xs font-bold text-[#d4ff00] tabular-nums">03.</span>
                <h3 className="mt-2 text-base font-bold text-[#f8f7f4]">Commercial Licenses</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f8f7f4]/65">
                  Verified CC0, MIT, and commercial-permitted assets ready for client deliverables
                  and print runs.
                </p>
              </div>
            </div>
          </section>

          {/* Workflow Highlights */}
          <section className="border-b-[1.5px] border-[#f8f7f4] px-6 py-14 sm:px-10 lg:px-16">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
              Studio Workflow
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f8f7f4]">
              More ways to create faster.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
              {/* Card 1 */}
              <div className="flex flex-col border border-[#f8f7f4]/20 bg-[#0b0b0d]">
                <div className="flex flex-1 flex-col justify-between border-b border-[#f8f7f4]/15 bg-[#f8f7f4]/[0.03] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#f8f7f4]/60">
                      Target Runtime
                    </span>
                    <div className="flex border border-[#f8f7f4]/20 text-[10px] font-mono uppercase">
                      {(['V2 Desktop', 'iPadOS'] as const).map((plat) => (
                        <button
                          key={plat}
                          type="button"
                          onClick={() => setWorkflowPlatform(plat)}
                          className={`px-2.5 py-1 cursor-pointer ${
                            workflowPlatform === plat
                              ? 'bg-[#d4ff00] font-bold text-[#0b0b0d]'
                              : 'text-[#f8f7f4]/65 hover:text-[#f8f7f4]'
                          }`}
                        >
                          {plat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {(
                      [
                        { app: 'Designer', color: '#1B72E8', count: workflowPlatform === 'V2 Desktop' ? '1,180' : '940' },
                        { app: 'Photo', color: '#A855F7', count: workflowPlatform === 'V2 Desktop' ? '1,510' : '1,210' },
                        { app: 'Publisher', color: '#F97316', count: workflowPlatform === 'V2 Desktop' ? '890' : '710' },
                      ] as const
                    ).map((row) => (
                      <div
                        key={row.app}
                        className="flex items-center justify-between border border-[#f8f7f4]/15 bg-[#0b0b0d] px-3 py-2 text-xs"
                      >
                        <span className="inline-flex items-center gap-2 font-semibold text-[#f8f7f4]">
                          <span
                            className="h-2 w-2"
                            style={{ backgroundColor: row.color }}
                            aria-hidden="true"
                          />
                          Affinity {row.app}
                        </span>
                        <span className="font-mono text-[11px] text-[#f8f7f4]/60 tabular-nums">
                          {row.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#f8f7f4]">
                    Filter by App & Version
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f8f7f4]/65">
                    Confirm V2 desktop and iPadOS compatibility before downloading any file.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex flex-col border border-[#f8f7f4]/20 bg-[#0b0b0d]">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[#f8f7f4]/15">
                  <CategoryVisual
                    title="Artboard Grid Automation"
                    imageSrc="/src/assets/images/collection_script_automation_1796604212312.jpg"
                    className="grayscale opacity-75"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between border border-[#f8f7f4] bg-[#0b0b0d] px-3 py-2">
                    <span className="font-mono text-[11px] text-[#f8f7f4]">auto-bleed-v2.js</span>
                    <button
                      type="button"
                      onClick={() => setScriptSynced((prev) => !prev)}
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase cursor-pointer ${
                        scriptSynced
                          ? 'bg-[#d4ff00] text-[#0b0b0d]'
                          : 'border border-[#f8f7f4]/30 text-[#f8f7f4] hover:border-[#d4ff00]'
                      }`}
                    >
                      {scriptSynced ? 'Synced' : 'Sync'}
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#f8f7f4]">
                    1-Click Script Manager Sync
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f8f7f4]/65">
                    Pull verified JavaScript helpers directly into your Affinity Scripts folder.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex flex-col border border-[#f8f7f4]/20 bg-[#0b0b0d]">
                <div className="flex flex-1 flex-col justify-between border-b border-[#f8f7f4]/15 bg-[#f8f7f4]/[0.03] p-5">
                  <div className="flex items-center justify-between border-b border-[#f8f7f4]/15 pb-2.5 font-mono text-[10px] uppercase">
                    <span className="text-[#f8f7f4]">Package Manifest</span>
                    <span className="text-[#d4ff00]">300 DPI / CMYK</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                    <div className="border border-[#f8f7f4]/15 bg-[#0b0b0d] p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#f8f7f4]/50">
                        Color Space
                      </span>
                      <span className="mt-1 block font-mono font-bold text-[#f8f7f4]">
                        Display P3
                      </span>
                    </div>
                    <div className="border border-[#f8f7f4]/15 bg-[#0b0b0d] p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#f8f7f4]/50">
                        Bleed
                      </span>
                      <span className="mt-1 block font-mono font-bold text-[#f8f7f4] tabular-nums">
                        3.0mm Trim
                      </span>
                    </div>
                    <div className="col-span-2 border border-[#f8f7f4]/15 bg-[#0b0b0d] p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#f8f7f4]/50">
                        Layer Hygiene
                      </span>
                      <span className="mt-1 block font-semibold text-[#f8f7f4]">
                        Named Groups & Global Swatches
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#f8f7f4]">
                    Full Layer, DPI & Format Specs
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f8f7f4]/65">
                    Every download lists color profiles, layer naming, and bleed guides upfront.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Community Manifesto & Social Proof */}
          <section className="border-b-[1.5px] border-[#f8f7f4] px-6 py-14 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="flex flex-col justify-between border-[1.5px] border-[#f8f7f4] bg-[#f8f7f4]/[0.03] p-7 xl:col-span-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                    Manifesto
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-[#f8f7f4]">
                    By Affinity creatives, for Affinity creatives.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#f8f7f4]/70">
                    Every asset is made by independent designers and developers—never paywalled,
                    always credited.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#f8f7f4]/20 pt-4 font-mono text-xs">
                  <span className="text-[#f8f7f4] tabular-nums">4,350+ ASSETS</span>
                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(true)}
                    className="font-bold uppercase text-[#d4ff00] hover:underline cursor-pointer"
                  >
                    Contribute →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-7">
                {CREATOR_QUOTES.map((q) => (
                  <article
                    key={q.id}
                    className="flex flex-col justify-between border border-[#f8f7f4]/20 bg-[#0b0b0d] p-6"
                  >
                    <p className="text-sm leading-relaxed text-[#f8f7f4]/80">
                      &ldquo;{q.quote}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-3 border-t border-[#f8f7f4]/15 pt-4">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center font-mono text-xs font-bold text-[#0b0b0d]"
                        style={{ backgroundColor: q.accentHex }}
                        aria-hidden="true"
                      >
                        {q.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#f8f7f4]">
                          {q.name}{' '}
                          <span className="font-mono font-normal text-[#f8f7f4]/50">{q.handle}</span>
                        </p>
                        <p className="truncate text-[11px] text-[#f8f7f4]/55">{q.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Quick Community Downloads */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FEATURED_DOWNLOADS.map((dl) => {
                const saved = downloadedFeatId === dl.id;
                return (
                  <div
                    key={dl.id}
                    className="flex flex-col justify-between border border-[#f8f7f4]/20 bg-[#0b0b0d] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#f8f7f4]/55">
                        <span>
                          {dl.category} · {dl.format}
                        </span>
                        <span className="tabular-nums">{dl.downloads}</span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-[#f8f7f4]">{dl.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#f8f7f4]/60">
                        {dl.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#f8f7f4]/10 pt-3">
                      <div className="flex items-center gap-2">
                        {dl.apps.map((app) => (
                          <span
                            key={app}
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#f8f7f4]/70"
                          >
                            <span
                              className="h-1.5 w-1.5"
                              style={{ backgroundColor: APP_COLORS[app] }}
                              aria-hidden="true"
                            />
                            {app}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleFeaturedDownload(dl.id)}
                        className="inline-flex items-center gap-1.5 border border-[#f8f7f4]/25 px-3 py-1.5 font-mono text-[10px] font-bold uppercase text-[#f8f7f4] hover:border-[#d4ff00] hover:text-[#d4ff00] cursor-pointer"
                      >
                        {saved ? (
                          <>
                            <Check className="h-3 w-3 text-[#d4ff00]" aria-hidden="true" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Download className="h-3 w-3" aria-hidden="true" />
                            Get
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Curated Collections Carousel */}
          <section id="collections" className="border-b-[1.5px] border-[#f8f7f4] px-6 py-14 sm:px-10 lg:px-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                  Curated Bundles
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f8f7f4]">
                  Collections to get started.
                </h2>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Scroll collections left"
                  className="border border-[#f8f7f4]/25 p-2 text-[#f8f7f4]/75 hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Scroll collections right"
                  className="border border-[#f8f7f4]/25 p-2 text-[#f8f7f4]/75 hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="mt-7 flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory"
            >
              {CURATED_COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => jumpToCatalogWithFilter(col.targetTab)}
                  className="group relative aspect-[4/3] w-[280px] shrink-0 snap-start overflow-hidden border border-[#f8f7f4]/25 bg-[#0b0b0d] text-left sm:w-[320px] cursor-pointer"
                >
                  <CategoryVisual
                    title={col.title}
                    imageSrc={col.imageSrc}
                    visualVariant={col.visualVariant}
                    className="grayscale opacity-70 transition-all duration-300 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#d4ff00] tabular-nums">
                      {col.itemCount} · {col.curator}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#f8f7f4]">{col.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* FAQ Accordion */}
          <section id="faq" className="px-6 py-14 sm:px-10 lg:px-16">
            <div className="max-w-[820px]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
                Documentation
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f8f7f4]">
                Frequently asked questions.
              </h2>

              <div className="mt-7 divide-y divide-[#f8f7f4]/15 border border-[#f8f7f4]/25">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f8f7f4]/[0.04] cursor-pointer"
                      >
                        <span className="text-sm font-bold text-[#f8f7f4]">{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#d4ff00] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-sm leading-relaxed text-[#f8f7f4]/65">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Right Sidebar: Featured Categories */}
        <aside className="border-t-[1.5px] border-[#f8f7f4] bg-[#f8f7f4]/[0.05] p-6 lg:overflow-y-auto lg:border-t-0 lg:p-7">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4ff00]">
              Featured Categories
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/50 tabular-nums">
              {CATEGORY_ITEMS.length} PACKS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {CATEGORY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreviewAsset(item)}
                className="group block w-full border border-[#f8f7f4]/15 bg-[#0b0b0d] text-left transition-colors hover:border-[#d4ff00] cursor-pointer"
              >
                <div className="h-[140px] w-full overflow-hidden border-b border-[#f8f7f4]/10 bg-[#0b0b0d]">
                  <CategoryVisual
                    title={item.title}
                    imageSrc={item.imageSrc}
                    visualVariant={item.visualVariant}
                    className="grayscale opacity-65 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#f8f7f4]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-[#f8f7f4]/50">
                      {item.apps.join(' · ')}
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-[11px] font-bold uppercase text-[#f8f7f4]/55 tabular-nums group-hover:text-[#d4ff00]">
                    {item.count} PACKS
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="border-t-[1.5px] border-[#f8f7f4] bg-[#0b0b0d] px-6 py-4 lg:px-8">
        <div className="grid grid-cols-1 gap-2 text-[11px] text-[#f8f7f4]/60 sm:grid-cols-3 sm:items-center">
          <div>© 2026 AffinityHub Open Community</div>
          <div className="sm:text-center">
            Independent community hub. Not affiliated with Serif or Canva.
          </div>
          <div className="flex items-center gap-4 sm:justify-end font-mono uppercase tracking-wider">
            <button
              type="button"
              onClick={() => setSubmitModalOpen(true)}
              className="text-[#d4ff00] hover:underline cursor-pointer"
            >
              Submit Work
            </button>
            <span>Affinity V2 & iPadOS</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AssetPreviewModal asset={previewAsset} onClose={() => setPreviewAsset(null)} />
      <SubmitAssetModal isOpen={submitModalOpen} onClose={() => setSubmitModalOpen(false)} />
      <JoinCommunityModal isOpen={joinModalOpen} onClose={() => setJoinModalOpen(false)} />
    </div>
  );
}
