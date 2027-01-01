import { BANNER } from "./banner";
import { profile } from "./content";
import type { Project, Section } from "./projects";

// The page as plain text, laid out for a terminal of 80 columns.

const WIDTH = 78;

function wrap(text: string, width: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines[lines.length - 1];
    if (line && line.length + 1 + word.length > width) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  return lines;
}

function project(p: Project) {
  return [
    p.title,
    p.tagline,
    "",
    ...(p.description ? [...wrap(p.description, WIDTH), ""] : []),
    // A name of two words stays on one line.
    ...wrap(
      p.stack.map((s) => s.replaceAll(" ", "\u00a0")).join(", "),
      WIDTH
    ).map((line) => line.replaceAll("\u00a0", " ")),
    ...p.links.map((link) => link.href),
  ];
}

export function writeManual(sections: Section[]) {
  const label = Math.max(...profile.links.map((l) => l.label.length)) + 2;
  const lines = [
    BANNER,
    "",
    profile.role,
    profile.intro,
    "",
    ...profile.links.map(
      (l) => l.label.padEnd(label) + l.href.replace("mailto:", "")
    ),
    ...sections.flatMap(({ name, projects }) => [
      "",
      name.toUpperCase(),
      ...projects.flatMap((p) => ["", ...project(p), ""]),
    ]),
  ];
  return (
    lines
      .join("\n")
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n")
      .trimEnd() + "\n"
  );
}
