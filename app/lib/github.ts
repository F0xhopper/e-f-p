import type { Project, ProjectLink } from "./projects.ts";

export const GITHUB_OWNER = "F0xhopper";
export const PORTFOLIO_TOPIC = "portfolio";
export const PORTFOLIO_DIR = ".portfolio";
export const REVALIDATE_SECONDS = 3600;

const MANIFEST = "project.json";

type Repo = {
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  private: boolean;
  topics: string[];
  language: string | null;
  created_at: string;
  pushed_at: string;
};

function authHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  return token ? { authorization: `Bearer ${token}` } : {};
}

const cached = { next: { revalidate: REVALIDATE_SECONDS } };

async function listRepos(): Promise<Repo[]> {
  const q = `user:${GITHUB_OWNER} topic:${PORTFOLIO_TOPIC} fork:true`;
  const res = await fetch(
    `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=100`,
    {
      ...cached,
      headers: {
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        ...authHeaders(),
      },
    }
  );
  if (!res.ok) {
    throw new Error(
      `GitHub repository search failed: ${res.status} ${await res.text()}`
    );
  }
  const body: { items: Repo[] } = await res.json();
  return body.items;
}

async function readManifest(repo: string): Promise<Record<string, unknown>> {
  const res = await fetch(
    `https://raw.githubusercontent.com/${GITHUB_OWNER}/${repo}/HEAD/${PORTFOLIO_DIR}/${MANIFEST}`,
    { ...cached, headers: authHeaders() }
  );
  if (res.status === 404) return {};
  if (!res.ok) {
    throw new Error(`Reading ${repo}/${PORTFOLIO_DIR}/${MANIFEST}: ${res.status}`);
  }
  try {
    const data: unknown = JSON.parse(await res.text());
    if (data && typeof data === "object" && !Array.isArray(data)) {
      return data as Record<string, unknown>;
    }
  } catch {}
  console.warn(`${repo}: ${PORTFOLIO_DIR}/${MANIFEST} is not a JSON object, using repo defaults`);
  return {};
}

const str = (v: unknown) =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

const strings = (v: unknown) =>
  Array.isArray(v) ? v.map(str).filter((s) => s !== undefined) : [];

function parseLinks(v: unknown): ProjectLink[] {
  if (!Array.isArray(v)) return [];
  return v.flatMap((l) => {
    const label = str(l?.label);
    const href = str(l?.href);
    return label && href && /^https?:\/\//.test(href) ? [{ label, href }] : [];
  });
}

function defaultLinks(repo: Repo): ProjectLink[] {
  const links: ProjectLink[] = [];
  if (repo.homepage) links.push({ label: "site", href: repo.homepage });
  if (!repo.private) links.push({ label: "source", href: repo.html_url });
  return links;
}

function toProject(repo: Repo, m: Record<string, unknown>): Project {
  const stack = strings(m.stack);
  const topics = repo.topics.filter((t) => t !== PORTFOLIO_TOPIC);
  const links = parseLinks(m.links);
  return {
    slug: repo.name.toLowerCase(),
    title: str(m.title) ?? repo.name,
    year: str(m.year) ?? repo.created_at.slice(0, 4),
    tagline: str(m.tagline) ?? repo.description ?? "",
    description: str(m.description),
    stack: stack.length
      ? stack
      : topics.length
        ? topics
        : repo.language
          ? [repo.language]
          : [],
    links: links.length ? links : defaultLinks(repo),
    order: typeof m.order === "number" ? m.order : undefined,
    updatedAt: repo.pushed_at,
  };
}

export async function getGithubProjects(
  skip: Set<string>
): Promise<Project[]> {
  try {
    const repos = (await listRepos()).filter(
      (repo) => !skip.has(repo.name.toLowerCase())
    );
    return await Promise.all(
      repos.map(async (repo) => toProject(repo, await readManifest(repo.name)))
    );
  } catch (error) {
    // On the live site an error keeps the last good page. A build has none, and
    // GitHub often rate limits the address it shares, so it goes on without
    // these projects until the page is next revalidated.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Building without the projects from GitHub:", error);
    return [];
  }
}
