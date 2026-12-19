/**
 * The 5 Apps Challenge: five useful apps before university.
 * Add an app here when it ships; the progress bar updates itself.
 */
export type ChallengeApp = {
  slug: string;
  name: string;
  status: "shipped" | "building" | "planned";
};

export const challengeTotal = 5;

export const challengeApps: ChallengeApp[] = [
  { slug: "myzflow", name: "MyzFlow", status: "shipped" },
];

export const shippedCount = challengeApps.filter((app) => app.status === "shipped").length;
export const latestApp = challengeApps.filter((app) => app.status === "shipped").at(-1);
