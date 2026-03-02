export type PeopleLovedCard = {
  id: string;
  label: string;
  size: "large" | "small";
};

export type PeopleLovedColumn = {
  id: string;
  cards: [PeopleLovedCard, PeopleLovedCard, PeopleLovedCard];
};

export type TestimonialData = {
  text: string;
  name: string;
  company: string;
  avatar: string;
};

export type MetricData = {
  title: string;
  subtitle: string;
  tone: "blueA" | "blueB";
};
