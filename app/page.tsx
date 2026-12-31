import { Fragment } from "react";
import { Aqueduct, Cat, Ship, Sword } from "./components/Ascii";
import Banner from "./components/Banner";
import CommandLine from "./components/CommandLine";
import Mark from "./components/Mark";
import VimKeys from "./components/VimKeys";
import { manual, profile } from "./lib/content";
import { hasMark } from "./lib/marks";
import { getSections, type Project } from "./lib/projects";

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

function ManualLine(props: { left: string; middle: string; right: string }) {
  return (
    <div className="manual-line text-fg-dim">
      <span>{props.left}</span>
      <span>{props.middle}</span>
      <span>{props.right}</span>
    </div>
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

function ProjectCard({ p, turn }: { p: Project; turn: number }) {
  return (
    <li className="project scroll-my-6">
      {hasMark(p.slug) ? (
        <Mark slug={p.slug} turn={turn} />
      ) : (
        <div className="mark" />
      )}
      <div>
        <TitleRow p={p} />
        <p className="[overflow-wrap:anywhere]">{p.tagline}</p>
      </div>
      <div className="details">
        {p.description && (
          <p className="text-fg-mid [overflow-wrap:anywhere]">
            {p.description}
          </p>
        )}
        {p.stack.length > 0 && (
          <p className="mt-6 text-fg-dim [overflow-wrap:anywhere]">
            {p.stack.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && " "}
                <span className="whitespace-nowrap">
                  {name}
                  {i < p.stack.length - 1 && " ·"}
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
  // Down the page, so that neighbouring drawings take turns.
  const order = sections.flatMap((s) => s.projects);
  return (
    <main className="term mx-auto max-w-[124ch] px-[2ch] py-12 text-fg">
      <div aria-hidden="true" className="mb-12">
        <ManualLine
          left={manual.title}
          middle={manual.name}
          right={manual.title}
        />
      </div>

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
        {sections.map(({ name, projects }, i) => (
          <section key={name} className="mt-18">
            <h2 className="chapter">{name}</h2>
            <ul className="cols mt-12 gap-y-12">
              {projects.map((p) => (
                <ProjectCard key={p.slug} p={p} turn={order.indexOf(p)} />
              ))}
              {/* The ship takes the first group's last cell, if it is empty. */}
              {i === 0 && projects.length % 2 === 1 && (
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

      <footer className="mt-12">
        <ManualLine
          left={profile.name}
          middle={manual.updated}
          right={manual.title}
        />
      </footer>
      <VimKeys listId="projects" />
      <CommandLine listId="projects" />
    </main>
  );
}
