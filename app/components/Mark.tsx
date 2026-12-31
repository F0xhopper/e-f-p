"use client";

import { useEffect } from "react";
import { SHOW, drawMark } from "../lib/marks";
import { TICK } from "../lib/scenes";
import { useScene } from "./useScene";

// A project's small drawing. It acts out its scene once, when the reader first
// gets to it, and again whenever the project is hovered, focused or clicked.
export default function Mark({ slug }: { slug: string }) {
  const { ref, poke, play, since } = useScene(slug, SHOW, false);

  useEffect(() => {
    const mark = ref.current;
    const card = mark?.closest("li");
    if (!mark || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        // The second in a row waits for the first to finish.
        const before = card.previousElementSibling as HTMLElement | null;
        const second = before?.offsetTop === card.offsetTop;
        timer = setTimeout(show, (second ? SHOW + 6 : 4) * TICK);
      },
      { threshold: 0.8 }
    );
    const show = () => {
      clearTimeout(timer);
      observer.disconnect();
      if (!still.matches) play();
    };
    observer.observe(mark);
    card.addEventListener("pointerenter", show);
    card.addEventListener("focusin", show);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      card.removeEventListener("pointerenter", show);
      card.removeEventListener("focusin", show);
    };
  }, [ref, play]);

  return (
    <div ref={ref} onClick={poke} className="mark" aria-hidden="true">
      <pre className="ascii">{drawMark(slug, since)}</pre>
    </div>
  );
}
