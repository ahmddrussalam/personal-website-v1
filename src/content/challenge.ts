import { projects } from "./projects";

/**
 * The 5 Apps Challenge: five useful apps of my own before university.
 * An app counts when its project has `challenge: true` in projects.ts.
 */
export const challengeTotal = 5;

export const challengeApps = projects.filter((p) => p.challenge);
export const shippedCount = challengeApps.length;
export const latestApp = challengeApps.at(-1);
