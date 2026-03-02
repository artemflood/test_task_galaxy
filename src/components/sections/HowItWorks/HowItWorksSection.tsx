import Image from "next/image";

import styles from "./HowItWorksSection.module.scss";

type HowItWorksCardData = {
  id: string;
  step: string;
  title: string;
  description: string;
};

const HOW_IT_WORKS_CARDS: HowItWorksCardData[] = [
  {
    id: "step-1",
    step: "Step 1",
    title: "Search Contracts",
    description:
      "Search for other Business owners or individuals looking to create a contract or agreement.",
  },
  {
    id: "step-2",
    step: "Step 2",
    title: "Apply For Agreement",
    description:
      "Establish what you and your party want to get out of this agreement.",
  },
  {
    id: "step-3",
    step: "Step 3",
    title: "Agreement period",
    description:
      "Determine the length of your contract. All contracts can be saved to be reused.",
  },
];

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
