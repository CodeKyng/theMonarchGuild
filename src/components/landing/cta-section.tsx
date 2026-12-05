import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-amber-200/15 bg-gradient-to-br from-amber-400/15 via-white/[0.04] to-transparent px-6 py-14 sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-amber-400/20 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
            Est. 2026
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your next Web3 connection could change everything.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base">
            Join The Monarch Guild to meet fellow builders, share your skills,
            and grow alongside the community.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/signup"
              className={buttonVariants({
                className:
                  "bg-amber-400 text-black hover:bg-amber-300",
              })}
            >
              Join the community <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/login"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white",
              })}
            >
              Member login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
