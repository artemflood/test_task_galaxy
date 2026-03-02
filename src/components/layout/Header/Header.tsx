import Link from "next/link";
import { useEffect, useState } from "react";

import type { NavItem } from "@/config/navigation";

import styles from "./Header.module.scss";
import { HEADER_ACTIONS, TOP_HASH } from "@/utils/header.constants";

type HeaderProps = {
  logoText: string;
  navItems: NavItem[];
};

export function Header({ logoText, navItems }: HeaderProps) {
  const [activeHref, setActiveHref] = useState(TOP_HASH);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      setActiveHref(hash || TOP_HASH);
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          {logoText}
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActiveHref(item.href)}
              className={activeHref === item.href ? styles.activeLink : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          {HEADER_ACTIONS.map((action) => (
            <button key={action.id} type="button" className={styles[action.className]}>
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
