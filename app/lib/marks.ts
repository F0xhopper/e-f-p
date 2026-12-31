// A small drawing for each project, by slug, that acts out what the project does.
// `step` counts through one showing, 0 to SHOW - 1; at rest it is -1. All are
// fifteen rows, which is ten lines of text, and at most eighteen characters wide.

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

// One book is pulled up out of the row and slides back. Another leans on the
// last of them.
const BOOKS = [
  art(String.raw`
.--.
|==|
|  |
|  |
|()|
|  |
|  |
|  |
|  |
|==|
|  |
|  |
|__|
`),
  art(String.raw`
.-.
|~|
|~|
| |
| |
| |
| |
| |
|~|
|_|
`),
  art(String.raw`
.-.
| |
|=|
| |
| |
| |
| |
| |
|=|
| |
| |
|_|
`),
];
// The one that is pulled, counting from the left.
const PULLED = 1;
const LEANING = art(String.raw`
__
\-\
 \ \
  \ \
   \ \
    \-\
     \_\
`);
const shelf: Draw = (step) => {
  const up = step < 0 ? 0 : Math.min(step >> 1, 3, (SHOW - 1 - step) >> 1);
  const lines = Array<string>(ROWS).fill("");
  let col = 0;
  BOOKS.forEach((book, i) => {
    const top = 13 - book.length - (i === PULLED ? up : 0);
    book.forEach((row, r) => put(lines, top + r, col, row));
    col += book[0].length;
  });
  LEANING.forEach((row, r) => put(lines, 6 + r, col, row));
  lines[13] = "==================";
  lines[14] = "  \\|          |/";
  return lines;
};

// The claim comes first, then what supports it, what stands against it, and
// last the answer to that.
const ARGUMENT = art(String.raw`
  .-----------.
  | == ====   |
  | ==== == ? |
  '-----+-----'
        |
  .-----+-----.
  |     |     |
.-+-. .-+-. .-+-.
|== | |===| |== |
| + | | + | | - |
'---' '---' '-+-'
              |
            .-+-.
            | - |
            '---'
`);
const argument: Draw = (step) => {
  const lines = [...ARGUMENT];
  if (step < 0) return lines;
  if (step >= 22) put(lines, 2, 12, "!");
  const shown = [5, 9, 13].filter((at) => step >= at).length;
  for (let i = shown; i < 3; i++) {
    for (let row = 7; row < 11; row++) put(lines, row, i * 6, "     ");
    put(lines, 6, 2 + i * 6, " ");
  }
  if (shown === 0) {
    lines[4] = lines[5] = "";
    put(lines, 3, 8, "-");
  }
  if (shown === 1) lines[5] = "  .-----'";
  if (shown === 2) lines[5] = "  .-----+";
  if (step < 17) {
    for (let row = 11; row < ROWS; row++) lines[row] = "";
    if (shown === 3) put(lines, 10, 14, "-");
  }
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

// A page drops into the open box, and a price tag comes up on its side.
const BOX = art(String.raw`



\                /
 \              /
  \____________/
   |          |
   |          |
   |          |
   |          |
   |          |
   |__________|
`);
const PAGE = [".------.", "| .--. |", "| |/\\| |", "| '--' |", "| ==== |", "| ===  |"];
const TAG = [" .---.", "/o $ |", "\\ == |", " '---'"];
// The row of the box's rim. What the page has below it is inside.
const RIM = 5;
const box: Draw = (step) => {
  const lines = [...BOX];
  const top =
    step < 0 ? 0 : step < 12 ? step >> 1 : step < 20 ? 6 : 26 - step;
  PAGE.forEach((row, i) => {
    if (top + i < RIM) put(lines, top + i, 5, row);
  });
  if (top < RIM) {
    put(lines, RIM, 5, "|");
    put(lines, RIM, 12, "|");
  }
  if (step < 0 || step >= 14) TAG.forEach((row, i) => put(lines, 7 + i, 6, row));
  if (step >= 14 && step < 20) {
    put(lines, 8, 1, "-");
    put(lines, 8, 16, "-");
  }
  return lines;
};

// A website puts itself together.
const SITE = [
  " ()       = = = ",
  "                ",
  " ====    .----. ",
  " ======  | o  | ",
  " =====   |/\\/\\| ",
  " [==]    '----' ",
  "                ",
  " ---  ---  ---  ",
  " ==   ===  ==   ",
];
const website: Draw = (step) => {
  const built = step < 0 ? Infinity : step * 7;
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
    |            |
    \________  __/
             \|
`);
const chat: Draw = (step) => {
  const lines = [...CHAT];
  if (step < 0 || step >= 16) {
    put(lines, 8, 7, "==== ===");
    put(lines, 9, 7, "=== ==");
    put(lines, 10, 7, "=====");
  } else {
    put(lines, 8, 7, "o ".repeat((step >> 1) % 4));
  }
  return lines;
};

// Light comes up off an open book.
const RAYS = [
  ["", "", "", "", "        .", "       ' '"],
  ["", "", "", "      \\ | /", "     -  *  -", "       ' '"],
  ["", "        |", "    '.  |  .'", "      .-\"-.", "  --- ( * ) ---", "      '-.-'"],
  [
    "        |",
    "   \\    |    /",
    "    '.  |  .'",
    "      .-\"-.",
    "----- ( * ) -----",
    "      '-.-'",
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

// The days go by until a feast.
const CALENDAR = art(String.raw`
    _         _
 .-| |-------| |-.
 | |_|       |_| |
 |     FESTA     |
 |---------------|
 | . . . . . . . |
 |               |
 | . . . . . . . |
 |               |
 | . . . . . . . |
 |            ___|
 | . . . . . /  /
 '-----------'-' 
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

// A light passes down a scanned page and leaves clean lines behind it. At rest it
// is halfway; it goes on to the end, and then starts the next page.
const PAPER = art(String.raw`
  .----------.__
  |          |  \
  |          '---|
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  |              |
  '--------------'
`);
const CLEAN = ["=====", "", "=========", "=======", "=========", "====", "", "========", "=========", "======"];
const BLURRED = ["=.:'=", "", ".=' :~=.'", "='.:= ~", "~=. '=:.=", ":=.'", "", "='.~ =:.", ".:= '~=.=", "=~.':="];
const HALFWAY = 7;
const scan: Draw = (step) => {
  const lines = [...PAPER];
  const at = step < 0 ? HALFWAY : 1 + ((HALFWAY - 1 + (step >> 1)) % 13);
  CLEAN.forEach((clean, i) => {
    const row = i + 2;
    put(lines, row, 5, row < at ? clean : BLURRED[i]);
  });
  lines[at] = "o================o";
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
  "webhq-chatbot": chat,
  lumen: book,
  lingua: scroll,
  festa: calendar,
  rebind: scan,
  altum: glass,
  origin: tree,
};

export const hasMark = (slug: string) => Object.hasOwn(drawings, slug);

export function drawMark(slug: string, step: number) {
  const lines = drawings[slug](step);
  // A space, as the browser drops an empty last row.
  return Array.from({ length: ROWS }, (_, i) => lines[i] || " ").join("\n");
}
