"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { FontSizeToggle } from "./font-size-toggle";
import { langLabels, type Lang } from "@/lib/i18n";

const NAV_ITEMS = [
  { href: "/", key: "nav_home" as const },
  { href: "/quiz", key: "nav_quiz" as const },
  { href: "/hierarchy", key: "nav_hierarchy" as const },
  { href: "/journey", key: "nav_journey" as const },
  { href: "/forms", key: "nav_forms" as const },
];

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" aria-label="Democracy Dost  Home">
          <Image
            src="/flag.svg"
            alt=""
            width={36}
            height={24}
            className="brand__flag"
            priority
          />
          <span className="brand__name">Democracy Dost</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`site-nav__link ${isActive ? "site-nav__link--active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {t[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="site-header__controls">
          <FontSizeToggle />
          <select
            className="lang-switch"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            aria-label="Select language"
          >
            {(Object.keys(langLabels) as Lang[]).map((code) => (
              <option key={code} value={code}>
                {langLabels[code]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
