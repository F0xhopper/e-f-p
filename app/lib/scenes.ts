import {
  bay,
  castle,
  cat,
  cathedral,
  hilt,
  motto,
  rider,
  sea,
  ship,
  tip,
} from "./art";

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

// The whole sword at rest, for where the page's own layout can't stretch it.
export function drawSword(width: number) {
  const blade = rows(drawBlade(0, -1));
  put(blade, 4, 2, ` ${motto} `);
  const end = rows(tip);
  return rows(hilt)
    .map((row, i) => {
      const middle = (blade[i] ?? "").slice(0, width - 25).padEnd(width - 25);
      return row.padEnd(16) + middle + end[i];
    })
    .join("\n");
}

// Poked, the motto turns into another a letter at a time, and back.
const MOTTOES = [
  "+ ORA ET LABORA +",
  "+ VERITAS VINCIT +",
  "+ SOLI DEO GLORIA +",
];

export function drawMotto(since: number, pokes: number) {
  if (since < 0) return motto;
  const other = MOTTOES[(pokes - 1) % MOTTOES.length];
  const width = Math.max(motto.length, other.length);
  const done = since < GLINT / 2 ? since : GLINT - since;
  return (
    other.slice(0, done) + motto.padEnd(width).slice(done, width)
  ).trimEnd();
}

/* The cat: it blinks, flicks its tail and watches the pointer. */

export const MEOW = 16;
const WORDS = ["meow", "mrrp", "purr", "miau"];

const TAILS = [
  ["   _", "  ( \\", "  ) )", " / /", "/ /", "-'"],
  ["    _", "   / )", " ( (", "\\ \\", " ) )", "--'"],
];
const TAIL_AT = [11, 11, 12, 12, 12, 12];

export function drawCat(
  t: number,
  since: number,
  look: number,
  pokes: number
) {
  const lines = rows(cat);
  const awake = since >= 0;
  const blink = t % 47 > 44 || t % 141 === 41;
  const eye = awake ? "^" : blink ? "-" : "o";
  lines[3] = " (         )";
  put(lines, 3, 4 + look, eye);
  put(lines, 3, 8 + look, eye);
  const swish = awake ? since % 6 < 3 : t % 50 > 30 && t % 50 < 42;
  const tail = TAILS[swish ? 1 : 0];
  tail.forEach((piece, i) => {
    lines[6 + i] = lines[6 + i].slice(0, TAIL_AT[i]);
    put(lines, 6 + i, TAIL_AT[i], piece);
  });
  if (awake) put(lines, 0, 11, WORDS[pokes % WORDS.length]);
  return lines.join("\n");
}

/* The aqueduct: water runs along the top to the castle, over an inscription. */

export function drawAqueduct(t: number) {
  const lines = rows(bay).map((row) => row.repeat(10));
  // Under the cat, and as wide as four stones.
  put(lines, 1, 12, "| FESTINA LENTE ");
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

/* The rider: now and then a knight crosses the aqueduct to the castle, where the
   gate opens for him. */

const RIDE_EVERY = 600;
const SETS_OFF = 50;
// From beyond the left edge at the page's widest to out of sight behind the keep.
const ROAD = 112;

// How far he is from the right, in characters, or null when he is not out.
export function drawRider(t: number) {
  const at = (t % RIDE_EVERY) - SETS_OFF;
  if (at < 0 || at > ROAD) return null;
  const lines = rows(rider);
  put(lines, 0, 5, flag(t));
  if (Math.floor(at / 2) % 2) lines[5] = "  |/'----\\|";
  return { text: lines.join("\n"), right: 1 + ROAD - at };
}

// Ticks since he reached the castle, as the gate counts them, or -1.
export function sinceArrival(t: number) {
  const at = (t % RIDE_EVERY) - SETS_OFF - ROAD;
  return at >= 0 && at < GATE ? at : -1;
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
