export const SOCIAL_LINKS = [
  {
    id: "instagram",
    href: "https://www.instagram.com/delpatioalplato/",
    label: "Instagram de Del Patio al Plato",
  },
  {
    id: "facebook",
    href: "https://www.facebook.com/delpatioalplato",
    label: "Facebook de Del Patio al Plato",
  },
  {
    id: "x",
    href: "https://x.com/DelPatioalPlato",
    label: "X de Del Patio al Plato",
  },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["id"];
