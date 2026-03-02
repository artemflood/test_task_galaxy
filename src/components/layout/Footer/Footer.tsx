import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.logo}>TEST TASK</p>

        <div className={styles.socials} aria-label="Social links">
          <a href="#" aria-label="X">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 4L20 20M20 4L4 20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="4" y="9" width="4" height="11" fill="currentColor" />
              <circle cx="6" cy="5" r="2" fill="currentColor" />
              <path
                d="M12 20V13.5C12 11.6 13.6 10 15.5 10C17.4 10 19 11.6 19 13.5V20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect
                x="3.5"
                y="3.5"
                width="17"
                height="17"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
              <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <p className={styles.copy}>@ 2026 - Copyright</p>
    </footer>
  );
}
