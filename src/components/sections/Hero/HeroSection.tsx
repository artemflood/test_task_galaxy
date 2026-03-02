import { LiveSearchInput } from "@/components/common/LiveSearchInput/LiveSearchInput";

import styles from "./HeroSection.module.scss";

type HeroSectionProps = {
  onSearchSubmit: (value: string) => void;
};

export function HeroSection({ onSearchSubmit }: HeroSectionProps) {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Run Your Business</h1>
        <p className={styles.description}>
          Find better suppliers. Secure real contracts. Build lasting
          partnerships.
        </p>
        <div className={styles.inputRow}>
          <LiveSearchInput onSubmitQuery={onSearchSubmit} />
        </div>
        <p className={styles.caption}>480.000+ Available Contracts Listed</p>
      </div>
    </section>
  );
}
