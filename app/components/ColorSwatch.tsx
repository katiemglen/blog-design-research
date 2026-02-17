"use client";

interface SwatchProps {
  name: string;
  hex: string;
  usage: string;
}

export function ColorSwatch({ name, hex, usage }: SwatchProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-surface border border-border group hover:border-border-light transition-colors">
      <div
        className="w-12 h-12 rounded-lg shrink-0 border border-white/10 shadow-inner"
        style={{ backgroundColor: hex }}
      />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-text-primary font-medium text-sm">{name}</span>
          <code className="text-xs text-text-muted font-mono bg-bg-elevated px-1.5 py-0.5 rounded">{hex}</code>
        </div>
        <p className="text-xs text-text-secondary mt-0.5 truncate">{usage}</p>
      </div>
    </div>
  );
}

export function PaletteGrid({ title, colors }: { title: string; colors: SwatchProps[] }) {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-semibold text-text-primary mb-4">{title}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {colors.map((c) => (
          <ColorSwatch key={c.hex} {...c} />
        ))}
      </div>
    </div>
  );
}
