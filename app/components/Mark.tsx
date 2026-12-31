"use client";

import { useEffect } from "react";
import { SHOW, drawMark } from "../lib/marks";
import { useScene } from "./useScene";

// How many marks take turns before the first shows again: about a screenful.
const TURNS = 7;

// A project's small drawing. It acts out its scene when its turn comes, and
// straight away when the project is hovered, focused or clicked.
export default function Mark({ slug, turn }: { slug: string; turn: number }) {
  const { ref, poke, t, since } = useScene(slug, SHOW);

  useEffect(() => {
    const card = ref.current?.closest("li");
    if (!card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const show = () => {
      if (!still.matches) poke();
    };
    card.addEventListener("pointerenter", show);
    card.addEventListener("focusin", show);
    return () => {
      card.removeEventListener("pointerenter", show);
      card.removeEventListener("focusin", show);
    };
  }, [ref, poke]);

  // The first few ticks are a pause, so nothing moves as the page appears.
  const idle = (t % (TURNS * SHOW)) - (turn % TURNS) * SHOW - SHOW / 2;
  const step = since >= 0 ? since : idle >= 0 && idle < SHOW ? idle : -1;
  return (
    <div ref={ref} onClick={poke} className="mark" aria-hidden="true">
      <pre className="ascii">{drawMark(slug, step)}</pre>
    </div>
  );
}
