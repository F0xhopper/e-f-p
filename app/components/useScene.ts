"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TICK } from "../lib/scenes";

// The command line pokes drawings by name with this event.
export const POKE = "poke-drawing";

const REST = { t: 0, since: -1, pokes: 0 };

// Ticks while the drawing is on screen. Poking it runs its trick for
// `duration` ticks. With reduced motion only the trick moves.
export function useScene(name: string, duration: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(REST);

  const poke = useCallback(
    () => setFrame((f) => ({ ...f, since: 0, pokes: f.pokes + 1 })),
    []
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;

    const tick = () =>
      setFrame((f) => {
        if (f.since < 0 && still.matches) return f;
        const next = f.since < 0 || f.since + 1 >= duration ? -1 : f.since + 1;
        return {
          ...f,
          t: still.matches ? f.t : f.t + 1,
          since: next,
        };
      });

    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(tick, TICK);
    });
    observer.observe(element);

    const onPoke = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== name) return;
      element.scrollIntoView({ block: "center" });
      poke();
    };
    window.addEventListener(POKE, onPoke);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      window.removeEventListener(POKE, onPoke);
    };
  }, [name, duration, poke]);

  return { ref, poke, ...frame };
}
