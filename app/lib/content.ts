const EMAIL = "edenfoxphillips@proton.me";

export const profile = {
  name: "Eden Fox Phillips",
  displayName: "Eden Fox Phillips",
  handle: "e-f-p",
  role: "Full-Stack & AI Engineer",
  intro:
    "I build AI agents, search tools and the products around them.",
  links: [
    {
      label: "Email",
      href: `mailto:${EMAIL}`,
      text: EMAIL,
    },
    {
      label: "GitHub",
      href: "https://github.com/F0xhopper",
      text: "F0xhopper",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eden-phillips-8a588b298/",
      text: "eden-phillips-8a588b298",
    },
  ],
};

// The lines at the top and bottom of the page, as on a Unix manual page.
export const manual = {
  title: "E-F-P(1)",
  name: "Projects Manual",
  updated: process.env.UPDATED ?? "",
};
