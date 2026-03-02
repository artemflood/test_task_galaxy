import Image from "next/image";

import styles from "./PeopleLovedSection.module.scss";

type PeopleLovedCard = {
  id: string;
  label: string;
  size: "large" | "small";
};

type PeopleLovedColumn = {
  id: string;
  cards: [PeopleLovedCard, PeopleLovedCard, PeopleLovedCard];
};

type TestimonialData = {
  text: string;
  name: string;
  company: string;
  avatar: string;
};

type MetricData = {
  title: string;
  subtitle: string;
  tone: "blueA" | "blueB";
};

const PEOPLE_LOVED_COLUMNS: PeopleLovedColumn[] = [
  {
    id: "left-123",
    cards: [
      { id: "card-1", label: "1", size: "large" },
      { id: "card-2", label: "2", size: "small" },
      { id: "card-3", label: "3", size: "small" },
    ],
  },
  {
    id: "right-456",
    cards: [
      { id: "card-5", label: "5", size: "small" },
      { id: "card-6", label: "6", size: "small" },
      { id: "card-4", label: "4", size: "large" },
    ],
  },
];

const TESTIMONIALS: Record<string, TestimonialData> = {
  "card-1": {
    text: "I was impressed by how simple and intuitive the whole process was. Everything worked smoothly, and I felt supported at every step.",
    name: "Peter Kenvod",
    company: "Amazon",
    avatar: "/peter_amazon.png",
  },
  "card-3": {
    text: "I had a great experience. The onboarding was fast, and I appreciated the extra focus on security and trust.",
    name: "Martha",
    company: "Unicell Corporation",
    avatar: "/unicell.png",
  },
  "card-4": {
    text: "Using this platform saved me so much time and effort. I didn't have to worry about misunderstandings-the process was transparent and easy to follow.",
    name: "Timothy Donald Cook",
    company: "Apple",
    avatar: "/apple.png",
  },
  "card-5": {
    text: "Finally, a service I can actually trust. Clear communication, fast responses, and the result was exactly what I needed.",
    name: "Carol M.",
    company: "Microsoft Inc.",
    avatar: "/microsoft.png",
  },
};

const METRICS: Record<string, MetricData> = {
  "card-2": {
    title: "10,000+",
    subtitle: "Successful contracts",
    tone: "blueA",
  },
  "card-6": {
    title: "85%",
    subtitle: "Hire Rate",
    tone: "blueB",
  },
};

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
          <svg width="33" height="25" viewBox="0 0 33 25" fill="none">
            <path
              d="M9.90987 0.543158C4.7005 3.25996 1.19022 7.61548 0.189745 12.6092C0.0344991 13.4113 0 13.8598 0 15.1794C0 17.4563 0.310492 18.8622 1.16435 20.5268C2.72543 23.5627 5.25249 25.1497 8.27116 24.9858C9.42688 24.9168 10.0392 24.7615 10.9362 24.2958C12.0919 23.7007 12.894 22.8296 13.6099 21.3979C14.0756 20.475 14.274 19.6298 14.274 18.5431C14.274 15.2053 11.9367 12.6092 8.49541 12.1521C7.26206 11.9882 6.00285 12.1435 5.20937 12.5489L4.92475 12.6955L4.99375 12.2729C5.18349 10.9619 5.76998 9.29731 6.42546 8.14159C7.56393 6.15789 9.52176 4.24319 11.8246 2.87185C12.2644 2.60448 12.6181 2.36299 12.6094 2.33711C12.5404 2.18187 11.0225 0.00842285 10.988 0.00842285C10.9621 0.00842285 10.4791 0.249916 9.90987 0.543158Z"
              fill="black"
            />
            <path
              d="M28.3238 0.526112C23.0282 3.31191 19.4231 7.83992 18.5692 12.7647C18.345 14.0325 18.3277 16.137 18.5347 17.3789C18.8969 19.6214 19.9837 21.7258 21.5361 23.1748C22.8988 24.4426 24.8222 25.1067 26.7972 24.986C28.8586 24.8566 30.2644 24.1063 31.3339 22.5624C32.4378 20.9582 32.8777 19.3109 32.6362 17.6722C32.1791 14.5241 29.6779 12.3162 26.3401 12.1006C25.3914 12.0402 24.5548 12.1609 23.8217 12.4628C23.5457 12.5663 23.3215 12.6439 23.3215 12.6181C23.3215 12.5922 23.3991 12.1954 23.494 11.7297C24.2271 8.13317 26.435 5.20937 30.1609 2.91517C30.618 2.63056 30.9975 2.38044 30.9975 2.35456C30.9975 2.28557 29.4105 0 29.3674 0C29.3415 0 28.8672 0.241493 28.3238 0.526112Z"
              fill="black"
            />
          </svg>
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
