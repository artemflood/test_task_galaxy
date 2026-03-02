import styles from "./Footer.module.scss";
import { FOOTER_SOCIAL_LINKS } from "@/utils/footer.data";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.logo}>TEST TASK</p>

        <div className={styles.socials} aria-label="Social links">
          {FOOTER_SOCIAL_LINKS.map((link) => (
            <a key={link.id} href={link.href} aria-label={link.ariaLabel}>
              {link.icon}
            </a>
          ))}
        </div>
      </div>
      <p className={styles.copy}>@ 2026 - Copyright</p>
    </footer>
  );
}
