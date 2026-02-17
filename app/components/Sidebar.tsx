"use client";
import { useState, useEffect } from "react";

const sections = [
  { id: "trends", label: "Design Trends", emoji: "🖼️" },
  { id: "photography", label: "Photography Focus", emoji: "📸" },
  { id: "navigation", label: "Post Navigation", emoji: "🔄" },
  { id: "nature", label: "Nature Elements", emoji: "🌿" },
  { id: "mobile", label: "Mobile Patterns", emoji: "📱" },
  { id: "technical", label: "Technical Guide", emoji: "⚙️" },
  { id: "inspiration", label: "Inspiration Sites", emoji: "✨" },
  { id: "colors", label: "Color Palettes", emoji: "🎨" },
  { id: "typography", label: "Typography", emoji: "🔤" },
  { id: "design-system", label: "Design System", emoji: "🧱" },
  { id: "features", label: "Feature List", emoji: "📋" },
];

export default function Sidebar() {
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const nav = (
    <nav className="space-y-1">
      {sections.map(({ id, label, emoji }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
            active === id
              ? "bg-accent/10 text-accent border-l-2 border-accent"
              : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
          }`}
        >
          <span className="text-base">{emoji}</span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 w-64 h-screen overflow-y-auto border-r border-border bg-bg/80 backdrop-blur-xl z-40 p-6 pt-24">
        <div className="mb-6">
          <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-1">Research Document</p>
          <h2 className="text-sm font-semibold text-text-primary">Blog Design Trends 2025-2026</h2>
        </div>
        {nav}
      </aside>

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-accent text-bg flex items-center justify-center shadow-lg shadow-accent/20 cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-bg border-r border-border p-6 pt-8 overflow-y-auto">
            <div className="mb-6">
              <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-1">Research Document</p>
              <h2 className="text-sm font-semibold text-text-primary">Blog Design Trends 2025-2026</h2>
            </div>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
