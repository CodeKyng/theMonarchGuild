import { Link } from "react-router-dom";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "#guild" },
  { label: "Events", href: "#events" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "Sign up", href: "/signup" },
  { label: "Login", href: "/login" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-heading text-lg font-extrabold tracking-tight text-white">
            The Monarch Guild
          </p>
          <p className="mt-2 max-w-xs text-sm text-white/45">
            Connect. Contribute. Grow. An anime-inspired guild for Web3 builders.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55"
        >
          {links.map(({ label, href }) =>
            href.startsWith("#") ? (
              <a key={label} href={href} className="transition hover:text-amber-200">
                {label}
              </a>
            ) : (
              <Link key={label} to={href} className="transition hover:text-amber-200">
                {label}
              </Link>
            ),
          )}
        </nav>
      </div>
      <p className="mx-auto mt-10 w-full max-w-7xl text-center text-xs text-white/35 sm:text-left">
        © 2026 The Monarch Guild. All rights reserved.
      </p>
    </footer>
  );
}

export default SiteFooter;
