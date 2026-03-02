import { FormEvent, useEffect, useState } from "react";

import styles from "./LiveSearchInput.module.scss";
import {
  DEFAULT_BUTTON_LABEL,
  DEFAULT_PLACEHOLDER,
  SEARCH_ICON_PATH,
} from "@/utils/liveSearchInput.constants";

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
  placeholder = DEFAULT_PLACEHOLDER,
  buttonLabel = DEFAULT_BUTTON_LABEL,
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
          <path d={SEARCH_ICON_PATH} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
