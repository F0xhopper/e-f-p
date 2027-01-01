"use client";

import { BELLS, drawCathedral } from "../lib/scenes";
import { useScene } from "./useScene";

export function Cathedral() {
  const { ref, poke, t, since } = useScene(BELLS);
  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A gothic cathedral">
      <pre className="ascii w-[17ch]">{drawCathedral(t, since)}</pre>
    </div>
  );
}
