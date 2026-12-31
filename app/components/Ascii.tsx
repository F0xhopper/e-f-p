"use client";

import { useEffect, useState } from "react";
import { hilt, motto, tip } from "../lib/art";
import {
  BELLS,
  GATE,
  GLINT,
  MEOW,
  SAIL,
  drawAqueduct,
  drawBlade,
  drawCastle,
  drawCat,
  drawCathedral,
  drawMotto,
  drawRider,
  drawSea,
  drawShip,
  sinceArrival,
} from "../lib/scenes";
import { useScene } from "./useScene";

export function Sword() {
  const { ref, poke, t, since, pokes } = useScene("sword", GLINT);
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
          {` ${drawMotto(since, pokes)} `}
        </span>
      </div>
      <pre className="ascii">{tip}</pre>
    </div>
  );
}

export function Aqueduct() {
  const { ref, poke, t, since } = useScene("castle", GATE);
  const rider = drawRider(t);
  return (
    <div
      ref={ref}
      onClick={poke}
      role="img"
      aria-label="A Roman aqueduct, inscribed Festina lente, leading to a castle"
      className="aqueduct"
    >
      <pre className="ascii">{drawAqueduct(t)}</pre>
      {rider && (
        <pre className="ascii rider" style={{ right: `${rider.right}ch` }}>
          {rider.text}
        </pre>
      )}
      <pre className="ascii castle">
        {drawCastle(t, since < 0 ? sinceArrival(t) : since)}
      </pre>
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
      aria-label="A medieval ship at sea, the Stella Maris"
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

export function Cat() {
  const { ref, poke, isHeld, t, since, pokes } = useScene("cat", MEOW);
  const [look, setLook] = useState(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box || isHeld()) return;
      setLook(e.clientX < box.left ? -1 : e.clientX > box.right ? 1 : 0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ref, isHeld]);

  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A cat">
      <pre className="ascii w-[17ch]">{drawCat(t, since, look, pokes)}</pre>
    </div>
  );
}

export function Cathedral() {
  const { ref, poke, t, since } = useScene("cathedral", BELLS);
  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A gothic cathedral">
      <pre className="ascii w-[17ch]">{drawCathedral(t, since)}</pre>
    </div>
  );
}
