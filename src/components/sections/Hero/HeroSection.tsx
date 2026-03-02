import { LiveSearchInput } from "@/components/common/LiveSearchInput/LiveSearchInput";

import styles from "./HeroSection.module.scss";
import { HERO_CAPTION, HERO_DESCRIPTION, HERO_TITLE } from "@/utils/hero.constants";

type HeroSectionProps = {
  onSearchSubmit: (value: string) => void;
};

export function HeroSection({ onSearchSubmit }: HeroSectionProps) {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>{HERO_TITLE}</h1>
        <p className={styles.description}>{HERO_DESCRIPTION}</p>
        <div className={styles.inputRow}>
          <LiveSearchInput onSubmitQuery={onSearchSubmit} />
        </div>
        <p className={styles.caption}>{HERO_CAPTION}</p>
      </div>
    </section>
  );
}
