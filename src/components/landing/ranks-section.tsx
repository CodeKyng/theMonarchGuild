const ranks = [
  {
    name: "Rookie",
    blurb: "Show up. Ship something. Learn the ropes.",
    accent: "from-zinc-500/20 to-transparent",
    ring: "border-white/15",
  },
  {
    name: "Adventurer",
    blurb: "Explore tasks, events, and new collaborations.",
    accent: "from-sky-500/20 to-transparent",
    ring: "border-sky-300/25",
  },
  {
    name: "Elder",
    blurb: "Lead threads, mentor, and shape culture.",
    accent: "from-violet-500/20 to-transparent",
    ring: "border-violet-300/25",
  },
  {
    name: "Monarch",
    blurb: "Build the guild. Set the standard.",
    accent: "from-amber-400/25 to-transparent",
    ring: "border-amber-300/40",
  },
];

export function RanksSection() {
  return (
    <section
      id="ranks"
      aria-labelledby="ranks-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
            Climb the ranks
          </p>
          <h2
            id="ranks-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            No one crowns you. You build it.
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
            Rookie today. Monarch when the work shows. Rank follows contribution.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ranks.map(({ name, blurb, accent, ring }) => (
            <div
              key={name}
              className={`relative overflow-hidden rounded-2xl border ${ring} bg-gradient-to-b ${accent} p-6`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
                Rank
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{name}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RanksSection;
