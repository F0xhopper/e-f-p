"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TICK } from "../lib/scenes";

// The command line pokes drawings by name with this event.
export const POKE = "poke-drawing";

const REST = { t: 0, since: -1, pokes: 0 };

// Whether some of the drawing is highlighted.
function isSelected(element: Element) {
  const selection = document.getSelection();
  return (
    !!selection &&
    !selection.isCollapsed &&
    selection.containsNode(element, true)
  );
}

// Ticks while the drawing is on screen. Poking it runs its trick for
// `duration` ticks. With reduced motion, or unless `ambient`, only the trick moves. It holds still while
// it is being highlighted, as redrawing the text would lose the selection.
export function useScene(name: string, duration: number, ambient = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(REST);

  const pressed = useRef(false);
  const isHeld = useCallback(
    () => pressed.current || (!!ref.current && isSelected(ref.current)),
    []
  );

  const poke = useCallback(() => {
    if (isHeld()) return;
    setFrame((f) => ({ ...f, since: 0, pokes: f.pokes + 1 }));
  }, [isHeld]);

  // Pokes it unless its trick is already running.
  const play = useCallback(() => {
    if (isHeld()) return;
    setFrame((f) =>
      f.since >= 0 ? f : { ...f, since: 0, pokes: f.pokes + 1 }
    );
  }, [isHeld]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;

    const tick = () => {
      if (isHeld()) return;
      setFrame((f) => {
        if (f.since < 0 && (still.matches || !ambient)) return f;
        const next = f.since < 0 || f.since + 1 >= duration ? -1 : f.since + 1;
        return {
          ...f,
          t: still.matches ? f.t : f.t + 1,
          since: next,
        };
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(tick, TICK);
    });
    observer.observe(element);

    const onDown = (e: PointerEvent) => {
      pressed.current = e.pointerType === "mouse" && e.button === 0;
    };
    const onUp = () => {
      pressed.current = false;
    };
    // Clicking fast plays with the drawing; only dragging highlights it.
    const onMouseDown = (e: MouseEvent) => {
      if (e.detail > 1) e.preventDefault();
    };
    element.addEventListener("pointerdown", onDown);
    element.addEventListener("mousedown", onMouseDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("blur", onUp);

    const onPoke = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== name) return;
      element.scrollIntoView({ block: "center" });
      poke();
    };
    window.addEventListener(POKE, onPoke);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onUp);
      window.removeEventListener(POKE, onPoke);
    };
  }, [name, duration, ambient, poke, isHeld]);

  return { ref, poke, play, isHeld, ...frame };
}
