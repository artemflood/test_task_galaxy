import type { SearchResultContract } from "@/types/contract";

export const LOGOS = [
  "/logos/meta.svg",
  "/logos/intel.svg",
  "/logos/google.svg",
  "/logos/amazon.svg",
  "/logos/microsoft.svg",
  "/logos/nvidia.svg",
  "/logos/ibm.svg",
  "/logos/cisco.svg",
];

export const TYPE_LABEL: Record<SearchResultContract["type"], string> = {
  "one-time": "One-Time Supply",
  retainer: "Annual Contract",
  subscription: "Year",
  milestone: "Contract Value",
};

export const DURATION_LABEL: Record<SearchResultContract["type"], string> = {
  "one-time": "2 Months",
  retainer: "12 Months | Renewable",
  subscription: "3 Years",
  milestone: "6 Months",
};

export const BADGE_LABEL: Record<SearchResultContract["type"], string> = {
  "one-time": "Approved Vendor",
  retainer: "Long-Term Partnership",
  subscription: "Recurring Scope",
  milestone: "Milestone Delivery",
};

export const BADGE_VARIANT: Record<SearchResultContract["type"], "blue" | "green"> = {
  "one-time": "green",
  retainer: "blue",
  subscription: "green",
  milestone: "blue",
};

export const currencyFormatter = new Intl.NumberFormat("en-US");
