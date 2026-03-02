import type { MetricData, PeopleLovedColumn, TestimonialData } from "@/types/peopleLoved";

export const PEOPLE_LOVED_COLUMNS: PeopleLovedColumn[] = [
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

export const TESTIMONIALS: Record<string, TestimonialData> = {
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

export const METRICS: Record<string, MetricData> = {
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
