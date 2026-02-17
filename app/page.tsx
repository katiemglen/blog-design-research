"use client";

import Sidebar from "./components/Sidebar";
import PDFButton from "./components/PDFButton";
import CodeBlock from "./components/CodeBlock";
import { PaletteGrid } from "./components/ColorSwatch";
import InspirationCard from "./components/InspirationCard";

/* ─── Heading helpers ─── */
function SectionHeader({ emoji, title, id }: { emoji: string; title: string; id: string }) {
  return (
    <section id={id} className="pt-16">
      <div className="flex items-center gap-3 mb-8">
        <span className="text-3xl">{emoji}</span>
        <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] font-bold text-text-primary">{title}</h2>
      </div>
    </section>
  );
}

function SubSection({ title, emoji }: { title: string; emoji?: string }) {
  return (
    <h3 className="text-xl font-semibold text-text-primary mt-10 mb-4 flex items-center gap-2">
      {emoji && <span>{emoji}</span>}
      {title}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-text-secondary leading-relaxed mb-4">{children}</p>;
}

function Ul({ items }: { items: (string | React.ReactNode)[] }) {
  return (
    <ul className="space-y-2 mb-6 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-text-secondary text-sm leading-relaxed">
          <span className="text-accent mt-0.5 shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-bg-elevated">
            {headers.map((h) => (
              <th key={h} className="text-left px-4 py-3 text-text-primary font-medium border-b border-border">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0 hover:bg-bg-surface/50">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-text-secondary">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Callout({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "tip" | "warn" }) {
  const colors = {
    info: "border-accent/30 bg-accent/5",
    tip: "border-accent-green/30 bg-accent-green/5",
    warn: "border-accent-rose/30 bg-accent-rose/5",
  };
  return <div className={`border-l-2 ${colors[type]} rounded-r-lg px-4 py-3 mb-6 text-sm text-text-secondary leading-relaxed`}>{children}</div>;
}

/* ─── DATA ─── */
const lightPalette = [
  { name: "Warm Cream", hex: "#FAF6F0", usage: "Page background" },
  { name: "Soft Linen", hex: "#F2ECE2", usage: "Card backgrounds, panels" },
  { name: "Deep Bark", hex: "#2C2418", usage: "Headings, body text" },
  { name: "Warm Stone", hex: "#6B5E4F", usage: "Captions, metadata" },
  { name: "Golden Sun", hex: "#C69C5D", usage: "Links, highlights, buttons" },
  { name: "Sage Forest", hex: "#7A9B76", usage: "Tags, secondary buttons" },
  { name: "Terracotta", hex: "#B87D5E", usage: "Hover states, dividers" },
  { name: "Misty Lavender", hex: "#D4C8BE", usage: "Borders, subtle UI" },
];

const darkPalette = [
  { name: "Deep Earth", hex: "#1A1714", usage: "Page background" },
  { name: "Warm Charcoal", hex: "#252019", usage: "Card backgrounds, panels" },
  { name: "Warm Ivory", hex: "#F5F0E8", usage: "Headings, body text" },
  { name: "Soft Sand", hex: "#A89B8C", usage: "Captions, metadata" },
  { name: "Warm Gold", hex: "#D4A55A", usage: "Links, highlights" },
  { name: "Sage Green", hex: "#8BAE84", usage: "Tags, secondary actions" },
  { name: "Sunset Rose", hex: "#C58B70", usage: "Hover states" },
  { name: "Dark Bark", hex: "#3D352C", usage: "Borders, dividers" },
];

const inspirationSites = [
  { number: 1, name: "Travel Next Level", url: "travelnextlevel.com", award: "Awwwards SOTD (Dec 2024)", description: "Curated travel content with immersive interactions, blog-style layout with rich media.", techniques: ["Blog page interactions", "Article page design", "Widget patterns"] },
  { number: 2, name: "Spain Collection Travel", url: "spaincollection.com", award: "Awwwards Honorable Mention (Oct 2025)", description: "Luxury travel experiences presented with editorial-quality design. Codrops wrote a case study about its evolution into a \"digital ecosystem.\"", techniques: ["Luxury/premium feeling", "Experience-focused layout", "Smooth scroll interactions"] },
  { number: 3, name: "Nature Beyond Tech", url: "nature-beyond.tech", award: "Codrops Case Study (Dec 2025)", description: "WebGL experience blending nature imagery with technology. Beautiful atmospheric rendering of natural elements, particle systems, and parallax depth.", techniques: ["Atmospheric particle effects", "Organic motion", "Nature-inspired palette", "Scroll-driven cameras"], technologies: ["Three.js", "GSAP/ScrollTrigger", "Lenis", "Tailwind CSS"] },
  { number: 4, name: "National Geographic Digital", url: "nationalgeographic.com", description: "The gold standard for photography-driven editorial. Full-bleed images, cinematic storytelling, text woven between photos.", techniques: ["Image-first hierarchy", "Photo essay structure", "Clean serif typography", "Immersive scrolling"] },
  { number: 5, name: "Lithuania Travel", url: "lithuania.travel", award: "Awwwards Honorable Mention (Jun 2025)", description: "Government tourism site with award-winning design. Proves travel content can be both informational and visually stunning.", techniques: ["Map integration", "Destination navigation", "Large photography grids"] },
  { number: 6, name: "Niarra Travel", url: "niarra.com", award: "Awwwards SOTD + Developer Award", description: "Luxury travel with stunning full-screen images, elegant transitions, premium feel.", techniques: ["Full-screen heroes", "Sophisticated navigation", "Editorial photography", "Warm earthy palette"] },
  { number: 7, name: "Tommaso D'Intino Travel Photos", url: "awwwards.com/sites/tommaso-dintino-travel-photos", award: "Awwwards Honorable Mention", description: "Personal travel photography portfolio — closest to Katie's concept. Individual photographer showcasing travel images.", techniques: ["Photography-first layout", "Personal storytelling", "Gallery presentation"] },
  { number: 8, name: "The Outbound Collective", url: "theoutbound.com", description: "Community-driven outdoor adventure content with large photography, map-based exploration, and trip-based navigation.", techniques: ["Map-based navigation", "Trip/route organization", "Outdoor photography", "Adventure aesthetic"] },
  { number: 9, name: "Exposure.co", url: "exposure.co", description: "Platform specifically for photo storytelling. Long-form photo essays with text, full-bleed images, parallax, and beautiful typography.", techniques: ["Photo essay layouts", "Text-image interplay", "Parallax on images", "Full-bleed alternating pattern"] },
  { number: 10, name: "Apple Product Pages", url: "apple.com/iphone-16-pro/", description: "The benchmark for scroll-driven storytelling. Every element is triggered by scroll — text fades in, images reveal, videos play.", techniques: ["Scroll-triggered reveals", "Pinned sections", "Horizontal scroll sections", "Large typography reveals"] },
  { number: 11, name: "BBC StoryWorks", url: "bbc.com/storyworks/specials/", description: "BBC's premium storytelling format. Full-bleed images, scroll-triggered animations, editorial quality, immersive narrative.", techniques: ["Narrative structure", "Scroll pacing", "Text overlays", "Atmospheric transitions"] },
  { number: 12, name: "HTTP 203 Playlist", url: "http203-playlist.netlify.app", description: "Official demo of the View Transitions API. Shows how page transitions can feel app-like in a web context.", techniques: ["Shared element transitions", "Smooth page navigation", "Thumbnail-to-hero morphing"] },
  { number: 13, name: "Dubai Always", url: "dubaialways.ae/en", description: "Tourism site with gamified exploration. Interactive, point-and-click experience rather than traditional page layout.", techniques: ["Interactive exploration", "Destination navigation", "Immersive engagement"] },
  { number: 14, name: "Panelki Nostalgia", url: "panelkinostalgia.com", description: "Bold, trippy animations and scroll-driven interactions. Shows how creative you can get with scroll effects.", techniques: ["Creative scroll animations", "Bold scale/rotation on scroll", "Immersive storytelling"] },
  { number: 15, name: "View Transitions Demos", url: "view-transitions.chrome.dev", description: "Collection of View Transition API demos — cards, stack navigators, shared element transitions.", techniques: ["Card expand", "Stack push/pop", "Shared images", "Cross-document transitions"] },
];

/* ─── PAGE ─── */
export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div id="main-content" className="flex-1 lg:ml-64">
        {/* Hero */}
        <header className="relative px-6 md:px-12 pt-16 pb-12 border-b border-border">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-medium text-accent uppercase tracking-widest">Research & Analysis</span>
              <span className="text-text-muted">—</span>
              <span className="text-xs text-text-muted">February 2026</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] font-bold text-text-primary leading-tight mb-4">
              🌿 2025-2026 Blog Design Trends
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl leading-relaxed mb-2">
              Deep design research to transform Katherine Marie&apos;s travel blog from functional to jaw-dropping.
            </p>
            <p className="text-sm text-text-muted mb-6">
              Blog context: 73 posts • 2 epic road trips (2016 West Coast, 2019 East Coast) • 3,235 photos
            </p>
            <PDFButton />
          </div>
        </header>

        <main className="px-6 md:px-12 max-w-4xl pb-24">

          {/* ═══════ SECTION 1: TRENDS ═══════ */}
          <SectionHeader emoji="🖼️" title="2025-2026 Blog Design Trends" id="trends" />

          <SubSection title="Full-Bleed Hero Images & Immersive Photography Layouts" emoji="🖼️" />
          <P>The dominant trend in 2025-2026 editorial design is <strong className="text-text-primary">images as architecture</strong> — photos aren&apos;t placed <em>on</em> a page, they <em>are</em> the page.</P>
          <Ul items={[
            <><strong className="text-text-primary">Viewport-spanning hero images</strong> — full 100vw × 100vh images with text overlaid using glassmorphism panels</>,
            <><strong className="text-text-primary">Edge-to-edge image grids</strong> — zero margins, images touch the browser edges</>,
            <><strong className="text-text-primary">Image-first content flow</strong> — photo appears first, text comes second</>,
            <><strong className="text-text-primary">Cinematic aspect ratios</strong> — 21:9 or 2.35:1 cropped images for dramatic landscapes</>,
            <><strong className="text-text-primary">&quot;Magazine spread&quot; layouts</strong> — alternating between full-bleed images and text-with-image sections</>,
          ]} />
          <CodeBlock language="css" code={`/* Full-bleed hero that fills viewport */
.hero-image {
  width: 100vw;
  height: 100vh;
  object-fit: cover;
  margin-left: calc(-50vw + 50%);
}

/* Cinematic letterbox crop */
.cinematic {
  aspect-ratio: 21/9;
  object-fit: cover;
  width: 100%;
}`} />

          <SubSection title="Scroll-Driven Animations" emoji="📜" />
          <P>CSS Scroll-Driven Animations landed in Chrome 115+ and have become the single most impactful web animation feature in years. They allow animations to run <strong className="text-text-primary">off the main thread</strong>, tied directly to scroll position — no JavaScript needed.</P>
          <Callout type="tip">Two types of timelines: <strong>Scroll Progress Timeline</strong> (linked to scroll position) and <strong>View Progress Timeline</strong> (linked to viewport entry).</Callout>
          <Ul items={[
            <><strong className="text-text-primary">Parallax backgrounds</strong> — background images move slower than foreground content</>,
            <><strong className="text-text-primary">Image reveal animations</strong> — photos fade/scale/clip into view as you scroll</>,
            <><strong className="text-text-primary">Progress indicators</strong> — thin bar at top showing how far through a post you are</>,
            <><strong className="text-text-primary">Text reveal</strong> — headings and paragraphs animate in as they enter the viewport</>,
          ]} />
          <CodeBlock language="css" code={`/* Image fade-in as it enters viewport — pure CSS, no JS! */
@keyframes fade-in {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

.photo-entry {
  animation: fade-in linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 40%;
}

/* Reading progress bar */
.progress-bar {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 3px;
  background: var(--accent-gold);
  transform-origin: left;
  animation: grow-progress auto linear;
  animation-timeline: scroll();
}

@keyframes grow-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}`} />
          <P><strong className="text-text-primary">Browser support (Feb 2026):</strong> Chrome, Edge, Opera fully supported. Firefox support landed late 2025. Safari partial (polyfillable).</P>

          <SubSection title="View Transitions API — Seamless Page Changes" emoji="🔄" />
          <P>The View Transitions API is the game-changer for making a blog feel like a native app rather than a collection of separate pages.</P>
          <Ul items={[
            "Browser snapshots the old page state",
            "DOM updates while rendering is suppressed",
            "CSS-powered crossfade animation between old and new views",
            "Named elements can have individual transition animations",
          ]} />
          <CodeBlock language="css" code={`/* Opt in to cross-document transitions */
@view-transition {
  navigation: auto;
}

/* Give named elements their own transition */
.post-thumbnail {
  view-transition-name: hero-image;
}

/* Custom transition animation */
::view-transition-old(hero-image) {
  animation: shrink 0.4s ease-in both;
}
::view-transition-new(hero-image) {
  animation: grow 0.4s ease-out both;
}`} />
          <Callout type="info"><strong>For Katie&apos;s blog:</strong> When you click a post card, the thumbnail photo expands smoothly into the post&apos;s hero image. When you go back, the hero shrinks back into the thumbnail. This is the &quot;shared element transition&quot; effect that makes browsing feel <em>fluid</em>.</Callout>

          <SubSection title="Bento Grid Layouts" emoji="🧱" />
          <P>Bento grids (named after Japanese bento boxes) have exploded in 2025. Apple popularized this with their WWDC presentations — irregular grid cells of varying sizes that create visual hierarchy naturally.</P>
          <Ul items={[
            "Feature/latest post gets a 2×2 cell with a large hero image",
            "Older posts get 1×1 cells with square thumbnails",
            "Trip sections can span full-width rows",
            "Categories or dates can act as dividers",
          ]} />
          <CodeBlock language="css" code={`.posts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 280px;
  gap: 12px;
}

.post-card.featured {
  grid-column: span 2;
  grid-row: span 2;
}

.post-card.wide {
  grid-column: span 2;
}`} />

          <SubSection title="Typography Trends" emoji="🔤" />
          <P><strong className="text-text-primary">The Serif Revival</strong> is the defining typographic trend of 2025-2026:</P>
          <Ul items={[
            "Display serifs for headings (elegant, editorial, premium feel)",
            "Clean sans-serifs for body text (readability)",
            "Variable fonts for performance (one font file, infinite weights)",
            <>Large display type — headlines at 60-120px, sometimes overlapping images</>,
            <>Mixed weight contrast — ultra-thin headings with regular body, or ultra-bold with light body</>,
          ]} />

          <SubSection title="Glassmorphism Evolution" emoji="🎨" />
          <P><strong className="text-text-primary">What&apos;s current (2025-2026):</strong></P>
          <Ul items={[
            <><strong className="text-text-primary">Subtle frosted glass</strong> — backdrop-filter: blur(16px) with very low opacity backgrounds (5-15% white)</>,
            <><strong className="text-text-primary">Glass panels over photography</strong> — text panels that float over hero images</>,
            <><strong className="text-text-primary">Warm-tinted glass</strong> — not pure white/gray glass, but tinted with warm earth tones</>,
            <><strong className="text-text-primary">Thin borders</strong> — 1px border with ~10% white opacity</>,
          ]} />
          <Callout type="warn"><strong>What&apos;s dated:</strong> Heavy blur with high opacity, neon/fluorescent glassmorphism (2021-2022 era), multiple stacked glass cards, glass on solid color backgrounds.</Callout>
          <CodeBlock language="css" code={`/* Modern glassmorphism for nature photography */
.glass-panel {
  background: rgba(255, 248, 240, 0.08);
  backdrop-filter: blur(20px) saturate(1.5);
  -webkit-backdrop-filter: blur(20px) saturate(1.5);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

/* Dark mode warm glass */
.glass-panel-dark {
  background: rgba(30, 25, 20, 0.6);
  backdrop-filter: blur(24px) saturate(1.3);
  border: 1px solid rgba(255, 255, 255, 0.06);
}`} />

          <SubSection title="Aurora / Mesh Gradients" emoji="🌈" />
          <P>Aurora gradients (soft, organic, multi-color blends) remain popular but have evolved toward muted/earthy tones, used as section backgrounds behind photo grids, with animated gradients that shift subtly.</P>
          <CodeBlock language="css" code={`/* Earth-tone aurora gradient */
.section-bg {
  background: 
    radial-gradient(ellipse at 20% 50%, rgba(186, 153, 108, 0.3), transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(139, 168, 134, 0.25), transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(178, 132, 100, 0.2), transparent 55%),
    var(--bg-dark);
}`} />

          <SubSection title="Grain / Noise Texture Overlays" emoji="🔲" />
          <P>Film grain overlays add warmth and an analog, tangible quality to digital screens. For a photography blog, this connects beautifully with the analog/film photography aesthetic.</P>
          <CodeBlock language="css" code={`/* Subtle noise overlay */
.noise-overlay::before {
  content: '';
  position: fixed;
  inset: 0;
  background: url('/textures/noise.png');
  opacity: 0.03;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: overlay;
}`} />

          <SubSection title="Organic Shapes & Micro-Interactions" emoji="🌊" />
          <P>Rigid rectangular grids are giving way to asymmetric layouts, organic curves, blob backgrounds, and staggered masonry. Premium blogs in 2025-2026 use subtle micro-interactions that make the site feel <em>alive</em>:</P>
          <Ul items={[
            <><strong className="text-text-primary">Gentle zoom on hover</strong> — scale 1.02-1.05 (not the aggressive 1.1+ of past years)</>,
            <><strong className="text-text-primary">Text hover reveals</strong> — captions or metadata that slide in on hover</>,
            <><strong className="text-text-primary">Skeleton loaders</strong> — blurred placeholder → sharp image transition</>,
            <><strong className="text-text-primary">Magnetic buttons</strong> — nav elements that slightly attract toward the cursor</>,
          ]} />

          <SubSection title="Dark Mode with Warm Undertones" emoji="🌙" />
          <P>Cold, pure-black dark modes feel sterile for nature/travel content. The trend is <strong className="text-text-primary">warm dark mode</strong>:</P>
          <Ul items={[
            <>Background: deep warm browns/charcoals (#1a1714, #1e1b16) instead of pure black</>,
            <>Text: warm off-white (#f5f0e8) instead of pure white</>,
            <>Accents: warm golds, sage greens, terracotta — not blue/purple</>,
            <>Images: slightly boosted saturation in dark mode so they pop</>,
          ]} />

          {/* ═══════ SECTION 2: PHOTOGRAPHY ═══════ */}
          <SectionHeader emoji="📸" title="Photography-Focused Blog Examples & Analysis" id="photography" />

          <SubSection title="Premium vs. Amateur Photo Blogs" />
          <Table
            headers={["Premium", "Amateur"]}
            rows={[
              ["Full-bleed images, edge-to-edge", "Small images with large margins"],
              ["Consistent aspect ratios & cropping", "Random sizes, no visual rhythm"],
              ["2-4 images per visible section", "10+ images dumped in a row"],
              ["Text integrated with photos (overlays)", "Text and photos as separate blocks"],
              ["Lazy loading with blur-up placeholders", "Images pop in abruptly"],
              ["Intentional whitespace/breathing room", "Cramped layouts"],
              ["High-quality image optimization", "Unoptimized full-size JPEGs"],
              ["Consistent color grading", "Wildly different color temperatures"],
              ["Subtle scroll animations", "No animation or jarring animations"],
              ["Lightbox with keyboard navigation", "No lightbox or clunky lightbox"],
            ]}
          />

          <SubSection title="Handling 40-60+ Images Per Post" />
          <P>Katie&apos;s posts can have 40-60+ photos. Here&apos;s how the best sites handle this:</P>
          <Ul items={[
            <><strong className="text-text-primary">Curated sections with narrative text between</strong> — Group photos into story beats (5-8 per section) with descriptive text. The National Geographic approach.</>,
            <><strong className="text-text-primary">Hero → Supporting grid pattern</strong> — Open each section with one full-bleed hero, then 2-4 supporting images in a smaller grid.</>,
            <><strong className="text-text-primary">Progressive disclosure</strong> — Show curated selection (12-15 best) in main post, &quot;View all photos&quot; button expands to full gallery.</>,
            <><strong className="text-text-primary">Masonry gallery sections</strong> — Use masonry layout for dense sections, alternate with full-bleed singles for showstoppers.</>,
            <><strong className="text-text-primary">Lazy loading everything</strong> — Use blur-up placeholders (blurhash or LQIP) so layout doesn&apos;t jump.</>,
          ]} />

          <SubSection title="Gallery Layout Patterns" />
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: "Single Column (Full-bleed)", desc: "Best for hero shots, panoramas, dramatic landscapes. Width 100vw — max impact per photo." },
              { title: "Two-Column Stagger", desc: "Best for pairs that contrast or complement. Offset vertically for asymmetric appeal." },
              { title: "Masonry Grid", desc: "Best for gallery sections with mixed aspect ratios. 2-3 columns desktop, 1-2 mobile." },
              { title: "Lightbox Experience", desc: "Full-screen overlay with blur backdrop, swipe/arrow navigation, EXIF data display." },
            ].map((p) => (
              <div key={p.title} className="p-4 rounded-xl bg-bg-surface border border-border">
                <h4 className="font-semibold text-text-primary text-sm mb-2">{p.title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* ═══════ SECTION 3: NAVIGATION ═══════ */}
          <SectionHeader emoji="🔄" title="Seamless Post-to-Post Navigation" id="navigation" />

          <SubSection title="View Transitions API for Next.js" />
          <CodeBlock language="bash" code={`npm install next-view-transitions`} />
          <CodeBlock language="tsx" code={`// app/layout.tsx
import { ViewTransitions } from 'next-view-transitions'

export default function Layout({ children }) {
  return (
    <ViewTransitions>
      <html>
        <body>{children}</body>
      </html>
    </ViewTransitions>
  )
}

// Use <Link> from next-view-transitions for animated navigation
import { Link } from 'next-view-transitions'

<Link href={\`/posts/\${post.slug}\`}>
  <Image 
    src={post.thumbnail} 
    style={{ viewTransitionName: \`post-image-\${post.id}\` }}
  />
</Link>`} />

          <SubSection title="Shared Element Animations" />
          <P>For Katie&apos;s blog, the shared element pattern:</P>
          <Ul items={[
            <>Post listing page: Each card has a thumbnail with <code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">view-transition-name: post-hero-&#123;id&#125;</code></>,
            <>Post page: The hero image has the same <code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">view-transition-name: post-hero-&#123;id&#125;</code></>,
            "Browser automatically animates between positions — thumbnail morphs into full hero",
          ]} />

          <SubSection title="Timeline / Journey Navigation" />
          <P>Since Katie has two distinct road trips with chronological posts, a <strong className="text-text-primary">timeline navigation</strong> is perfect — horizontal timeline bar showing the route with clickable waypoints.</P>
          <CodeBlock language="tsx" code={`const tripStops = [
  { city: "Seattle", state: "WA", slug: "seattle-day-1", lat: 47.6, lng: -122.3 },
  { city: "Portland", state: "OR", slug: "portland-vibes", lat: 45.5, lng: -122.7 },
  // ... etc
]`} />

          <SubSection title="Map-Based Navigation" />
          <P>An interactive map showing the route with clickable pins — Mapbox GL JS or react-map-gl. Draw the road trip route as a line, each post location as a pin. Could be a persistent sidebar element or a dedicated &quot;Explore&quot; page.</P>

          <SubSection title='Bottom-of-Post "Next Story" Teasers' />
          <Ul items={[
            "Large hero image from the next post, full-bleed",
            "Post title overlaid on the image",
            "\"Continue the journey →\" CTA",
            "Subtle parallax as you scroll into it",
          ]} />

          <SubSection title="Story Mode Concept" />
          <P>Instagram Stories-inspired browsing: tap/swipe between posts, each shown as a vertical scroll of photos, progress bar at top, full-screen immersive, no navigation chrome. Perfect for mobile.</P>

          {/* ═══════ SECTION 4: NATURE ═══════ */}
          <SectionHeader emoji="🌿" title="Nature / Ethereal Design Elements" id="nature" />

          <SubSection title="Nature-Inspired UI Patterns" />
          <Ul items={[
            "Organic dividers instead of straight lines (wave SVGs at ~15% opacity)",
            "Small botanical illustrations as section markers",
            "Vine-like scroll progress indicators",
            "Leaf-shaped image masks for portrait photos",
            "Mountain silhouette footer",
          ]} />

          <SubSection title="Sunlight / Sparkle Effects" emoji="✨" />
          <P>CSS particle effects for floating dust motes and light leak overlays:</P>
          <CodeBlock language="css" code={`/* Floating dust motes / light particles */
@keyframes float-particle {
  0% { transform: translate(0, 0) scale(0); opacity: 0; }
  20% { opacity: 0.6; transform: scale(1); }
  80% { opacity: 0.4; }
  100% { transform: translate(100px, -200px) scale(0.5); opacity: 0; }
}

.sparkle {
  position: absolute;
  width: 3px; height: 3px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 223, 150, 0.8), transparent);
  animation: float-particle 6s ease-in-out infinite;
}

/* Light leak overlay */
.light-leak {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 80% 20%,
    rgba(255, 200, 100, 0.15),
    transparent 60%
  );
  pointer-events: none;
  mix-blend-mode: screen;
}`} />

          <SubSection title="Bokeh Effect (CSS Only)" />
          <CodeBlock language="css" code={`.bokeh-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(255, 200, 100, 0.12) 0%, transparent 30%),
    radial-gradient(circle at 70% 60%, rgba(200, 230, 180, 0.1) 0%, transparent 25%),
    radial-gradient(circle at 40% 80%, rgba(255, 180, 120, 0.08) 0%, transparent 35%),
    radial-gradient(circle at 85% 20%, rgba(255, 220, 160, 0.1) 0%, transparent 20%);
  pointer-events: none;
}`} />

          <SubSection title="Glassmorphism Over Nature Photography" />
          <P><strong className="text-text-primary">What works beautifully:</strong></P>
          <Ul items={[
            "Glass text panel over a landscape hero → text legible, photo still visible",
            "Glass navigation bar over scrolling photo content",
            "Very low opacity (5-12% white) and high blur (16-24px)",
          ]} />
          <Callout type="warn"><strong>Don&apos;t overdo:</strong> Glass everywhere dilutes the effect. Use for 1-2 key UI elements. Avoid glass over already-blurry or dark photos.</Callout>
          <CodeBlock language="css" code={`/* Glass panel floating over nature photography */
.glass-caption {
  background: rgba(255, 252, 245, 0.07);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 24px 32px;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}`} />

          <SubSection title="Parallax Depth" />
          <CodeBlock language="tsx" code={`// Using Motion (Framer Motion) for parallax
import { motion, useScroll, useTransform } from 'motion/react'

function ParallaxImage({ src }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.img src={src} style={{ y }} className="scale-110" />
    </div>
  )
}`} />

          <SubSection title="Golden Hour Color Grading on UI" />
          <CodeBlock language="css" code={`/* Apply golden hour warmth to images */
.golden-hour {
  filter: sepia(0.1) saturate(1.15) brightness(1.02) hue-rotate(-5deg);
}

/* Golden hour gradient overlay */
.golden-overlay {
  background: linear-gradient(
    to bottom,
    rgba(255, 200, 100, 0.05),
    rgba(255, 150, 80, 0.08)
  );
  mix-blend-mode: overlay;
}`} />

          {/* ═══════ SECTION 5: MOBILE ═══════ */}
          <SectionHeader emoji="📱" title="Mobile-First Blog Patterns" id="mobile" />

          <SubSection title="Thumb-Friendly Navigation" />
          <Ul items={[
            <><strong className="text-text-primary">Bottom navigation bar</strong> on mobile (instead of top hamburger menu)</>,
            <><strong className="text-text-primary">Large touch targets</strong> — minimum 48px × 48px</>,
            <><strong className="text-text-primary">Swipe gestures</strong> — swipe left/right to navigate between posts</>,
            <><strong className="text-text-primary">Floating action button</strong> for share/bookmark</>,
          ]} />

          <SubSection title="Image-First Mobile Layouts" />
          <Ul items={[
            "Full-width images (edge-to-edge, no padding)",
            "Minimal UI chrome — hide navigation while scrolling down, show on scroll up",
            "Stack photos vertically with minimal text between",
            "Image captions below photos in smaller, lighter text",
            "\"Tap to view full screen\" for important photos",
          ]} />

          <SubSection title="Floating / Sticky Navigation" />
          <CodeBlock language="css" code={`/* Hide nav on scroll down, show on scroll up */
.nav {
  position: sticky;
  top: 0;
  transition: transform 0.3s ease;
}

.nav.hidden {
  transform: translateY(-100%);
}`} />

          <SubSection title="Performance — The Non-Negotiable" />
          <P>For 3,235 photos, performance is critical:</P>
          <Ul items={[
            <><strong className="text-text-primary">Lazy loading</strong> — loading=&quot;lazy&quot; on all images below the fold</>,
            <><strong className="text-text-primary">Progressive images / blur-up</strong> — BlurHash or LQIP for every image at build time</>,
            <><strong className="text-text-primary">Responsive images</strong> — srcset with multiple sizes (320w, 640w, 1024w, 1920w)</>,
            <><strong className="text-text-primary">Modern formats</strong> — WebP with JPEG fallback (next/image does this automatically)</>,
            <><strong className="text-text-primary">Image CDN</strong> — Vercel Image Optimization built-in, or Cloudinary for advanced transforms</>,
            <><strong className="text-text-primary">Virtual scrolling</strong> — @tanstack/react-virtual for 73-post listings</>,
          ]} />

          <SubSection title="Touch-Optimized Lightboxes" />
          <Ul items={[
            <><strong className="text-text-primary">yet-another-react-lightbox</strong> — modern, accessible, swipe-friendly</>,
            <><strong className="text-text-primary">photoswipe</strong> — the gold standard, very performant</>,
            <><strong className="text-text-primary">react-photo-album</strong> — responsive gallery + lightbox combo</>,
          ]} />

          {/* ═══════ SECTION 6: TECHNICAL ═══════ */}
          <SectionHeader emoji="⚙️" title="Technical Implementation Guide" id="technical" />

          <SubSection title="Next.js 14/15 Features for Blog Sites" />
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: "App Router", desc: "File-based routing, Server Components by default (SEO + perf), layout nesting, loading/error states." },
              { title: "ISR", desc: "Pre-render 73 posts at build time. Revalidate on-demand when content changes." },
              { title: "Streaming", desc: "Stream heavy photo sections while above-the-fold loads immediately via <Suspense>." },
              { title: "Metadata API", desc: "Dynamic OG images for each post (auto-generated from hero photo). Full SEO metadata per page." },
            ].map((p) => (
              <div key={p.title} className="p-4 rounded-xl bg-bg-surface border border-border">
                <h4 className="font-semibold text-accent text-sm mb-2">{p.title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <SubSection title="Motion (Framer Motion) — The Animation Engine" />
          <CodeBlock language="tsx" code={`// Scroll-triggered animations
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6, ease: "easeOut" }}
>
  <Image src={photo} />
</motion.div>

// Scroll-linked parallax
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ["start end", "end start"]
})
const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"])
const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

// Image reveal with clip-path
const clipPath = useTransform(
  scrollYProgress,
  [0, 1],
  ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]
)

// Layout animations for filtering/sorting posts
<motion.div layout layoutId={post.id}>
  <PostCard post={post} />
</motion.div>`} />

          <SubSection title="CSS Scroll-Driven vs. Motion vs. GSAP" />
          <Table
            headers={["Feature", "CSS Scroll-Driven", "Motion (Framer)", "GSAP + ScrollTrigger"]}
            rows={[
              ["Performance", "⭐⭐⭐ Off main thread", "⭐⭐ Main thread", "⭐⭐ Main thread"],
              ["Ease of use", "⭐⭐ CSS-only", "⭐⭐⭐ React-native", "⭐⭐ Imperative API"],
              ["Browser support", "Chrome/Edge/FF ✅ Safari partial", "All browsers ✅", "All browsers ✅"],
              ["Complex sequences", "Limited", "⭐⭐⭐ Excellent", "⭐⭐⭐ Excellent"],
              ["React integration", "N/A (pure CSS)", "⭐⭐⭐ Built for React", "⭐⭐ Needs ref wiring"],
              ["Bundle size", "0KB (native CSS)", "~30KB", "~40KB"],
            ]}
          />
          <Callout type="tip"><strong>Recommendation:</strong> Use CSS Scroll-Driven Animations for simple effects (fade-in, parallax, progress bar) and Motion for complex interactive animations (layout transitions, shared elements, gestures). Skip GSAP unless needed for specific timeline/scrubbing.</Callout>

          <SubSection title="next/image Optimization for 3,235 Photos" />
          <CodeBlock language="tsx" code={`import Image from 'next/image'

// For blog post hero images
<Image
  src={post.heroImage}
  alt={post.heroAlt}
  fill                          // fill parent container
  priority                      // eager load above-fold heroes
  sizes="100vw"                 // full viewport width
  placeholder="blur"            // blur-up effect
  blurDataURL={post.blurHash}   // pre-generated at build time
  quality={85}
/>

// For gallery grid images
<Image
  src={photo.url}
  alt={photo.caption}
  width={photo.width}
  height={photo.height}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  placeholder="blur"
  blurDataURL={photo.blurHash}
  loading="lazy"
  quality={80}
/>`} />

          <CodeBlock language="javascript" code={`// next.config.js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  }
}`} />

          <SubSection title="BlurHash / LQIP Generation" />
          <CodeBlock language="tsx" code={`// Option 1: Plaiceholder (recommended for Next.js)
import { getPlaiceholder } from 'plaiceholder'

async function getBlurData(imageUrl: string) {
  const buffer = await fetch(imageUrl).then(r => r.arrayBuffer())
  const { base64, css } = await getPlaiceholder(Buffer.from(buffer))
  return { blurDataURL: base64, css }
}

// Option 2: BlurHash — generate at build time, render with react-blurhash`} />

          <SubSection title="Masonry Layout Options" />
          <CodeBlock language="tsx" code={`// react-masonry-css — Simple, CSS-based masonry
import Masonry from 'react-masonry-css'

<Masonry
  breakpointCols={{ default: 3, 768: 2, 480: 1 }}
  className="masonry-grid"
  columnClassName="masonry-column"
>
  {photos.map(photo => <PhotoCard key={photo.id} photo={photo} />)}
</Masonry>

// CSS native masonry (2026):
// .gallery {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   grid-template-rows: masonry;
//   gap: 12px;
// }`} />

          <SubSection title="Image CDN Comparison" />
          <Table
            headers={["CDN", "Pros", "Cons"]}
            rows={[
              ["Vercel Image Optimization", "Built-in with Next.js, zero config", "Limited transforms"],
              ["Cloudinary", "Powerful transforms, AI cropping, face detection", "Cost at scale"],
              ["Imgix", "Fast, great quality, responsive helpers", "Cost"],
              ["Uploadcare", "Good UX for uploading, CDN included", "Less known"],
            ]}
          />
          <Callout type="tip"><strong>Start with Vercel Image Optimization</strong> (free). If you need advanced transforms, move to Cloudinary free tier (25K transforms/month).</Callout>

          {/* ═══════ SECTION 7: INSPIRATION ═══════ */}
          <SectionHeader emoji="✨" title="Inspiration Sites — 15 Sites" id="inspiration" />
          <P>Curated collection of the best travel, photography, and storytelling websites pushing the boundaries of web design.</P>
          <div className="grid gap-4 sm:grid-cols-2">
            {inspirationSites.map((site) => (
              <InspirationCard key={site.number} {...site} />
            ))}
          </div>

          {/* ═══════ SECTION 8: COLORS ═══════ */}
          <SectionHeader emoji="🎨" title="Color Palette Recommendations" id="colors" />

          <SubSection title='🌿 "Golden Hour in the Forest" — Primary Palette' />
          <PaletteGrid title="Light Mode" colors={lightPalette} />
          <PaletteGrid title="Dark Mode (Warm)" colors={darkPalette} />

          <SubSection title="Glassmorphism Colors" />
          <CodeBlock language="css" code={`:root {
  /* Light mode glass */
  --glass-bg: rgba(250, 246, 240, 0.08);
  --glass-border: rgba(255, 255, 255, 0.12);
  --glass-shadow: rgba(44, 36, 24, 0.08);
  
  /* Dark mode glass */
  --glass-bg-dark: rgba(26, 23, 20, 0.6);
  --glass-border-dark: rgba(255, 255, 255, 0.06);
  --glass-shadow-dark: rgba(0, 0, 0, 0.2);
}`} />

          <SubSection title="Gradient Accents" />
          <div className="space-y-4 mb-6">
            <div className="rounded-xl overflow-hidden">
              <div className="h-16" style={{ background: "linear-gradient(135deg, #C69C5D 0%, #B87D5E 50%, #9B6B5A 100%)" }} />
              <div className="bg-bg-surface border border-border border-t-0 p-3 text-xs text-text-secondary">Sunset Gradient — <code>#C69C5D → #B87D5E → #9B6B5A</code></div>
            </div>
            <div className="rounded-xl overflow-hidden">
              <div className="h-16" style={{ background: "linear-gradient(135deg, #7A9B76 0%, #5C8258 50%, #4A6B42 100%)" }} />
              <div className="bg-bg-surface border border-border border-t-0 p-3 text-xs text-text-secondary">Forest Gradient — <code>#7A9B76 → #5C8258 → #4A6B42</code></div>
            </div>
            <div className="rounded-xl overflow-hidden">
              <div className="h-24" style={{ background: "radial-gradient(ellipse at 20% 80%, rgba(198, 156, 93, 0.4), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(122, 155, 118, 0.35), transparent 45%), radial-gradient(ellipse at 50% 50%, rgba(184, 125, 94, 0.3), transparent 55%), #1a1714" }} />
              <div className="bg-bg-surface border border-border border-t-0 p-3 text-xs text-text-secondary">Golden Aurora — multi-stop radial gradient for hero sections</div>
            </div>
          </div>

          {/* ═══════ SECTION 9: TYPOGRAPHY ═══════ */}
          <SectionHeader emoji="🔤" title="Typography Pairing Recommendations" id="typography" />

          <div className="space-y-6 mb-8">
            {[
              {
                label: 'Option A: "Editorial Elegance" (Recommended)',
                heading: "Playfair Display",
                headingStyle: "font-[family-name:var(--font-playfair)]",
                body: "Inter / Plus Jakarta Sans",
                accent: "Caveat (handwritten for captions)",
                desc: "Elegant serif with high contrast headings, clean warm sans-serif body",
              },
              {
                label: 'Option B: "Modern Nature"',
                heading: "Cormorant Garamond",
                headingStyle: "font-serif italic",
                body: "Source Sans 3",
                accent: "Kalam (natural handwriting feel)",
                desc: "Refined, slightly ethereal serif with excellent readability body text",
              },
              {
                label: 'Option C: "Contemporary Clean"',
                heading: "DM Serif Display",
                headingStyle: "font-serif",
                body: "DM Sans",
                accent: "Architects Daughter (casual travel-journal)",
                desc: "Modern serif with character, geometric sans body with great x-height",
              },
            ].map((opt) => (
              <div key={opt.label} className="p-5 rounded-xl bg-bg-surface border border-border">
                <p className="text-xs text-accent uppercase tracking-widest mb-3 font-medium">{opt.label}</p>
                <p className={`text-2xl ${opt.headingStyle} text-text-primary mb-2`}>The Journey Begins Here</p>
                <p className="text-sm text-text-secondary mb-3">{opt.desc}</p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <span className="bg-bg-elevated px-2.5 py-1 rounded-lg text-text-muted">Heading: {opt.heading}</span>
                  <span className="bg-bg-elevated px-2.5 py-1 rounded-lg text-text-muted">Body: {opt.body}</span>
                  <span className="bg-bg-elevated px-2.5 py-1 rounded-lg text-text-muted">Accent: {opt.accent}</span>
                </div>
              </div>
            ))}
          </div>

          <SubSection title="Type Scale" />
          <CodeBlock language="css" code={`/* Type scale */
--font-display: 'Playfair Display', Georgia, serif;
--font-body: 'Inter', -apple-system, sans-serif;
--font-accent: 'Caveat', cursive;

/* Sizes */
--text-hero: clamp(3rem, 8vw, 7rem);      /* Post titles */
--text-h1: clamp(2rem, 5vw, 3.5rem);       /* Section headings */
--text-h2: clamp(1.5rem, 3vw, 2rem);       /* Subheadings */
--text-body: clamp(1rem, 1.5vw, 1.125rem); /* Body text */
--text-caption: 0.875rem;                    /* Photo captions */
--text-meta: 0.75rem;                        /* Dates, tags */`} />

          <SubSection title="Variable Font Option (Best Performance)" />
          <Callout type="tip"><strong>Fraunces</strong> (variable) — covers display to body weight range. Weight axis: 100-900, optical size axis: 9-144, &quot;Wonk&quot; axis for playful variations. Soft, organic feel perfect for nature content. One font file, unlimited variations.</Callout>

          {/* ═══════ SECTION 10: DESIGN SYSTEM ═══════ */}
          <SectionHeader emoji="🧱" title="Design System Recommendations" id="design-system" />

          <SubSection title="Core Component Library" />
          <Table
            headers={["Component", "Description"]}
            rows={[
              ["<HeroImage>", "Full-bleed hero with glassmorphism text overlay, blur-up loading"],
              ["<PhotoGallery>", "Masonry grid with lightbox, lazy loading, virtualized for large sets"],
              ["<PostCard>", "Bento-grid post preview with thumbnail, title, date, excerpt"],
              ["<GlassPanel>", "Reusable glassmorphism container"],
              ["<ParallaxImage>", "Image with scroll-driven parallax effect"],
              ["<ScrollReveal>", "Wrapper that animates children in on scroll"],
              ["<TripTimeline>", "Horizontal timeline navigation for road trip posts"],
              ["<TripMap>", "Interactive map with route and post pins"],
              ["<LightBox>", "Full-screen image viewer with swipe/keyboard navigation"],
              ["<ReadingProgress>", "Thin progress bar fixed to top"],
              ["<NextPostTeaser>", "Full-bleed \"continue reading\" section at bottom"],
              ["<FloatingNav>", "Sticky nav that hides on scroll down, appears on scroll up"],
              ["<ImageCaption>", "Styled caption for photos (location, date, description)"],
              ["<SectionDivider>", "Organic wave/leaf divider between content sections"],
              ["<SparkleOverlay>", "Ambient floating light particle effect"],
            ]}
          />

          <SubSection title="Animation Tokens" />
          <CodeBlock language="css" code={`/* Easing curves */
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);

/* Durations */
--duration-fast: 150ms;
--duration-normal: 300ms;
--duration-slow: 500ms;
--duration-dramatic: 800ms;

/* Scroll animation ranges */
--reveal-start: entry 0%;
--reveal-end: entry 35%;`} />

          <SubSection title="Spacing & Breakpoints" />
          <CodeBlock language="css" code={`/* Spacing scale */
--space-1: 4px;    --space-2: 8px;    --space-3: 12px;
--space-4: 16px;   --space-6: 24px;   --space-8: 32px;
--space-12: 48px;  --space-16: 64px;  --space-24: 96px;
--space-32: 128px;

/* Mobile-first breakpoints */
--bp-sm: 640px;    /* Large phones */
--bp-md: 768px;    /* Tablets */
--bp-lg: 1024px;   /* Laptops */
--bp-xl: 1280px;   /* Desktops */
--bp-2xl: 1536px;  /* Wide screens */`} />

          <SubSection title="Project Structure" />
          <CodeBlock language="text" code={`app/
├── layout.tsx               # Root layout with ViewTransitions, nav, footer
├── page.tsx                 # Home — hero + featured posts
├── trips/
│   ├── page.tsx             # All trips overview (with map)
│   ├── [trip]/
│   │   ├── page.tsx         # Trip overview (timeline + post grid)
│   │   └── [slug]/
│   │       └── page.tsx     # Individual post (hero + photo essay)
├── explore/
│   └── page.tsx             # Map-based exploration
├── about/
│   └── page.tsx             # About Katie
components/
├── ui/                      # Reusable UI (GlassPanel, ScrollReveal, etc.)
├── blog/                    # Blog-specific (PostCard, PhotoGallery, etc.)
├── navigation/              # Nav, Timeline, Map
├── effects/                 # SparkleOverlay, ParallaxImage, etc.
lib/
├── images.ts                # BlurHash generation, image optimization
├── posts.ts                 # Post data fetching
├── trips.ts                 # Trip route/map data
styles/
├── globals.css              # CSS custom properties, scroll animations
├── glass.css                # Glassmorphism utilities
├── animations.css           # Scroll-driven animation definitions`} />

          {/* ═══════ SECTION 11: FEATURES ═══════ */}
          <SectionHeader emoji="📋" title="Prioritized Feature List" id="features" />

          <SubSection title="🔴 Must-Have (Phase 1 — Core Experience)" />
          <div className="space-y-2 mb-8">
            {[
              "Full-bleed hero images on every post with blur-up placeholder loading",
              "Responsive image optimization via next/image (WebP/AVIF, srcset, lazy loading)",
              "View Transitions between post listing and individual posts (thumbnail → hero morph)",
              "Scroll-triggered image reveals — photos fade/slide in as you scroll",
              "Glassmorphism text panels over hero images",
              "Warm earth tone color palette with dark mode",
              "Serif + Sans typography pairing (Playfair Display + Inter)",
              "Post listing with bento grid layout",
              "Mobile-first responsive design — full-width images, hidden nav on scroll",
              "Reading progress bar (CSS scroll-driven animation)",
              "Next post teaser at bottom of each post with preview image",
              "Lightbox for full-screen photo viewing with swipe",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-bg-surface border border-red-900/20">
                <span className="text-red-400 font-mono text-xs mt-0.5 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </div>
            ))}
          </div>

          <SubSection title="🟡 Should-Have (Phase 2 — Delight Features)" />
          <div className="space-y-2 mb-8">
            {[
              "Trip timeline navigation — horizontal bar with route waypoints",
              "Masonry photo gallery layout for dense photo sections",
              "Parallax scrolling on key hero images and section backgrounds",
              "Floating/hiding navigation — hides on scroll down, shows on scroll up",
              "Grain/noise texture overlay — subtle film grain for warmth",
              "Photo captions with metadata — location, date, camera info",
              "Organized trip sections — West Coast 2016, East Coast 2019 as distinct journeys",
              "Keyboard navigation — arrow keys for lightbox and post browsing",
              "Share functionality — share individual photos or posts",
              "SEO optimization — dynamic OG images, structured data",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-bg-surface border border-yellow-900/20">
                <span className="text-yellow-400 font-mono text-xs mt-0.5 shrink-0">{String(i + 13).padStart(2, '0')}</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </div>
            ))}
          </div>

          <SubSection title="🟢 Nice-to-Have (Phase 3 — WOW Features)" />
          <div className="space-y-2 mb-8">
            {[
              "Interactive trip map — Mapbox with clickable route and post pins",
              "Story mode — Instagram-style swipe-through viewing",
              "Sunlight sparkle/dust particle effects — ambient floating particles",
              "Light leak overlays — subtle golden light leak on hero sections",
              "Bokeh background effects — CSS-only bokeh circles as decorative elements",
              "Horizontal scroll section — for panoramic photo sequences",
              "Organic section dividers — wave/leaf/mountain silhouette dividers",
              "Animated page load — elegant entrance animation on first visit",
              "Custom cursor — changes over interactive elements",
              "Golden hour color grading — warm filter on UI accents",
              "Video integration — embed trip videos with autoplay-on-scroll",
              "Audio ambient background — optional nature sounds toggle",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-bg-surface border border-green-900/20">
                <span className="text-green-400 font-mono text-xs mt-0.5 shrink-0">{String(i + 23).padStart(2, '0')}</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </div>
            ))}
          </div>

          {/* ═══════ QUICK REFERENCE ═══════ */}
          <div className="mt-16 p-6 rounded-2xl bg-bg-surface border border-border">
            <h3 className="text-xl font-semibold text-text-primary mb-4">📦 Quick-Reference: Key Libraries</h3>
            <CodeBlock language="bash" code={`# Core
npm install next-view-transitions    # View Transitions for Next.js
npm install motion                   # Animation library (formerly framer-motion)

# Images
npm install plaiceholder sharp       # BlurHash/LQIP generation
npm install react-photo-album        # Responsive photo grid
npm install yet-another-react-lightbox # Full-screen lightbox

# Layout
npm install react-masonry-css        # Masonry grid
npm install @tanstack/react-virtual  # Virtual scrolling for long lists

# Smooth scroll
npm install lenis                    # Premium smooth scrolling

# Map (Phase 3)
npm install react-map-gl mapbox-gl   # Interactive maps`} />
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-bg-surface border border-border">
            <h3 className="text-xl font-semibold text-text-primary mb-4">🔑 Key CSS Features to Use</h3>
            <Ul items={[
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">animation-timeline: scroll()</code> — scroll progress animations</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">animation-timeline: view()</code> — viewport entry animations</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">backdrop-filter: blur()</code> — glassmorphism</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">view-transition-name</code> — shared element transitions</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">grid-template-rows: masonry</code> — native masonry (Chrome 2026)</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">scroll-snap-type</code> — snap scrolling for story mode</>,
              <><code className="text-accent text-xs bg-bg-elevated px-1.5 py-0.5 rounded">@property</code> — animated CSS custom properties</>,
            ]} />
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-bg-surface border border-border mb-8">
            <h3 className="text-xl font-semibold text-text-primary mb-4">🔗 Key Resources</h3>
            <Ul items={[
              <><a href="https://developer.chrome.com/docs/css-ui/scroll-driven-animations" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Scroll-driven animations spec</a> — Chrome DevRel docs</>,
              <><a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">View Transitions API</a> — MDN reference</>,
              <><a href="https://motion.dev/docs/react-scroll-animations" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Motion docs</a> — React scroll animations</>,
              <><a href="https://gsap.com/docs/v3/Plugins/ScrollTrigger" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">GSAP ScrollTrigger</a> — Advanced timeline control</>,
              <><a href="https://plaiceholder.co" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Plaiceholder</a> — Image placeholder generation</>,
              <><a href="https://www.awwwards.com/websites/travel/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Awwwards Travel Sites</a> — Curated inspiration</>,
              <><a href="https://tympanus.net/codrops" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Codrops</a> — Scroll effects, WebGL, nature themes</>,
            ]} />
          </div>

          <footer className="mt-16 pt-8 border-t border-border text-center text-xs text-text-muted pb-8">
            <p className="italic">This research document is a living resource. Update as new trends and techniques emerge.</p>
            <p className="mt-2">Compiled February 2026 — Built for Katie &amp; Chad</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
