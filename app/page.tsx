import Banner from "./components/Banner";
import CoverVideo from "./components/CoverVideo";
import { about, hire, profile } from "./lib/content";
import { getProjects, type Project } from "./lib/projects";

// Project data comes from GitHub; re-read it at most once an hour.
export const revalidate = 3600;

function ContactLinks() {
  const pad = Math.max(...profile.links.map((l) => l.label.length)) + 2;
  return (
    <ul className="t-meta">
      {profile.links.map((l) => (
        <li key={l.href}>
          <span className="whitespace-pre text-fg-dim">
            {l.label.padEnd(pad)}
          </span>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="[overflow-wrap:anywhere]"
          >
            {l.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

function HireLink() {
  return (
    <a href={hire.href} className="cta">
      {hire.label}
    </a>
  );
}

function SectionHeading({ id, text }: { id: string; text: string }) {
  return (
    <h2 id={id} className="flex items-center gap-[2ch] text-fg-dim">
      {text}
      <span aria-hidden="true" className="h-px flex-1 bg-fg-dim/40" />
    </h2>
  );
}

function Outcome({ text }: { text: string }) {
  return (
    <p className="mt-1 [overflow-wrap:anywhere]">
      <span className="text-fg-dim" aria-hidden="true">
        {"* "}
      </span>
      {text}
    </p>
  );
}

function primaryLink(p: Project) {
  return p.links.find((l) => l.label === "site") ?? p.links[0];
}

function CoverMedia({ p }: { p: Project }) {
  if (!p.cover) return null;
  const link = primaryLink(p);
  const media =
    p.cover.kind === "video" ? (
      <CoverVideo
        src={p.cover.src}
        poster={p.cover.poster}
        label={p.cover.alt}
      />
    ) : (
      // Covers are served from each project's repo by /media, already sized
      // for the card, so they skip the image optimizer.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={p.cover.src} alt={p.cover.alt} loading="lazy" decoding="async" />
    );
  return (
    <div className="shot mb-4">
      {link ? (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          {media}
        </a>
      ) : (
        media
      )}
    </div>
  );
}

function TitleRow({ p, id }: { p: Project; id: string }) {
  const link = primaryLink(p);
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="font-bold">
        <span className="text-fg-dim" aria-hidden="true">
          {id}
        </span>{" "}
        {link ? (
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {p.title}
          </a>
        ) : (
          p.title
        )}
      </h3>
      {p.year && <span className="t-meta shrink-0 text-fg-dim">{p.year}</span>}
    </div>
  );
}

function Stack({ p }: { p: Project }) {
  if (p.stack.length === 0) return null;
  return (
    <p className="t-meta mt-2 text-fg-dim [overflow-wrap:anywhere]">
      {p.stack.join(" · ")}
    </p>
  );
}

function ProjectCard({ p, id }: { p: Project; id: string }) {
  return (
    <li className="card">
      <CoverMedia p={p} />
      <TitleRow p={p} id={id} />
      <div className="pt-2">
        <p className="[overflow-wrap:anywhere]">{p.summary}</p>
        {p.outcome && <Outcome text={p.outcome} />}
        <Stack p={p} />
      </div>
    </li>
  );
}

export default async function Home() {
  const projects = await getProjects();
  return (
    <main className="term mx-auto max-w-[124ch] px-4 py-12 text-fg">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <Banner />
        <div className="text-fg-dim">
          <p className="font-bold text-fg">{profile.role}</p>
          <div className="mt-3">
            {about.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mt-4">
            <HireLink />
          </p>
          <div className="mt-4">
            <ContactLinks />
          </div>
        </div>
      </header>

      <section aria-labelledby="work" className="mt-16">
        <SectionHeading id="work" text="work" />
        <ul className="mt-8 grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              p={p}
              id={String(i + 1).padStart(2, "0")}
            />
          ))}
        </ul>
      </section>

      <footer aria-labelledby="contact" className="mt-20">
        <SectionHeading id="contact" text="contact" />
        <p className="mt-6 max-w-[72ch]">{hire.prompt.join(" ")}</p>
        <p className="mt-4">
          <HireLink />
        </p>
        <div className="mt-4">
          <ContactLinks />
        </div>
      </footer>
    </main>
  );
}
