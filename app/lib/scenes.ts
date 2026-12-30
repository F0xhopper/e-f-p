import { bay, castle, cat, cathedral, hourglass, sea, ship } from "./art";

// Each function draws one frame of a drawing. `t` counts ticks; `since` counts
// ticks from when the drawing was last poked, or is -1 when it is at rest.
// Frame 0 is what the server sends, and all that people who prefer reduced
// motion see until they poke something.

export const TICK = 120;

const rows = (art: string) => art.split("\n");

// Writes text over a row, starting at a column.
function put(lines: string[], row: number, col: number, text: string) {
  const line = lines[row].padEnd(col + text.length);
  lines[row] = line.slice(0, col) + text + line.slice(col + text.length);
}

const flag = (t: number) => ["|>", "|)", "|~", "|)"][Math.floor(t / 4) % 4];

/* The sea: stars twinkle and each line of waves drifts at its own speed. */

const CREST = "~~~~~~~-~~~~~~~~~~~-~~~~~~-";
const SWELL = "  ~~~    ~~~~~~~ ~~   ~~~~~";
const DEEP = "~~~~~~~ ~~   ~~~~~  ~~~    ";
const drift = (wave: string, by: number) =>
  Array.from(
    { length: 120 },
    (_, c) => wave[(((c + by) % wave.length) + wave.length) % wave.length]
  ).join("");

export function drawSea(t: number) {
  const lines = rows(sea);
  for (let r = 0; r < 7; r++) {
    lines[r] = [...lines[r]]
      .map((ch, c) => {
        if (ch === " ") return ch;
        const phase = (t + c * 13 + r * 7) % 60;
        if (t === 0 || phase > 7) return ch;
        return ch === "." ? (phase > 1 && phase < 6 ? "+" : "'") : ".";
      })
      .join("");
  }
  lines[9] = drift(CREST, Math.floor(t / 3));
  lines[10] = drift(SWELL, -Math.floor(t / 5));
  lines[11] = drift(DEEP, Math.floor(t / 7));
  return lines.join("\n");
}

export const SAIL = 60;

// The ship rides up and down by a row. Poked, it sails off to the right and
// comes back round from the left; `shift` is how far, in characters.
export function drawShip(t: number, since: number) {
  const lines = rows(ship);
  put(lines, 0, 14, flag(since < 0 ? t : t * 2));
  if (Math.floor(t / 9) % 2 === 1) lines.unshift("");
  const out = Math.max(0, since) * 2;
  return {
    text: lines.slice(0, 12).join("\n"),
    shift: out <= 48 ? out : out - 2 * SAIL,
  };
}

/* The sword: light runs down the blade. */

export const GLINT = 50;

export function drawBlade(t: number, since: number) {
  const at = since >= 0 ? since * 4 : ((t + 1) % 90) * 4;
  const edge = "-".repeat(160);
  const flat = "=".repeat(160);
  const lines = ["", "", "", edge, flat, edge];
  if (t > 0 || since >= 0) {
    put(lines, 3, at + 2, "==");
    put(lines, 4, at + 1, "-*-");
    put(lines, 5, at, "==");
  }
  return lines.join("\n");
}

// The motto turns into English a letter at a time, and back.
export function drawMotto(motto: string, english: string, since: number) {
  if (since < 0) return motto;
  const width = Math.max(motto.length, english.length);
  const done = since < GLINT / 2 ? since : GLINT - since;
  return (
    english.slice(0, done) + motto.padEnd(width).slice(done, width)
  ).trimEnd();
}

/* The hourglass: twelve grains fall, then it turns over. */

const GRAINS = 12;
const FALL = 9;
const TURN = 8;
export const HOURGLASS_CYCLE = GRAINS * FALL + TURN;

const onItsSide = [
  "",
  "",
  ".=.           .=.",
  "| |'.       .'| |",
  "| |:::.   .   | |",
  "| |::::'.'    | |",
  "| |::::.'.    | |",
  "| |:::'   '   | |",
  "| |.'       '.| |",
  "'='           '='",
  "",
  "",
];

// Columns of a row's sand, from the middle outwards.
const spread = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    i % 2 ? 8 - (i + 1) / 2 : 8 + i / 2
  );
const TOP = [...spread(7).map((c) => [3, c]), ...spread(5).map((c) => [4, c])];
const BOTTOM = [
  ...spread(7).map((c) => [9, c]),
  ...spread(5).map((c) => [8, c]),
];

export function drawHourglass(t: number, since: number) {
  // It starts part-way through, so the still frame has sand in both halves.
  const tick =
    since >= 0 ? since : (t + TURN + 4 * FALL) % HOURGLASS_CYCLE;
  if (tick < TURN) return onItsSide.join("\n");
  const fallen = Math.min(GRAINS, Math.floor((tick - TURN) / FALL));
  const lines = rows(hourglass);
  for (const [r, c] of TOP.slice(0, fallen)) put(lines, r, c, " ");
  BOTTOM.forEach(([r, c], i) => put(lines, r, c, i < fallen ? ":" : " "));
  put(lines, 9, 4, " ");
  put(lines, 9, 12, " ");
  for (let r = 5; r < 9; r++) {
    if (r === 8 && fallen > 7) continue;
    put(lines, r, 8, (t + r) % 2 ? ":" : ".");
  }
  return lines.join("\n");
}

/* The cat: asleep, breathing. Poked, it wakes, looks round and nods off. */

export const MEOW = 26;
const WORDS = ["mrrp?", "meow.", "purr.", "miau."];

// Each z rises from the cat's head and fades out at the top.
const SNORES = [
  [2, 12, "z"],
  [1, 14, "z"],
  [0, 16, "Z"],
] as const;

export function drawCat(
  t: number,
  since: number,
  look: number,
  pokes: number
) {
  const lines = rows(cat);
  if (since >= 0) {
    // The eyes open, and in the last few ticks it blinks its way back to sleep.
    const drowsy = since > MEOW - 8 && since % 4 < 2;
    const eye = since < 1 || drowsy ? "-" : "o";
    lines[5] = " (         )" + lines[5].slice(12);
    put(lines, 5, 4 + look, eye);
    put(lines, 5, 8 + look, eye);
    if (since > 1 && since < 16) put(lines, 1, 11, WORDS[pokes % WORDS.length]);
    return lines.join("\n");
  }
  if (Math.floor(t / 14) % 2) put(lines, 2, 18, '.-"""""""-.');
  const snore = Math.floor(t / 8) % 5;
  for (const [i, [row, col, z]] of SNORES.entries()) {
    if (t === 0 || (snore >= i && snore < i + 3)) put(lines, row, col, z);
  }
  return lines.join("\n");
}

/* The aqueduct: water runs along the top to the castle. */

export function drawAqueduct(t: number) {
  const lines = rows(bay).map((row) => row.repeat(10));
  if (t > 0) {
    lines[0] = [...lines[0]]
      .map((ch, c) => ((((c - Math.floor(t / 2)) % 8) + 8) % 8 < 3 ? "~" : ch))
      .join("");
  }
  return lines.join("\n");
}

// Poked, the gate goes up, a knight looks out, and it comes down again.
export const GATE = 60;
const KNIGHT = ["  o  ", " /|\\ ", " / \\ "];

export function drawCastle(t: number, since: number) {
  const lines = rows(castle);
  put(lines, 0, 11, flag(t));
  const up =
    since < 0 ? 0 : Math.min(4, Math.floor(Math.min(since, GATE - since) / 3));
  for (let i = 0; i < up; i++) {
    const row = 14 - i;
    put(lines, row, 9, KNIGHT[2 - i] ?? "     ");
  }
  return lines.join("\n");
}

/* The cathedral: the rose window glimmers and birds cross between the spires. */

export const BELLS = 48;

export function drawCathedral(t: number, since: number) {
  const lines = rows(cathedral);
  const glow = Math.floor(t / 6) % 4;
  put(lines, 12, 15, ["--=##=--", "--=**=--", "-==##==-", "--=++=--"][glow]);
  if (t > 0) {
    [0, 5, 9].forEach((gap, i) => {
      const c = (Math.floor(t / 2) % 60) - gap;
      const r = 1 + i;
      if (c < 0 || c > 37 || (lines[r][c] ?? " ") !== " ") return;
      put(lines, r, c, Math.floor(t / 3 + i) % 2 ? "v" : "-");
    });
  }
  if (since >= 0 && since % 16 < 11) put(lines, 5, 17, "dong");
  return lines.join("\n");
}
