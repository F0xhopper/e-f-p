"use client";

import { sword } from "../lib/art";
import {
  BELLS,
  SAIL,
  drawCathedral,
  drawSea,
  drawShip,
} from "../lib/scenes";
import { useScene } from "./useScene";

export function Sword() {
  return (
    <pre role="img" aria-label="A sword" className="ascii">
      {sword}
    </pre>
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

export function Cathedral() {
  const { ref, poke, t, since } = useScene("cathedral", BELLS);
  return (
    <div ref={ref} onClick={poke} role="img" aria-label="A gothic cathedral">
      <pre className="ascii w-[17ch]">{drawCathedral(t, since)}</pre>
    </div>
  );
}
