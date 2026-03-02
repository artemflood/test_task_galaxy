import Image from "next/image";

import styles from "./PeopleLovedSection.module.scss";
import type { PeopleLovedCard } from "@/types/peopleLoved";
import {
  METRICS,
  PEOPLE_LOVED_COLUMNS,
  TESTIMONIALS,
} from "@/utils/peopleLoved.data";
import { QuoteIcon } from "@/utils/QuoteIcon";

function renderCard(card: PeopleLovedCard) {
  const metric = METRICS[card.id];
  if (metric) {
    return (
      <article
        key={card.id}
        className={`${styles.card} ${styles.cardSmall} ${styles.metricCard} ${
          metric.tone === "blueA" ? styles.metricBlueA : styles.metricBlueB
        }`}
      >
        <div className={styles.metricBlob} aria-hidden />
        <h3 className={styles.metricTitle}>{metric.title}</h3>
        <p className={styles.metricSubtitle}>{metric.subtitle}</p>
      </article>
    );
  }

  const testimonial = TESTIMONIALS[card.id];

  if (testimonial) {
    return (
      <article
        key={card.id}
        className={`${styles.card} ${
          card.size === "large" ? styles.cardLarge : styles.cardSmall
        } ${styles.testimonialCard} ${card.size === "small" ? styles.testimonialCardSmall : ""}`}
      >
        <span className={styles.quoteIcon} aria-hidden>
          <QuoteIcon />
        </span>

        <p className={styles.testimonialText}>
          {testimonial.text}
        </p>

        <div className={styles.author}>
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={56}
            height={55}
            className={styles.authorAvatar}
          />
          <div>
            <p className={styles.authorName}>{testimonial.name}</p>
            <p className={styles.authorCompany}>{testimonial.company}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      key={card.id}
      className={`${styles.card} ${card.size === "large" ? styles.cardLarge : styles.cardSmall}`}
    >
      <span className={styles.cardLabel}>#{card.label}</span>
    </article>
  );
}

export function PeopleLovedSection() {
  return (
    <section id="people-loved-us" className={styles.section}>
      <h2>People Loved us!</h2>
      <p>With over 10,000 users served. Here’s what they say.</p>

      <div className={styles.columns}>
        {PEOPLE_LOVED_COLUMNS.map((column) => (
          <div key={column.id} className={styles.column}>
            {column.id === "right-456" ? (
              <>
                <div className={styles.smallRow}>
                  {column.cards.slice(0, 2).map((card) => renderCard(card))}
                </div>
                {renderCard(column.cards[2])}
              </>
            ) : (
              <>
                {renderCard(column.cards[0])}
                <div className={styles.smallRow}>
                  {column.cards.slice(1).map((card) => renderCard(card))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
