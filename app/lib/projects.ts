import { getGithubProjects } from "./github.ts";

export type ProjectLink = { label: string; href: string };

export type Cover = {
  kind: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
};

export type Project = {
  slug: string;
  title: string;
  year?: string;
  summary: string;
  outcome?: string;
  stack: string[];
  links: ProjectLink[];
  cover?: Cover;
  order?: number;
  updatedAt?: string;
};

// Work whose code lives outside my GitHub account. Everything else is read
// from repos tagged with the `portfolio` topic, see ./github.ts.
const localProjects: Project[] = [
  {
    slug: "studio-apply",
    title: "studio apply",
    year: "2025",
    order: 10,
    stack: ["typescript", "next.js", "nestjs", "supabase", "bullmq"],
    outcome: "in production at studioapply.com",
    links: [{ label: "site", href: "https://studioapply.com" }],
    cover: {
      kind: "image",
      src: "/shots/studio-apply.webp",
      alt: "studio apply home page",
    },
    summary:
      "full-stack studio and client portal for creative agencies. each studio gets its own subdomain, branding, and data, with pdf invoicing and transactional and campaign email built in.",
  },
  {
    slug: "aiserve247",
    title: "aiserve247",
    year: "2024",
    order: 30,
    stack: ["c#", "next.js", "mongodb", "azure", "openai"],
    outcome: "support that answers at 3am, live at aiserve247.com",
    links: [{ label: "site", href: "https://aiserve247.com" }],
    cover: {
      kind: "image",
      src: "/shots/aiserve247.webp",
      alt: "aiserve247 home page",
    },
    summary:
      "customer support chatbot with an integrated crm: automated responses to routine enquiries, with customer records and conversation history in one place.",
  },
];

// Projects with an `order` come first, lowest first; the rest follow by most
// recent push.
function compare(a: Project, b: Project) {
  if (a.order !== undefined || b.order !== undefined) {
    return (a.order ?? Infinity) - (b.order ?? Infinity);
  }
  return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
}

export async function getProjects(): Promise<Project[]> {
  return [...localProjects, ...(await getGithubProjects())].sort(compare);
}
