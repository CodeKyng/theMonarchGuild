import {
  BookOpen,
  Compass,
  MessageSquare,
  Shield,
  Trophy,
  Wallet,
} from "lucide-react";

const features = [
  {
    title: "Portfolio as your ticket",
    description:
      "Show your work, skills, and rank. Profiles are how opportunities find you.",
    icon: Compass,
  },
  {
    title: "Gated tasks & gigs",
    description:
      "Take on verified work, ship, and earn. Staff reviews keep quality high.",
    icon: Trophy,
  },
  {
    title: "Learning hub",
    description:
      "Curated resources so Rookies level up and Elders stay sharp.",
    icon: BookOpen,
  },
  {
    title: "Wallet-linked identity",
    description:
      "Connect with thirdweb. On-chain presence meets guild reputation.",
    icon: Wallet,
  },
  {
    title: "Community threads",
    description:
      "Follow members, post, and DM builders who are actually shipping.",
    icon: MessageSquare,
  },
  {
    title: "Role-based trust",
    description:
      "Member, Staff, and Admin surfaces — with rules that back the product.",
    icon: Shield,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
            Built for builders
          </p>
          <h2
            id="features-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Everything you need to grow in Web3
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
            From first contribution to Monarch rank — one guild, clear paths,
            real outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-amber-300/30 hover:bg-white/[0.05] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-amber-400/5 blur-2xl transition group-hover:bg-amber-400/10"
              />
              <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-300">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
