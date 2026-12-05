import { Briefcase, CalendarDays, Users, Zap } from "lucide-react";

const stats = [
  {
    label: "Builders in the guild",
    value: "1.2k+",
    hint: "Active member profiles",
    icon: Users,
  },
  {
    label: "Opportunities shared",
    value: "340+",
    hint: "Jobs, gigs, and tasks",
    icon: Briefcase,
  },
  {
    label: "Guild events",
    value: "48",
    hint: "Meetups and sessions",
    icon: CalendarDays,
  },
  {
    label: "Tasks completed",
    value: "2.8k",
    hint: "Verified contributions",
    icon: Zap,
  },
];

export function StatsSection() {
  return (
    <section
      aria-label="Guild momentum"
      className="border-y border-white/10 bg-white/[0.02]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div
            key={label}
            className="bg-[#090b10] px-5 py-10 sm:px-8 sm:py-12"
          >
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/10 text-amber-300">
              <Icon className="size-4" aria-hidden="true" />
            </div>
            <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {value}
            </p>
            <p className="mt-2 text-sm font-medium text-white/80">{label}</p>
            <p className="mt-1 text-xs text-white/40">{hint}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;
