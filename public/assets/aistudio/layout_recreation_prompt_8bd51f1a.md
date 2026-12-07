# Prompt: Build an Envato-Inspired Free Affinity Community Asset Hub

Design and build a modern, dark-mode creative asset marketplace homepage inspired by **Envato Elements**, tailored for a **100% free community hub for Affinity Scripts, Templates, Mockups, Brushes, and Macros**.

## Visual Direction & Styling
- **Theme:** High-contrast dark mode (`#0E0E0E` background, `#18181B` card surfaces, `#26262B` hover states, `rgba(255,255,255,0.10)` subtle borders).
- **Accent Color:** Electric lime green (`#87E64B`, hover `#9CEE69`) for primary CTA buttons, active filter tabs, and "Free" badges. Use subtle color-coded pills for Affinity app compatibility: Designer (`#1B72E8`), Photo (`#A855F7`), Publisher (`#F97316`).
- **Typography:** Bold, tight-tracked geometric sans-serif (*Plus Jakarta Sans* or *Inter* ExtraBold) for display headings; clean *Inter* for UI and body copy; tabular numerals for asset counts.
- **Feel:** Energetic, visual-first, and discovery-driven—like a premium creative marketplace, but with zero paywalls and a strong open-community identity.

## Required Page Sections (Top to Bottom)

1. **Sticky Header + Search Bar:**
   - Top row: Brand logo (`AffinityHub`) on the left; category nav links (`Scripts`, `Templates`, `Mockups`, `Brushes`, `Macros`, `Collections`) in the center; `Submit Asset` (outlined) and `Join Free` (electric lime pill button) on the right.
   - Integrated Search Bar: Full-width rounded search bar with a left category selector dropdown (`All Categories`, `Scripts`, `Templates`, `Mockups`, `Brushes`, `Macros`), search input placeholder (*"Search free Affinity scripts, mockups, templates..."*), and search button.

2. **Hero Section:**
   - Centered high-impact layout with a small pill badge (`100% Free · Community-Driven`), oversized `h1` (*"Your all-in-one free Affinity creative toolkit."*), concise subtitle, and two CTAs (`Explore Catalog` in electric lime, `Submit Your Work` outlined).
   - Below the CTAs, include a visual showcase strip or staggered preview grid of featured Affinity assets (mockups, UI kits, brush strokes, and script cards).

3. **Interactive Category Explorer & Value Strip:**
   - Heading: *"Everything you need for Affinity, in one place."*
   - Interactive filter tabs (`All Assets`, `Scripts & Automation`, `Templates & Mockups`, `Brushes & Add-ons`) that filter or highlight a 4-column visual category grid.
   - Each category card shows a preview thumbnail, title, and live count badge (e.g., *Scripts · 240+*, *Product Mockups · 1,200+*, *Graphic Templates · 850+*, *Brushes & Textures · 640+*, *Macros & LUTs · 310+*, *UI Kits · 420+*, *Palettes · 190+*, *Print & Editorial · 500+*).
   - Directly below, add a 3-column value proposition strip: **100% Free Downloads**, **Native Affinity Formats (`.afdesign`, `.afphoto`, `.afpub`, `.js`)**, and **Commercial-Friendly Licenses**.

4. **Workflow Highlights ("More ways to create faster"):**
   - 3-column feature cards with large visual mockups on top and short descriptions below:
     1. *Filter by Affinity App & Version*
     2. *1-Click Script Manager Sync*
     3. *Full Layer, DPI & Format Specs*

5. **Community Manifesto & Social Proof Wall:**
   - Compatibility bar showing `Affinity Designer`, `Affinity Photo`, `Affinity Publisher`, and `Desktop & iPad`.
   - A bento/masonry grid combining:
     - A bold **Manifesto Card** (*"By Affinity creatives, for Affinity creatives. Every asset is made by independent designers and developers—never paywalled, always credited."*).
     - **Community Creator Quote Cards** with avatar, `@handle`, and role.
     - **Featured Asset Preview Tiles** showing top community downloads with app compatibility badges.

6. **Curated Collections Carousel ("Collections to get you started"):**
   - Horizontally scrollable row of editorial collection cards with bold overlay titles and item counts (e.g., *Essential Automation Scripts*, *Photorealistic Packaging Mockups*, *Print-Ready Zine Templates*, *Analog Ink Brush Packs*).

7. **FAQ Accordion:**
   - Centered single-column interactive accordion (`max-width: 820px`) answering 5 core questions: free pricing, commercial licensing, how to install scripts/brushes, how to submit assets, and Affinity V2/iPad compatibility.

8. **Multi-Column Footer:**
   - Links organized under `Categories`, `By App`, `Community`, and `Resources`, plus a bottom disclaimer (*"Independent community hub. Not affiliated with Serif or Canva."*).

## Technical & Responsive Requirements
- Fully responsive across desktop, tablet, and mobile (collapsible mobile nav, horizontal scroll for collections and tabs on small screens).
- Interactive states: working category filter tabs, functional search input filtering or live preview feedback, and smooth open/close FAQ accordions.