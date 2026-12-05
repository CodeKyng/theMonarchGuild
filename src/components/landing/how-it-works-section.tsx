import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

const steps = [
  {
    step: "01",
    title: "Create your profile",
    body: "Sign up, add your skills, and optionally link a wallet. Your portfolio becomes your ticket.",
  },
  {
    step: "02",
    title: "Explore & contribute",
    body: "Join events, take tasks, share knowledge, and follow other members in the guild.",
  },
  {
    step: "03",
    title: "Earn & level up",
    body: "Ship verified work, climb ranks from Rookie to Monarch, and unlock better opportunities.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
              Simple path
            </p>
            <h2
              id="how-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              How the guild works
            </h2>
          </div>
          <Link
            to="/signup"
            className={buttonVariants({
              className:
                "w-fit bg-amber-400 text-black hover:bg-amber-300",
            })}
          >
            Start as a Rookie <ArrowRight className="size-4" />
          </Link>
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map(({ step, title, body }) => (
            <li
              key={step}
              className="relative rounded-2xl border border-white/10 bg-[#0c0e14] p-6 sm:p-8"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-amber-300/80">
                {step}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorksSection;
