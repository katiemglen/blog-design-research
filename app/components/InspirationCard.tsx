"use client";

interface Props {
  number: number;
  name: string;
  url: string;
  award?: string;
  description: string;
  techniques: string[];
  technologies?: string[];
}

export default function InspirationCard({ number, name, url, award, description, techniques, technologies }: Props) {
  return (
    <div className="group relative rounded-2xl border border-border bg-bg-surface overflow-hidden hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent-rose to-accent-green opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-[family-name:var(--font-playfair)] text-accent font-bold">{String(number).padStart(2, '0')}</span>
            <div>
              <h4 className="text-lg font-semibold text-text-primary">{name}</h4>
              {award && <span className="text-xs text-accent-rose bg-accent-rose/10 px-2 py-0.5 rounded-full">{award}</span>}
            </div>
          </div>
          <a href={`https://${url}`} target="_blank" rel="noopener noreferrer" className="text-xs text-text-muted hover:text-accent transition-colors shrink-0 ml-2">
            ↗ {url}
          </a>
        </div>
        <p className="text-text-secondary text-sm mb-4 leading-relaxed">{description}</p>
        <div>
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Techniques to Borrow</p>
          <div className="flex flex-wrap gap-1.5">
            {techniques.map((t) => (
              <span key={t} className="text-xs bg-bg-elevated text-text-secondary px-2.5 py-1 rounded-lg border border-border">{t}</span>
            ))}
          </div>
        </div>
        {technologies && technologies.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Tech</p>
            <div className="flex flex-wrap gap-1.5">
              {technologies.map((t) => (
                <span key={t} className="text-xs bg-accent-green/10 text-accent-green px-2.5 py-1 rounded-lg">{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
