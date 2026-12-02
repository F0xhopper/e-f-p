const EMAIL = "edenfoxphillips@proton.me";

export const profile = {
  name: "eden fox phillips",
  displayName: "Eden Fox Phillips",
  handle: "e-f-p",
  role: "full-stack & ai engineer",
  jobTitle: "Full-Stack & AI Engineer",
  links: [
    {
      label: "email",
      href: `mailto:${EMAIL}`,
      text: EMAIL,
    },
    {
      label: "github",
      href: "https://github.com/F0xhopper",
      text: "F0xhopper",
    },
    {
      label: "linkedin",
      href: "https://www.linkedin.com/in/eden-phillips-8a588b298/",
      text: "eden-phillips-8a588b298",
    },
  ],
};

export const hire = {
  label: "start a project",
  href: `mailto:${EMAIL}?subject=Project%20enquiry`,
  prompt: [
    "have something that needs building? send a few lines about it:",
    "what it is, where it's at, and when you need it.",
  ],
};

export const about = [
  "i build production software and ai systems, mostly in typescript and python.",
  "recent work includes a saas platform for creative studios, a shopify app, and research tools built on retrieval and agents.",
  "first builds were in minecraft.",
];
