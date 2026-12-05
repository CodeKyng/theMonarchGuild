const quotes = [
  {
    quote:
      "Finally a Web3 space that feels alive — not another dead Discord. I found my first paid task in week two.",
    name: "Amina K.",
    role: "Adventurer · Frontend",
  },
  {
    quote:
      "Portfolio as ticket is real. Recruiters in the guild actually look at what you shipped.",
    name: "David O.",
    role: "Elder · Smart contracts",
  },
  {
    quote:
      "Events, learning hub, and ranks give structure without killing the grind. GM if you're building.",
    name: "Chioma E.",
    role: "Rookie · Product",
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="voices-heading"
      className="border-y border-white/10 bg-white/[0.02] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
            From the floor
          </p>
          <h2
            id="voices-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Voices from the guild
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {quotes.map(({ quote, name, role }) => (
            <figure
              key={name}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0e14] p-6 sm:p-7"
            >
              <blockquote className="text-sm leading-7 text-white/75 sm:text-base">
                “{quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white">{name}</p>
                <p className="mt-1 text-xs text-white/45">{role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
