import { FormEvent, useEffect, useState } from "react";

import styles from "./LiveSearchInput.module.scss";

type LiveSearchInputProps = {
  initialValue?: string;
  onSubmitQuery?: (value: string) => void;
  className?: string;
  placeholder?: string;
  buttonLabel?: string;
};

export function LiveSearchInput({
  initialValue = "",
  onSubmitQuery,
  className,
  placeholder = "Search contracts...",
  buttonLabel = "Search",
}: LiveSearchInputProps) {
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitQuery?.(query.trim());
  };

  return (
    <form className={`${styles.wrapper} ${className ?? ""}`} onSubmit={handleSubmit}>
      <span className={styles.icon} aria-hidden>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M20 20L15.55 15.55M17.93 10.69C17.93 14.97 14.47 18.43 10.19 18.43C5.91 18.43 2.45 14.97 2.45 10.69C2.45 6.41 5.91 2.95 10.19 2.95C14.47 2.95 17.93 6.41 17.93 10.69Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label="Search contracts"
      />
      <button type="submit">{buttonLabel}</button>
    </form>
  );
}
