import { ArrowRight, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import EventCard from "@/components/event-card";
import HeroSection from "@/components/layout/HeroSection";
import ScrollToTop from "@/components/ScrollToTop";
import { buttonVariants } from "@/components/ui/button";
import Bento1 from "@/components/watermelon/bento-01";
import { MinimalCarousel } from "@/components/minimal-carousel";
import { Faq1 } from "@/components/ui/faq-1";
import StatsSection from "@/components/landing/stats-section";
import FeaturesSection from "@/components/landing/features-section";
import HowItWorksSection from "@/components/landing/how-it-works-section";
import RanksSection from "@/components/landing/ranks-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import MarqueeSection from "@/components/landing/marquee-section";
import OpportunitiesSection from "@/components/landing/opportunities-section";
import CtaSection from "@/components/landing/cta-section";
import SiteFooter from "@/components/landing/site-footer";

function Dashboard() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#090b10] text-white">
      <HeroSection />

      <main>
        <MarqueeSection />

        <section
          id="guild"
          className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1fr_auto] md:items-end lg:px-8 lg:py-24"
        >
          <div className="max-w-3xl">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
              <UsersRound className="size-4" aria-hidden="true" />
              The Monarch Guild
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Web3 moves forward when we grow together.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
              Meet people building in Web3, exchange what you know, and find
              your next opportunity to learn, contribute, and earn.
            </p>
          </div>
          <Link
            to="/signup"
            className={buttonVariants({
              className: "w-fit bg-amber-400 text-black hover:bg-amber-300",
            })}
          >
            Join the guild <ArrowRight className="size-4" />
          </Link>
        </section>

        <StatsSection />

        <FeaturesSection />

        <section
          id="events"
          aria-labelledby="events-heading"
          className="border-y border-white/10 bg-white/[0.025]"
        >
          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
                  Learn, connect, move forward
                </p>
                <h2
                  id="events-heading"
                  className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                >
                  Guild events and meetups
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-white/55 sm:text-right">
                Find the dates, locations, and details for events shared by the
                guild. New events appear here when they are announced.
              </p>
            </div>
            <EventCard />
          </div>
        </section>

        <HowItWorksSection />

        <Bento1 />

        <RanksSection />

        <MinimalCarousel />

        <OpportunitiesSection />

        <TestimonialsSection />

        <Faq1 />

        <CtaSection />
      </main>

      <SiteFooter />

      <ScrollToTop />
    </div>
  );
}

export default Dashboard;
