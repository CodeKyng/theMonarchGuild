const items = [
  "Build",
  "Earn",
  "Belong",
  "Ship",
  "Learn",
  "Connect",
  "Rank up",
  "Contribute",
  "Explore",
  "Lead",
];

export function MarqueeSection() {
  const row = [...items, ...items];

  return (
    <section
      aria-hidden="true"
      className="overflow-hidden border-y border-white/10 py-6"
    >
      <div className="flex animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap">
        {row.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="text-sm font-semibold uppercase tracking-[0.35em] text-white/25"
          >
            {label}
            <span className="ml-10 text-amber-300/40">◆</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

export default MarqueeSection;
