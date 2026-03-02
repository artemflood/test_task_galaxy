import Link from "next/link";
import { useEffect, useState } from "react";

import type { NavItem } from "@/config/navigation";

import styles from "./Header.module.scss";

type HeaderProps = {
  logoText: string;
  navItems: NavItem[];
};

export function Header({ logoText, navItems }: HeaderProps) {
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      setActiveHref(hash || "#top");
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
          <button type="button" className={styles.loginButton}>
            Login
          </button>
          <button type="button" className={styles.signupButton}>
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
