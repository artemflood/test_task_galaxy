import Image from "next/image";

import styles from "./HowItWorksSection.module.scss";
import type { HowItWorksCardData } from "@/types/howItWorks";
import { HOW_IT_WORKS_CARDS } from "@/utils/howItWorks.data";

type HowItWorksCardProps = {
  card: HowItWorksCardData;
};

function HowItWorksCard({ card }: HowItWorksCardProps) {
  return (
    <article className={styles.card}>
      <Image
        src="/how_it_works.png"
        alt="How it works background"
        fill
        className={styles.cardImage}
      />
      <div className={styles.cardOverlay} />
      <p className={styles.step}>{card.step}</p>
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <p className={styles.cardDescription}>{card.description}</p>
    </article>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.heading}>
        <h2>How It Works</h2>
        <p>Applying for an agreement/contract</p>
      </div>

      <div className={styles.cards}>
        {HOW_IT_WORKS_CARDS.map((card) => (
          <HowItWorksCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
