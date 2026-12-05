import { ArrowRight, Code2, PenLine, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

const cards = [
  {
    title: "Dev & protocol work",
    body: "Contracts, frontends, tooling — tasks posted by the guild and partners.",
    icon: Code2,
  },
  {
    title: "Content & community",
    body: "Write, moderate, host sessions. Turn presence into reputation.",
    icon: PenLine,
  },
  {
    title: "Open opportunities",
    body: "Jobs and gigs surface when members and staff share them. Stay ready.",
    icon: Sparkles,
  },
];

export function OpportunitiesSection() {
  return (
    <section
      id="opportunities"
      aria-labelledby="opportunities-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
              Work that counts
            </p>
            <h2
              id="opportunities-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Opportunities inside the guild
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/55 sm:text-base">
              Tasks, gigs, and roles shared by the community — gated when it
              matters, open when it helps.
            </p>
          </div>
          <Link
            to="/signup"
            className={buttonVariants({
              variant: "outline",
              className:
                "w-fit border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white",
            })}
          >
            Join to unlock <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map(({ title, body, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-amber-400/5 to-transparent p-6 sm:p-7"
            >
              <Icon className="size-5 text-amber-300" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OpportunitiesSection;
