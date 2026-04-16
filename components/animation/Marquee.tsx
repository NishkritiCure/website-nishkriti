"use client";

export function Marquee({
  items,
  className = "",
  speed = 30,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6 text-sm font-mono uppercase tracking-[0.2em] text-ink-muted"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-spring/40" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
