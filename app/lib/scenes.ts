import { cathedral, sea, ship } from "./art";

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
