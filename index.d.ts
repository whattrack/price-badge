export interface BadgeOptions {
  /** As in the address of a price: normal, holo, reverse_holo ... Without it: the price the card's page shows first */
  finish?: string;
  /** A graded price needs finish, grader and grade */
  grader?: string;
  grade?: string;
  /** The card's name, for people who cannot see the picture */
  name?: string;
  /** dark unless you say light */
  theme?: "light" | "dark";
}
export interface BadgeParts { image: string; link: string; alt: string; width: number; height: number }
/** The badge as HTML */
export function badge(card: string, options?: BadgeOptions): string;
/** The badge as Markdown */
export function badgeMarkdown(card: string, options?: BadgeOptions): string;
/** Addresses and words, to build your own element */
export function parts(card: string, options?: BadgeOptions): BadgeParts;
