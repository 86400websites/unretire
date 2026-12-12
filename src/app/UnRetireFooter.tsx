import { createLucideIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import BackToTop from "./BackToTop";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "The Book", href: "/book" },
      { label: "Learn", href: "/learn" },
      { label: "Practice", href: "/practice" },
      { label: "Stories", href: "/stories" },
      { label: "About Maher", href: "/about" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "The 5 Mindsets", href: "/practice#mindsets" },
      { label: "The 7 Practices", href: "/practice#practices" },
      { label: "14-Day Starter Plan", href: "/practice#tools" },
      { label: "Wheel of Life", href: "/assess" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Newsletter", href: "/newsletter" },
      { label: "Podcast", href: "/podcast" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

// Brand glyphs from the Lucide 0.468 icon set (Feather, MIT).
const Facebook = createLucideIcon("Facebook", [
  [
    "path",
    {
      d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
      key: "mark",
    },
  ],
]);
const Instagram = createLucideIcon("Instagram", [
  [
    "rect",
    { width: "20", height: "20", x: "2", y: "2", rx: "5", key: "frame" },
  ],
  [
    "path",
    { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "lens" },
  ],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "dot" }],
]);
const LinkedIn = createLucideIcon("LinkedIn", [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "letter-n",
    },
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "letter-i" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "dot" }],
]);

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61594126137612",
    Icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/86400.studio/",
    Icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/144532912/",
    Icon: LinkedIn,
  },
];

export default function UnRetireFooter() {
  return (
    <footer className="bg-[#232F3F] text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Image
              src="/assets/unretire/logo-on-dark.png"
              alt="(Un)Retire"
              width={150}
              height={54}
              className="h-7 w-auto mb-4"
            />
            <p className="text-[14px] leading-relaxed text-white/55 max-w-[280px] mb-3">
              Reboot. Don&apos;t Mute.
            </p>
            <p className="text-[14px] italic leading-relaxed text-white/45 max-w-[280px]">
              &ldquo;Aging is inevitable. Diminishing is optional.&rdquo;
            </p>
            <nav
              aria-label="86400 social media"
              className="mt-4 flex flex-wrap gap-2"
            >
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`86400 on ${name} (opens in a new tab)`}
                  className="text-white/70 hover:text-white focus-visible:outline-white inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/35 mb-4">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-white/55 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-white/55 hover:text-white transition-colors border border-white/15 rounded-full px-3.5 py-1.5"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M3 11l9-8 9 8M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10"
              />
            </svg>
            Home
          </Link>
          <BackToTop />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-7">
          <p className="text-[12px] text-white/35">
            © 2026 (Un)Retire · Maher Kaddoura
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-[12px] text-white/35 hover:text-white/70 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-[12px] text-white/35 hover:text-white/70 transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
