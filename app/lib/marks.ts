// A small drawing for each project, by slug, that acts out what the project does.
// `step` counts through one showing, 0 to SHOW - 1; at rest it is -1. They are set
// in smaller type than the page, so that fifteen rows of eighteen characters take
// up six lines of text and eleven characters.

export const SHOW = 26;
const ROWS = 15;
export const MARK_WIDTH = 18;

type Draw = (step: number) => string[];

const art = (text: string) => text.split("\n").slice(1, -1);

function put(lines: string[], row: number, col: number, text: string) {
  if (row < 0 || row >= lines.length) return;
  const line = lines[row].padEnd(MARK_WIDTH);
  lines[row] = line.slice(0, col) + text + line.slice(col + text.length);
}

// A lens passes over lines of text. They repeat every 13 characters, which is
// how far it gets in one showing, so it ends where it began.
const SOURCES = [
  "=== = === == ",
  "== ==== = == ",
  "= === == === ",
  "==== == = == ",
  "== = ==== == ",
];
const LENS = art(String.raw`
    .-"""""-.
  .'         '.
 /             \
|               |
|               |
|               |
 \             /
  '.         .'
    '-.___.-'\\
            \\\\
             \\\\
              \\\\
               '-'
`);
const lens: Draw = (step) => {
  const at = Math.max(step, 0) >> 1;
  const lines = [...LENS];
  SOURCES.forEach((source, i) => {
    const width = [9, 11, 11, 11, 9][i];
    const text = (source + source).slice(at, at + width);
    put(lines, 2 + i, 8 - (width >> 1), text);
  });
  return lines;
};

// One book slides up out of the shelf and back.
const BOOKS = [
  [".--.", "|==|", "|  |", "|  |", "|()|", "|  |", "|  |", "|==|", "|__|"],
  [".-.", "|#|", "|#|", "| |", "| |", "| |", "|#|", "|_|"],
  [".---.", "|===|", "| + |", "|   |", "|   |", "|   |", "|   |", "|   |", "|===|", "|___|"],
  [".--.", "|  |", "|~~|", "|~~|", "|  |", "|  |", "|__|"],
];
const shelf: Draw = (step) => {
  const up = step < 0 ? 0 : [0, 1, 2, 3, 3, 2, 1][Math.min(step >> 2, 6)];
  const lines = Array<string>(15).fill("");
  let col = 1;
  BOOKS.forEach((book, i) => {
    const top = 13 - book.length - (i === 2 ? up : 0);
    book.forEach((row, r) => put(lines, top + r, col, row));
    col += book[0].length;
  });
  lines[13] = "==================";
  lines[14] = "  \\|          |/";
  return lines;
};

// The claim comes first, then what supports it and what stands against it.
const ARGUMENT = art(String.raw`
  .-----------.
  | == ====   |
  | ==== == ? |
  '-----+-----'
        |
  .-----+-----.
  |     |     |
.-+--..-+--..-+--.
|=== ||====||== =|
|== =||==  ||=== |
|  + ||  + ||  - |
'----''----''----'
`);
const argument: Draw = (step) => {
  const lines = [...ARGUMENT];
  if (step < 0) return lines;
  if (step >= 21) put(lines, 2, 12, "!");
  const shown = [6, 11, 16].filter((at) => step >= at).length;
  for (let i = shown; i < 3; i++) {
    for (let row = 7; row < 12; row++) put(lines, row, i * 6, "      ");
    put(lines, 6, 2 + i * 6, " ");
  }
  if (shown === 0) lines[4] = lines[5] = "";
  if (shown === 1) lines[5] = "  .-----'";
  if (shown === 2) lines[5] = "  .-----+";
  return lines;
};

// A landscape is painted a stroke at a time.
const EASEL = art(String.raw`
       .--.
 .-----'--'-----.
 |              |
 |              |
 |              |
 |              |
 |              |
 |              |
 '--------------'
 [==============]
    // |  | \\
   //  |  |  \\
  //   |  |   \\
 //    |__|    \\
`);
const PAINTING = [
  "   .-.        ",
  "  (   )   /\\  ",
  "   '-' /\\/ ^\\ ",
  "  _/\\_/ ^\\   \\",
  "_/   ~~~~~~~~~",
  "  ~~~~~  ~~~~ ",
];
const easel: Draw = (step) => {
  const lines = [...EASEL];
  const strokes = step < 0 ? Infinity : step * 4;
  PAINTING.forEach((row, r) => {
    const done = Math.max(0, Math.min(14, strokes - r * 14));
    put(lines, 2 + r, 2, row.slice(0, done));
  });
  return lines;
};

// A page drops into the box and comes out as something with a price.
const BOX = art(String.raw`



 .__          __.
 |\_'========'_/|
 | \__________/ |
 |              |
 |              |
 |              |
 |              |
 |              |
 '--------------'
`);
const PAGE = [".------.", "| .--. |", "| |/\\| |", "| '--' |", "| ==== |", "| ===  |"];
const TAG = [" .---.", "/o $ |", "\\ == |", " '---'"];
const box: Draw = (step) => {
  const lines = [...BOX];
  const top =
    step < 0 ? 0 : step < 12 ? step >> 1 : step < 20 ? 6 : 26 - step;
  PAGE.forEach((row, i) => {
    if (top + i < 5) put(lines, top + i, 5, row);
  });
  if (step < 0 || step >= 14) TAG.forEach((row, i) => put(lines, 7 + i, 6, row));
  if (step >= 14 && step < 20) {
    put(lines, 8, 3, "-");
    put(lines, 8, 14, "-");
  }
  return lines;
};

// A website puts itself together.
const SITE = [
  " ()=     = = == ",
  "                ",
  " ======= .----. ",
  " =====   | o  | ",
  " ======  |/\\/\\| ",
  " [===]   '----' ",
  "                ",
  " .--. .--. .--. ",
  " |==| |==| |==| ",
  " '--' '--' '--' ",
];
const website: Draw = (step) => {
  const built = step < 0 ? Infinity : step * 8;
  return [
    ".----------------.",
    "| o o o  (_____) |",
    "|----------------|",
    ...SITE.map(
      (row, r) => `|${row.slice(0, Math.max(0, built - r * 16)).padEnd(16)}|`
    ),
    "'----------------'",
  ];
};

// A question, someone typing, an answer.
const CHAT = art(String.raw`
 .----------.
/            \
|  == ====   |
|  ===== ?   |
\_  ________/
  |/
     .----------.
    /            \
    |            |
    |            |
    \________  __/
             \|
`);
const chat: Draw = (step) => {
  const lines = [...CHAT];
  if (step < 0 || step >= 16) {
    put(lines, 8, 7, "==== ===");
    put(lines, 9, 7, "=== ==");
  } else {
    put(lines, 8, 7, "o ".repeat((step >> 1) % 4));
  }
  return lines;
};

// Light comes up off an open book.
const RAYS = [
  ["", "", "", "", "        .", "       ' '"],
  ["", "", "", "      \\ | /", "     -  *  -", "       ' '"],
  ["", "        |", "    '.  |  .'", "      .-\"-.", "  --- ( * ) ---", "      '- -'"],
  [
    "        |",
    "   \\    |    /",
    "    '.  |  .'",
    "      .-\"-.",
    "----- ( * ) -----",
    "    . '- -' .",
  ],
];
const BOOK = art(String.raw`
  .-"""-. .-"""-.
 /       Y       \
 | ===== | ===== |
 | ====  | ===== |
 | ===== | ===   |
 | ===   | ===== |
 |_.---._|_.---._|
 '------.|.------'
`);
const book: Draw = (step) => [
  ...RAYS[step < 0 ? 3 : [0, 1, 2, 3, 2, 3, 3][Math.min(step >> 2, 6)]],
  ...BOOK,
];

// The Latin turns into English a letter at a time, and back.
const SCROLL = art(String.raw`
   .----------.
o==|          |==o
   '----------'
   |          |
   |          |
   |  ======  |
   |  ====    |
   |  ======  |
   |  =====   |
   |  ===     |
   |          |
   .----------.
o==|          |==o
   '----------'
`);
const scroll: Draw = (step) => {
  const lines = [...SCROLL];
  const done = step < 0 ? 0 : Math.min(step >> 1, 5, (25 - step) >> 1);
  put(lines, 3, 6, "LIGHT".slice(0, done) + "LUX  ".slice(done));
  return lines;
};

// The bell swings and the rose window lights up.
const CHAPEL = art(String.raw`
        +
       /^\
      / ^ \
     /_____\
     | .-. |
     | |A| |
    _|_|o|_|_
   /    _    \
  /   /' '\   \
 /____\._./____\
 | .-.  _  .-. |
 | |#| / \ |#| |
 | |#| | | |#| |
 |_____|_|_____|
`);
const chapel: Draw = (step) => {
  const lines = [...CHAPEL];
  if (step < 0) return lines;
  const left = step % 8 < 4;
  put(lines, 6, 8, left ? "," : "`");
  put(lines, 5, left ? 2 : 12, left ? "((" : "))");
  put(lines, 8, 7, left ? "*" : "'");
  put(lines, 8, 8, left ? "*" : " ");
  put(lines, 8, 9, left ? "*" : "'");
  return lines;
};

// The days go by until a feast.
const CALENDAR = art(String.raw`
    _         _
 .-| |-------| |-.
 | |_|       |_| |
 |     FESTA     |
 |===============|
 | . . . . . . . |
 |               |
 | . . . . . . . |
 |               |
 | . . . . . . . |
 |               |
 | . . . . . . . |
 '---------------'
`);
const calendar: Draw = (step) => {
  const lines = [...CALENDAR];
  const day = step < 0 ? 18 : Math.min(step, 18);
  const row = 5 + Math.floor(day / 7) * 2;
  const col = 3 + (day % 7) * 2;
  if (day < 18) put(lines, row, col, "o");
  else put(lines, row, col - 1, step >= 0 && step % 4 < 2 ? " + " : "(+)");
  return lines;
};

// The sand runs out and the glass turns over.
const GLASS = art(String.raw`
 .==============.
 '-+----------+-'
   | |      | |
   | |      | |
   | \      / |
   |  '.  .'  |
   |    ||    |
   |  .'  '.  |
   | /      \ |
   | |      | |
   | |      | |
 .-+----------+-.
 '=============='
`);
const TURNING = art(String.raw`



.-.            .-.
| |============| |
| |----.  .----| |
| |:::  ''  :::| |
| |:::. .. .:::| |
| |----'  '----| |
| |============| |
'-'            '-'
`);
// Where the sand lies, from the first row to go to the last, and to fill.
const UPPER = [
  [2, 6, 6],
  [3, 6, 6],
  [4, 6, 6],
  [5, 8, 2],
];
const LOWER = [
  [10, 6, 6],
  [9, 6, 6],
  [8, 6, 6],
  [7, 8, 2],
];
const glass: Draw = (step) => {
  if (step >= 10 && step < 14) return TURNING;
  const fallen =
    step < 0 ? 2 : step < 10 ? Math.min(2 + (step >> 2), 4) : (step - 14) >> 2;
  const lines = [...GLASS];
  UPPER.slice(fallen).forEach(([r, c, n]) => put(lines, r, c, ":".repeat(n)));
  if (fallen < 4) {
    for (let r = 7; r <= 10; r++) put(lines, r, 8, (r + step) % 2 ? ":" : ".");
  }
  LOWER.slice(0, fallen).forEach(([r, c, n]) =>
    put(lines, r, c, ":".repeat(n))
  );
  return lines;
};

// A tree grows from its roots up.
const TREE = art(String.raw`
     .-"""-.
  .-'  . '  '-.
 /  '   .  '   \
(  .  '   '  .  )
(  ' \  .  / '  )
 '-._ \ ' / _.-'
     '.\ /.'
       | |
       | |
       | |
 __.--'   '--.__
   .-'/ | \'-.
 .' .' /|\ '. '.
'  /  / | \  \  '
`);
const tree: Draw = (step) => {
  const hidden = step < 0 ? 0 : TREE.length - 1 - Math.floor(step * 0.75);
  return TREE.map((row, r) => (r >= hidden ? row : ""));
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
