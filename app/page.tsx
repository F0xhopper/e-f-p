import { Fragment } from "react";
import { Aqueduct, Cat, Ship, Sword } from "./components/Ascii";
import Banner from "./components/Banner";
import CommandLine from "./components/CommandLine";
import Mark from "./components/Mark";
import VimKeys from "./components/VimKeys";
import { profile } from "./lib/content";
import { hasMark } from "./lib/marks";
import { getSections, type Project } from "./lib/projects";

// Project data comes from GitHub; re-read it at most once an hour.
export const revalidate = 3600;

// Where a small phone has no room for an address, it breaks after the @.
function breakable(text: string) {
  const [name, host] = text.split("@");
  return host ? (
    <>
      {name}@<wbr />
      {host}
    </>
  ) : (
    text
  );
}

// A link too long for its line carries on under itself, not under its label.
function ContactLinks() {
  const pad = Math.max(...profile.links.map((l) => l.label.length)) + 2;
  return (
    <ul>
      {profile.links.map((l) => (
        <li key={l.href} className="flex">
          <span className="shrink-0 whitespace-pre text-fg-dim">
            {l.label.padEnd(pad)}
          </span>
          <span className="min-w-0">
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="[overflow-wrap:anywhere]"
            >
              {breakable(l.text)}
            </a>
          </span>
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
      <h3 className="scroll-my-6 font-bold">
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
    <li className="project scroll-my-6">
      {hasMark(p.slug) ? (
        <Mark slug={p.slug} />
      ) : (
        <div className="mark" />
      )}
      <div>
        <TitleRow p={p} />
        <p className="text-balance [overflow-wrap:anywhere]">{p.tagline}</p>
      </div>
      <div className="details">
        {p.description && (
          <p className="text-pretty text-fg-mid [overflow-wrap:anywhere]">
            {p.description}
          </p>
        )}
        {p.stack.length > 0 && (
          <p className="mt-6 text-pretty text-fg-dim [overflow-wrap:anywhere]">
            {p.stack.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && " "}
                <span className="whitespace-nowrap">
                  {name}
                  {i < p.stack.length - 1 && ","}
                </span>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export default async function Home() {
  const sections = await getSections();
  // The ship takes the first empty cell at the end of a group.
  const harbour = sections.find((s) => s.projects.length % 2 === 1);
  return (
    <main className="term mx-auto max-w-[124ch] px-[2ch] py-12 text-fg">
      <header className="cols gap-y-6">
        <Banner />
        <div>
          <p className="font-bold">{profile.role}</p>
          <p className="text-balance text-fg-mid">{profile.intro}</p>
          <div className="mt-6">
            <ContactLinks />
          </div>
        </div>
      </header>

      <div className="mt-12">
        <Sword />
      </div>

      <div id="projects">
        {sections.map((section) => (
          <section key={section.name} className="mt-18">
            <h2 className="chapter">{section.name}</h2>
            <ul className="cols mt-12 gap-y-12">
              {section.projects.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
              {section === harbour && (
                <li>
                  <Ship />
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-18">
        <div className="perch">
          <Cat />
        </div>
        <Aqueduct />
      </div>
      <VimKeys listId="projects" />
      <CommandLine listId="projects" />
    </main>
  );
}
