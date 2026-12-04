"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Landmark, Tag, UserRound } from "lucide-react";

const items = [
  { href: "/", label: "Walks", icon: Compass, match: (path: string) => path === "/" || path === "/walks" },
  { href: "/tour/icheri-sheher", label: "Tour", icon: Landmark, match: (path: string) => path.startsWith("/tour/") },
  { href: "/about", label: "Guide", icon: UserRound, match: (path: string) => path.startsWith("/about") },
  { href: "/offers", label: "Offers", icon: Tag, match: (path: string) => path.startsWith("/offers") },
];

export function SiteNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-black/[0.06] bg-white/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_16px_rgba(23,28,36,0.08)] backdrop-blur-xl md:inset-x-auto md:bottom-5 md:left-1/2 md:w-[min(42rem,calc(100%-3rem))] md:-translate-x-1/2 md:rounded-full md:border md:border-black/[0.08] md:px-4 md:pb-0 md:shadow-lg"
    >
      <div className="mx-auto flex h-16 max-w-xl items-center justify-around px-2 md:h-[4.5rem] md:max-w-none md:justify-center md:gap-8">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 min-w-16 flex-col items-center justify-center gap-1 rounded-xl px-2 text-[0.7rem] font-semibold transition-colors md:min-w-24 md:flex-row md:gap-2 md:rounded-full md:px-4 md:text-sm ${
                active ? "text-primary" : "text-[#535c6c] hover:text-primary"
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
