import { BANNER } from "./banner";
import { manual, profile } from "./content";
import { MARK_WIDTH, drawMark, hasMark } from "./marks";
import type { Project, Section } from "./projects";
import { drawAqueduct, drawCastle, drawSword } from "./scenes";

// The page as plain text, laid out like a Unix manual page for a terminal of 80
// columns.

const WIDTH = 78;
const MARK = MARK_WIDTH + 2;

function wrap(text: string, width: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines[lines.length - 1];
    if (line && line.length + 1 + word.length > width) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  return lines;
}

function spread(left: string, middle: string, right: string) {
  const start = Math.floor((WIDTH - middle.length) / 2);
  return (left.padEnd(start) + middle).padEnd(WIDTH - right.length) + right;
}

function project(p: Project) {
  const width = WIDTH - MARK;
  const text = [
    p.title.padEnd(width - 4) + (p.year ?? ""),
    p.tagline,
    "",
    ...(p.description ? [...wrap(p.description, width), ""] : []),
    // A name of two words stays on one line.
    ...wrap(
      p.stack.map((s) => s.replaceAll(" ", "\u00a0")).join(", "),
      width
    ).map((line) => line.replaceAll("\u00a0", " ")),
    ...p.links.map((link) => link.href),
  ];
  const mark = hasMark(p.slug) ? drawMark(p.slug, -1).trimEnd().split("\n") : [];
  return Array.from({ length: Math.max(text.length, mark.length) }, (_, i) =>
    (mark[i] ?? "").padEnd(MARK).concat(text[i] ?? "")
  );
}

// The castle stands six rows taller than the aqueduct that leads to it.
function landscape() {
  const castle = drawCastle(0, -1).split("\n");
  const aqueduct = drawAqueduct(0).split("\n");
  const above = castle.length - aqueduct.length;
  const width = Math.floor((WIDTH - castle[castle.length - 1].length) / 12) * 12;
  return castle.map(
    (row, i) => (aqueduct[i - above] ?? "").slice(0, width).padEnd(width) + row
  );
}

export function writeManual(sections: Section[]) {
  const label = Math.max(...profile.links.map((l) => l.label.length)) + 2;
  const lines = [
    spread(manual.title, manual.name, manual.title),
    "",
    BANNER,
    "",
    profile.role,
    profile.intro,
    "",
    ...profile.links.map(
      (l) => l.label.padEnd(label) + l.href.replace("mailto:", "")
    ),
    "",
    drawSword(WIDTH),
    ...sections.flatMap(({ name, projects }) => [
      "",
      name.toUpperCase(),
      ...projects.flatMap((p) => ["", ...project(p)]),
    ]),
    "",
    ...landscape(),
    "",
    spread(profile.name, manual.updated, manual.title),
  ];
  return (
    lines
      .join("\n")
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n") + "\n"
  );
}
