import { cathedral } from "./art";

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
