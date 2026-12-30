import { Fragment } from "react";
import Ascii, { Aqueduct, Ship, Sword } from "./components/Ascii";
import Banner from "./components/Banner";
import VimKeys from "./components/VimKeys";
import { books } from "./lib/art";
import { profile } from "./lib/content";
import { getProjects, type Project } from "./lib/projects";

// Project data comes from GitHub; re-read it at most once an hour.
export const revalidate = 3600;

function ContactLinks() {
  const pad = Math.max(...profile.links.map((l) => l.label.length)) + 2;
  return (
    <ul>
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

function primaryLink(p: Project) {
  return p.links.find((l) => l.label === "site") ?? p.links[0];
}

function TitleRow({ p }: { p: Project }) {
  const link = primaryLink(p);
  return (
    <div className="flex items-baseline justify-between gap-[2ch]">
      <h3 className="font-bold">
        {link ? (
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {p.title}
          </a>
        ) : (
          p.title
        )}
      </h3>
      {p.year && <span className="shrink-0 text-fg-dim">{p.year}</span>}
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <li className="scroll-my-6">
      <TitleRow p={p} />
      <div>
        <p className="[overflow-wrap:anywhere]">{p.tagline}</p>
        {p.description && (
          <p className="mt-6 text-fg-mid [overflow-wrap:anywhere]">
            {p.description}
          </p>
        )}
        {p.stack.length > 0 && (
          <p className="mt-6 text-fg-dim [overflow-wrap:anywhere]">
            {p.stack.join(" · ")}
          </p>
        )}
      </div>
    </li>
  );
}

// Drawings that break up the list, by how many projects come before each. Keep
// the counts even, so none leaves a gap in the two columns.
const BREAKS: Record<number, React.ReactNode> = {
  2: <Aqueduct />,
  6: <Sword />,
  10: <Ship />,
};

export default async function Home() {
  const projects = await getProjects();
  return (
    <main className="term mx-auto max-w-[124ch] px-[2ch] py-12 text-fg">
      <header className="cols gap-y-6">
        <Banner />
        <div>
          <p className="font-bold">{profile.role}</p>
          <p className="text-fg-mid">{profile.intro}</p>
          <div className="mt-6">
            <ContactLinks />
          </div>
        </div>
      </header>

      <section aria-labelledby="work" className="mt-12">
        <h2 id="work" className="sr-only">
          Work
        </h2>
        <ul id="projects" className="cols gap-y-12">
          {projects.map((p, i) => (
            <Fragment key={p.slug}>
              {BREAKS[i] && <li className="col-span-full">{BREAKS[i]}</li>}
              <ProjectCard p={p} />
            </Fragment>
          ))}
          {/* Fills the empty cell that an odd number of projects leaves. */}
          {projects.length % 2 === 1 && (
            <li>
              <Ascii
                art={books}
                label="A candle and a skull on a stack of old books"
              />
            </li>
          )}
        </ul>
      </section>
      <VimKeys listId="projects" />
    </main>
  );
}
