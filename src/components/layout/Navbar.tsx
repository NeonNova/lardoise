import Link from "next/link";

const NAV_LINKS = [
  { href: "/curriculum", label: "Curriculum" },
  { href: "/recipes", label: "Recipes" },
  { href: "/techniques", label: "Techniques" },
  { href: "/progress", label: "Progress" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="w-full border-b border-ink/10 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl italic tracking-wide text-ink hover:text-accent transition-colors"
        >
          L&apos;Ardoise
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-body text-sm tracking-widest uppercase text-muted hover:text-ink transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
