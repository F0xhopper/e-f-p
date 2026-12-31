// A small drawing for each project, by slug, that acts out what the project does.
// `step` counts through one showing, 0 to SHOW - 1; at rest it is -1. All are nine
// rows, which is six lines of text, and at most eleven characters wide.

export const SHOW = 26;
const ROWS = 9;
const WIDTH = 11;

type Draw = (step: number) => string[];

function put(lines: string[], row: number, col: number, text: string) {
  const line = lines[row].padEnd(WIDTH);
  lines[row] = line.slice(0, col) + text + line.slice(col + text.length);
}

// A lens passes over lines of text. They repeat every 13 characters, which is
// how far it gets in one showing, so it ends where it began.
const SOURCES = ["=== = === == ", "== ==== = == ", "= === == === "];
const lens: Draw = (step) => {
  const at = Math.max(step, 0) >> 1;
  const seen = (row: number, from: number, width: number) =>
    (SOURCES[row] + SOURCES[row]).slice(at + from, at + from + width);
  return [
    "  .---.",
    " /     \\",
    `| ${seen(0, 0, 5)} |`,
    `| ${seen(1, 0, 5)} |`,
    ` \\ ${seen(2, 1, 3)} /`,
    "  '---'\\\\",
    "        \\\\",
    "         \\\\",
  ];
};

// The middle book slides up out of the shelf and back.
const shelf: Draw = (step) => {
  const up = step < 0 ? 0 : [0, 1, 2, 2, 2, 2, 1][Math.min(step >> 2, 6)];
  const lines = [
    "",
    "",
    "        __",
    " __    |  |",
    "|  |   |==|",
    "|==|   |  |",
    "|  |   |  |",
    "|__|   |__|",
    "===========",
  ];
  const book = [" _ ", "| |", "|=|", "| |", "| |", "|_|"];
  book.forEach((row, i) => put(lines, 2 + i - up, 4, row));
  return lines;
};

// The claim comes first, then what supports it and what stands against it.
const argument: Draw = (step) => {
  const lines = [
    "   .---.",
    "   | ? |",
    "   '---'",
    "  /  |  \\",
    " /   |   \\",
    ".-. .-. .-.",
    "|+| |+| |-|",
    "'-' '-' '-'",
  ];
  if (step < 0) return lines;
  if (step >= 21) put(lines, 1, 5, "!");
  [0, 4, 8].forEach((col, i) => {
    if (step >= 6 + i * 5) return;
    for (let row = 5; row < 8; row++) put(lines, row, col, "   ");
    put(lines, 3, [2, 5, 8][i], " ");
    put(lines, 4, [1, 5, 9][i], " ");
  });
  return lines;
};

// A landscape is painted a stroke at a time.
const PAINTING = [" o     ", "   /\\  ", "/\\/  \\/"];
const easel: Draw = (step) => {
  const strokes = step < 0 ? Infinity : step;
  const painted = PAINTING.map((row, r) =>
    [...row]
      .map((ch, c) => (strokes >= (2 - r) * 7 + c ? ch : " "))
      .join("")
  );
  return [
    "     |",
    " .---+---.",
    ...painted.map((row) => ` |${row}|`),
    " '---+---'",
    "    /|\\",
    "   / | \\",
    "  /  |  \\",
  ];
};

// A page drops into the box and comes out as something with a price.
const PAGE = [".---.", "|== |", "|=  |", "|== |", "'---'"];
const box: Draw = (step) => {
  const lines = [
    "",
    "",
    "",
    " .-------.",
    " |_______|",
    " |       |",
    " |       |",
    " '-------'",
  ];
  const top =
    step < 0 ? 0 : step < 10 ? step >> 1 : step < 20 ? 5 : (step - 26) >> 1;
  PAGE.forEach((row, i) => {
    if (top + i >= 0 && top + i < 4) put(lines, top + i, 3, row);
  });
  const price = step < 0 || step >= 14 ? "$" : " ";
  put(lines, 6, 5, price);
  if (step >= 14 && step < 20) put(lines, 6, 3, "+ $ +");
  return lines;
};

// A website puts itself together.
const SITE = [" .--. == ", " '--' =  ", " ======= ", " [==]    "];
const website: Draw = (step) => {
  const built = step < 0 ? Infinity : step * 2;
  return [
    ".---------.",
    "| o o o   |",
    "|---------|",
    ...SITE.map(
      (row, r) =>
        `|${[...row]
          .map((ch, c) => (built >= r * 9 + c ? ch : " "))
          .join("")}|`
    ),
    "'---------'",
  ];
};

// A question, someone typing, an answer.
const chat: Draw = (step) => {
  const typed = step < 0 ? 3 : step >> 1 > 7 ? 3 : (step >> 1) % 4;
  const answer = step >= 16 ? " yes " : ` ${".".repeat(typed).padEnd(3)} `;
  return [
    ".-----.",
    "| ??? |",
    "|/----'",
    "",
    "    .-----.",
    `    |${answer}|`,
    "    '----\\|",
  ];
};

// Light comes up off an open book.
const RAYS = [
  ["", "     .", "    ' '"],
  ["", "    \\|/", "    ' '"],
  ["   \\ | /", "  -- * --", "    ' '"],
  [" \\   |   /", "-  - * -  -", "   ' ' '"],
];
const book: Draw = (step) => [
  ...RAYS[step < 0 ? 2 : [0, 1, 2, 3, 2, 3, 2][Math.min(step >> 2, 6)]],
  " .--. .--.",
  "/    V    \\",
  "| == | == |",
  "| =  | == |",
  "|__  |  __|",
  "   '-^-'",
];

// The Latin turns into English a letter at a time, and back.
const scroll: Draw = (step) => {
  const done = step < 0 ? 0 : Math.min(step >> 1, 5, (25 - step) >> 1);
  const word = "LIGHT".slice(0, done) + "LUX  ".slice(done);
  return [
    " _________",
    "(_________)",
    ` | ${word} |`,
    " | ===== |",
    " | ===   |",
    " | ====  |",
    " |_______|",
    "(_________)",
  ];
};

// The bell rings and the window lights up.
const chapel: Draw = (step) => {
  const lines = [
    "     +",
    "    / \\",
    "   /   \\",
    "  /  o  \\",
    " /_______\\",
    " |  .-.  |",
    " |  | |  |",
    " |__|_|__|",
  ];
  if (step < 0) return lines;
  put(lines, 3, 5, step % 8 < 4 ? "*" : "o");
  if (step % 8 < 4) {
    put(lines, 0, 3, "(");
    put(lines, 0, 7, ")");
  } else {
    put(lines, 0, 1, "(");
    put(lines, 0, 9, ")");
  }
  return lines;
};

// The days go by until a feast.
const calendar: Draw = (step) => {
  const lines = [
    " _o_____o_",
    "|         |",
    "|=========|",
    "| . . . . |",
    "| . . + . |",
    "| . . . . |",
    "'---------'",
  ];
  if (step < 0) return lines;
  const day = Math.min(step >> 1, 6);
  put(lines, 4, 6, ".");
  put(lines, 3 + (day >> 2), 2 + (day % 4) * 2, "+");
  if (day === 6 && step % 4 < 2) put(lines, 4, 5, "(+)");
  return lines;
};

// The sand runs out and the glass turns over. Eight grains; five have fallen.
const TOP = [
  [1, 5],
  [1, 4],
  [1, 6],
  [1, 3],
  [1, 7],
  [2, 5],
  [2, 4],
  [2, 6],
];
const BOTTOM = [
  [6, 5],
  [6, 4],
  [6, 6],
  [6, 3],
  [6, 7],
  [5, 5],
  [5, 4],
  [5, 6],
];
const glass: Draw = (step) => {
  if (step >= 10 && step < 14) {
    return [
      "",
      "",
      ".-.     .-.",
      "| |'-.-'| |",
      "| |:: ::| |",
      "| |.-'-.| |",
      "'-'     '-'",
    ];
  }
  const fallen =
    step < 0
      ? 5
      : step < 10
        ? Math.min(5 + Math.floor(step / 3), 8)
        : (step - 14) >> 1;
  const lines = [
    " .=======.",
    "  \\     /",
    "   \\   /",
    "    \\ /",
    "    / \\",
    "   /   \\",
    "  /     \\",
    " '======='",
  ];
  const sand = [...TOP.slice(fallen), ...BOTTOM.slice(0, fallen)];
  for (const [r, c] of sand) put(lines, r, c, ":");
  if (fallen < 8) {
    put(lines, 3, 5, step % 2 ? ":" : ".");
    put(lines, 4, 5, step % 2 ? "." : ":");
  }
  return lines;
};

// A tree grows from its roots up.
const tree: Draw = (step) => {
  const lines = [
    '   .-"-.',
    " .(  .  ).",
    "(  .   .  )",
    " '-._ _.-'",
    "    | |",
    "    | |",
    "___/   \\___",
    "  / /|\\ \\",
    " ' ' | ' '",
  ];
  const grown = step < 0 ? ROWS : 1 + (step >> 1);
  return lines.map((row, r) => (r >= ROWS - grown ? row : ""));
};

const drawings: Record<string, Draw> = {
  peritus: lens,
  "cognita-mcp": shelf,
  logica: argument,
  "studio-apply": easel,
  importo: box,
  acta: website,
  aiserve247: chat,
  lumen: book,
  lingua: scroll,
  servite: chapel,
  festa: calendar,
  altum: glass,
  origin: tree,
};

export const hasMark = (slug: string) => Object.hasOwn(drawings, slug);

export function drawMark(slug: string, step: number) {
  const lines = drawings[slug](step);
  // A space, as the browser drops an empty last row.
  return Array.from({ length: ROWS }, (_, i) => lines[i] || " ").join("\n");
}
