"use client";

import { useEffect, useState } from "react";
import { hilt, motto, tip } from "../lib/art";
import {
  BELLS,
  GATE,
  GLINT,
  HOURGLASS_CYCLE,
  MEOW,
  SAIL,
  drawAqueduct,
  drawBlade,
  drawCastle,
  drawCat,
  drawCathedral,
  drawHourglass,
  drawMotto,
  drawSea,
  drawShip,
} from "../lib/scenes";
import { useScene } from "./useScene";

export function Sword() {
  const { ref, poke, t, since } = useScene("sword", GLINT);
  return (
    <div
      ref={ref}
      onClick={poke}
      role="img"
      aria-label={`A sword engraved ${motto}`}
      className="sword"
    >
      <pre className="ascii">{hilt}</pre>
      <div className="blade">
        <pre className="ascii">{drawBlade(t, since)}</pre>
        <span className="motto">
          {` ${drawMotto(motto, "+ DEEDS NOT WORDS +", since)} `}
        </span>
      </div>
      <pre className="ascii">{tip}</pre>
    </div>
  );
}

export function Aqueduct() {
  const { ref, poke, t, since } = useScene("castle", GATE);
  return (
    <div
      ref={ref}
      onClick={poke}
      role="img"
      aria-label="A Roman aqueduct leading to a castle"
      className="aqueduct"
    >
      <pre className="ascii">{drawAqueduct(t)}</pre>
      <pre className="ascii castle">{drawCastle(t, since)}</pre>
    </div>
  );
}

export function Ship() {
  const { ref, poke, t, since } = useScene("ship", SAIL);
  const { text, shift } = drawShip(t, since);
  return (
    <div
      ref={ref}
      onClick={poke}
      role="img"
      aria-label="A medieval ship at sea"
      className="voyage"
    >
      <pre className="ascii">{drawSea(t)}</pre>
      <pre
        className="ascii ship"
        style={{ transform: `translateX(${shift}ch)` }}
      >
        {text}
      </pre>
    </div>
  );
}

function Hourglass() {
  const { ref, poke, t, since } = useScene("hourglass", HOURGLASS_CYCLE);
  return (
    <div ref={ref} onClick={poke} role="img" aria-label="An hourglass">
      <pre className="ascii w-[17ch]">{drawHourglass(t, since)}</pre>
    </div>
  );
}

function Cat() {
  const { ref, poke, t, since, pokes } = useScene("cat", MEOW);
  const [look, setLook] = useState(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      setLook(e.clientX < box.left ? -1 : e.clientX > box.right ? 1 : 0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ref]);

  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A cat">
      <pre className="ascii w-[17ch]">{drawCat(t, since, look, pokes)}</pre>
    </div>
  );
}

export function HourglassAndCat() {
  return (
    <div className="pair">
      <Hourglass />
      <Cat />
    </div>
  );
}

export function Cathedral() {
  const { ref, poke, t, since } = useScene("cathedral", BELLS);
  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A gothic cathedral">
      <pre className="ascii">{drawCathedral(t, since)}</pre>
    </div>
  );
}
