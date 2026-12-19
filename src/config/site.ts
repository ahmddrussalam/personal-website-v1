/**
 * Facts about the site owner, in one place.
 * Change a link or address here and it updates everywhere.
 */
export const site = {
  name: "Ahmad Darussalam",
  handle: "m7ynzla",
  /** Set NEXT_PUBLIC_SITE_URL when the custom domain is ready. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://personal-websitev1-omega.vercel.app",
  email: "ahmaddarussalam202@gmail.com",
  location: "Jambi, Indonesia",
  socials: {
    github: "https://github.com/ahmddrussalam",
    linkedin: "https://www.linkedin.com/in/ahmddrussalam",
    instagram: "https://www.instagram.com/ahmddrussalam",
  },
  /** Formspree form id used by the contact form (milestone 2). */
  formspreeId: "xyeenjrn",
} as const;
