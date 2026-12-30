import { getGithubProjects } from "./github.ts";

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  year?: string;
  tagline: string;
  stack: string[];
  description?: string;
  links: ProjectLink[];
  order?: number;
  updatedAt?: string;
};

// The cards, written here. A repo tagged with the `portfolio` topic that is not
// listed is added from its own details, see ./github.ts.
const localProjects: Project[] = [
  {
    slug: "studio-apply",
    title: "Studio Apply",
    year: "2025",
    order: 10,
    tagline: "Studio and client portal for creative agencies",
    stack: ["TypeScript", "Next.js", "NestJS", "Supabase", "BullMQ"],
    description:
      "Each studio gets its own subdomain, branding and data, with PDF invoicing and transactional and campaign email built in.",
    links: [
      { label: "site", href: "https://studioapply.com" },
    ],
  },
  {
    slug: "importo",
    title: "Importo",
    year: "2025",
    order: 20,
    tagline: "Shopify app that turns files into products",
    stack: ["TypeScript", "Remix", "Shopify API", "OpenAI", "Mistral OCR", "BullMQ"],
    description:
      "Drop in a PDF catalog, spreadsheet or image and it becomes ready-to-sell products, with titles, prices, variants and inventory extracted automatically. Live on the Shopify App Store.",
    links: [
      { label: "site", href: "https://apps.shopify.com/importo" },
    ],
  },
  {
    slug: "peritus",
    title: "Peritus",
    year: "2026",
    order: 30,
    tagline: "Research agent that builds a vetted library",
    stack: ["Python", "FastAPI", "Postgres", "pgvector", "Rust", "Claude API"],
    description:
      "Give it any topic and it searches eleven kinds of source, keeps only what holds up, and answers your questions with a checked citation behind every claim.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/Peritus" },
    ],
  },
  {
    slug: "acta",
    title: "Acta",
    year: "2026",
    order: 40,
    tagline: "Web studio that runs itself",
    stack: ["TypeScript", "Claude Code", "Next.js", "Playwright", "Hono", "Vercel"],
    description:
      "It finds local businesses whose website is missing or poor, builds each one a finished site before any contact, and emails the owner the live link. The operator only approves sites and answers replies.",
    links: [
      { label: "site", href: "https://actastudio.co.uk" },
    ],
  },
  {
    slug: "lumen",
    title: "Lumen",
    year: "2026",
    order: 50,
    tagline: "Study companion for the Summa Theologica",
    stack: ["TypeScript", "Next.js", "Python", "FastAPI", "Pinecone", "OpenAI"],
    description:
      "All 2,669 articles in English and Latin, with semantic search, notes, and an agent that reasons over the text alongside you and cites what it read.",
    links: [
      { label: "site", href: "https://lumen-five-tau.vercel.app" },
      { label: "source", href: "https://github.com/F0xhopper/Lumen" },
    ],
  },
  {
    slug: "aiserve247",
    title: "AIServe247",
    year: "2024",
    order: 60,
    tagline: "Customer support chatbot with a built-in CRM",
    stack: ["C#", "Next.js", "MongoDB", "Azure", "OpenAI"],
    description:
      "Automated responses to routine enquiries, with customer records and conversation history in one place.",
    links: [
      { label: "site", href: "https://aiserve247.com" },
    ],
  },
  {
    slug: "lingua",
    title: "Lingua",
    year: "2026",
    order: 70,
    tagline: "Daily Latin reading tutor",
    stack: ["Rust", "Axum", "Next.js", "Supabase", "SQLite", "Claude API"],
    description:
      "Built on the Vulgate New Testament. You read or translate a passage, it works out what you understood and what to show you next, and the words you missed come back in fresh sentences on a spaced schedule.",
    links: [
      { label: "site", href: "https://lingua-mocha-nine.vercel.app" },
    ],
  },
  {
    slug: "cognita-mcp",
    title: "Cognita",
    year: "2026",
    order: 80,
    tagline: "MCP server for searching your own library",
    stack: ["Python", "MCP", "Postgres", "pgvector", "Claude API"],
    description:
      "Add your PDFs and EPUBs, and your AI agent can search them by meaning and answer with citations down to the page.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/Cognita-MCP" },
    ],
  },
  {
    slug: "logica",
    title: "Logica",
    year: "2026",
    order: 90,
    tagline: "Turns arguments into interactive maps",
    stack: ["TypeScript", "React", "React Flow", "Hono", "Claude API"],
    description:
      "Paste an essay, article or debate and watch it stream into a map of claims, premises, evidence and objections. Quotes the model can't locate in the source get flagged.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/logica" },
    ],
  },
  {
    slug: "servite",
    title: "Servite",
    year: "2026",
    order: 100,
    tagline: "Website for a lay Catholic fraternity",
    stack: ["TypeScript", "Next.js", "Tailwind", "Resend"],
    description:
      "The story, saints and feast days of the Secular Order of the Servants of Mary, with a contact form that falls back to the visitor's own mail client so nothing is lost.",
    links: [
      { label: "site", href: "https://servite-snowy.vercel.app" },
      { label: "source", href: "https://github.com/F0xhopper/Servite" },
    ],
  },
  {
    slug: "altum",
    title: "Altum",
    year: "2026",
    order: 110,
    tagline: "Deep work timer for the terminal",
    stack: ["Go", "Bubble Tea", "SQLite"],
    description:
      "Start a session, work until you're done, then log a short review. Everything stays in a local database, so you can see how your deep work adds up.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/Altum" },
    ],
  },
  {
    slug: "origin",
    title: "Origin",
    year: "2026",
    order: 120,
    tagline: "Terminal time machine for word origins",
    stack: ["Rust", "Ratatui", "Crossterm", "Clap"],
    description:
      "Run it on a word and it draws the etymology as a tree, modern form on the left and ancient root on the right, that you walk back through time with Vim keys.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/Origin" },
    ],
  },
  {
    slug: "festa",
    title: "Festa",
    year: "2026",
    order: 130,
    tagline: "Traditional Roman calendar for Obsidian",
    stack: ["TypeScript", "Obsidian API", "esbuild", "Vitest"],
    description:
      "Puts the feast of the day from the 1962 Missal in your daily notes, with its rank, commemorations, fasting rules and Mass readings. Works offline.",
    links: [
      { label: "source", href: "https://github.com/F0xhopper/Festa" },
    ],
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
  const listed = new Set(localProjects.map((p) => p.slug));
  const github = await getGithubProjects(listed);
  return [...localProjects, ...github].sort(compare);
}
