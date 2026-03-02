import type { FooterSocialLink } from "@/types/footer";

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  {
    id: "x",
    href: "#",
    ariaLabel: "X",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    href: "#",
    ariaLabel: "LinkedIn",
    icon: (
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
    ),
  },
  {
    id: "instagram",
    href: "#",
    ariaLabel: "Instagram",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
];
