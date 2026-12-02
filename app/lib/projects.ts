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

// Projects GitHub cannot supply: work whose code lives outside my account, and
// copies of my private repos for when no GITHUB_TOKEN is set. Everything else
// is read from repos tagged with the `portfolio` topic, see ./github.ts. A
// repo with the same slug replaces the entry here.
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
  {
    slug: "importo",
    title: "importo",
    year: "2025",
    order: 20,
    stack: [
      "typescript",
      "remix",
      "shopify api",
      "openai",
      "mistral ocr",
      "bullmq",
    ],
    outcome: "live on the shopify app store, free and paid plans",
    links: [{ label: "site", href: "https://apps.shopify.com/importo" }],
    cover: {
      kind: "image",
      src: "/shots/importo.webp",
      alt: "importo embedded in the shopify admin: import products to your store",
    },
    summary:
      "drag-and-drop shopify importer that turns pdf catalogs, spreadsheets, and images into ready-to-sell products, with titles, prices, variants, and inventory extracted automatically.",
  },
  {
    slug: "acta",
    title: "acta",
    year: "2026",
    order: 35,
    stack: [
      "typescript",
      "claude code",
      "next.js",
      "playwright",
      "hono",
      "vercel",
    ],
    outcome: "search, design, build, deploy and follow-up on autopilot",
    links: [{ label: "site", href: "https://actastudio.co.uk" }],
    cover: {
      kind: "image",
      src: "/shots/acta.webp",
      alt: "the acta pipeline board: businesses moving from qualified through building, sent and replied, with their details blurred",
    },
    summary:
      "a build-first web studio that runs itself. it finds local businesses whose website is missing or poor, builds each one a finished site before any contact, and emails the owner the live link. the operator only approves sites and answers replies.",
  },
  {
    slug: "lingua",
    title: "lingua",
    year: "2026",
    order: 55,
    stack: ["rust", "axum", "next.js", "supabase", "sqlite", "claude api"],
    outcome: "10,700 sentences of the vulgate, graded as you read",
    links: [{ label: "site", href: "https://lingua-mocha-nine.vercel.app" }],
    cover: {
      kind: "image",
      src: "/shots/lingua.webp",
      alt: "lingua practice session: a verse from matthew in latin with one word looked up, above the translation box",
    },
    summary:
      "a daily latin reading tutor built on the vulgate new testament. you read or translate a passage, it works out what you understood and what to show you next, and the words you missed come back in fresh sentences on a spaced schedule.",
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
  const github = await getGithubProjects();
  const fromGithub = new Set(github.map((p) => p.slug));
  return [
    ...localProjects.filter((p) => !fromGithub.has(p.slug)),
    ...github,
  ].sort(compare);
}
