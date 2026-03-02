import type { SearchResultContract } from "@/types/contract";
import Image from "next/image";

import styles from "./LatestContractsSection.module.scss";
import {
  BADGE_LABEL,
  BADGE_VARIANT,
  DURATION_LABEL,
  LOGOS,
  TYPE_LABEL,
  currencyFormatter,
} from "@/utils/latestContracts.data";

type LatestContractsSectionProps = {
  contracts: SearchResultContract[];
  searchQuery: string;
  isSearching: boolean;
  mode?: "latest" | "search";
};

export function LatestContractsSection({
  contracts,
  searchQuery,
  isSearching,
  mode = "latest",
}: LatestContractsSectionProps) {
  const isSearchMode = mode === "search";

  return (
    <section
      id="latest-contracts"
      className={`${styles.section} ${isSearchMode ? styles.sectionSearch : ""}`}
    >
      <div className={styles.heading}>
        <h2>{isSearchMode ? "Search Result" : "Latest Contracts Post"}</h2>
        {!isSearchMode ? <p>Search and connect with the right companies faster</p> : null}
        {searchQuery && !isSearchMode ? (
          <p className={styles.searchMeta}>
            Query: &quot;{searchQuery}&quot; | Found: {contracts.length}
          </p>
        ) : null}
        {isSearching ? <p className={styles.searchMeta}>Searching...</p> : null}
      </div>

      {isSearchMode && !isSearching && contracts.length === 0 ? (
        <p className={styles.emptyMessage}>Contracts not found</p>
      ) : null}

      <ul className={`${styles.grid} ${isSearchMode ? styles.gridSearch : ""}`}>
        {contracts.map((contract, idx) => (
          <li key={contract.id} className={styles.card}>
            <Image
              src={LOGOS[idx % LOGOS.length]}
              alt={`${contract.company} logo`}
              width={140}
              height={28}
              className={styles.logo}
            />

            <h3 className={styles.title}>Contract: {contract.title}</h3>

            <p className={styles.price}>
              ${currencyFormatter.format(contract.budget)} /{" "}
              <span className={styles.priceType}>{TYPE_LABEL[contract.type]}</span>
            </p>

            <p className={styles.duration}>
              <span className={styles.clockIcon} aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M12 7V12L15 14.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {DURATION_LABEL[contract.type]}
            </p>

            <p
              className={`${styles.badge} ${
                BADGE_VARIANT[contract.type] === "green" ? styles.badgeGreen : styles.badgeBlue
              }`}
            >
              {BADGE_LABEL[contract.type]}
            </p>

            <p className={styles.description}>{contract.description}</p>

            <button type="button" className={styles.cornerButton} aria-label="Open contract">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M8 16L16 8M16 8H9.5M16 8V14.5"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
