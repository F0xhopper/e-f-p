import { bay, castle, hilt, motto, sea, ship, tip } from "../lib/art";

export default function Ascii({ art, label }: { art: string; label: string }) {
  return (
    <pre role="img" aria-label={label} className="ascii">
      {art}
    </pre>
  );
}

// Longer than any screen; the blade's box clips it to a whole number of
// characters.
const edge = "-".repeat(160);

export function Sword() {
  return (
    <div role="img" aria-label={`A sword engraved ${motto}`} className="sword">
      <pre className="ascii">{hilt}</pre>
      <div className="blade">
        <pre className="ascii">{`\n\n\n${edge}\n${"=".repeat(160)}\n${edge}`}</pre>
        <span className="motto">{` ${motto} `}</span>
      </div>
      <pre className="ascii">{tip}</pre>
    </div>
  );
}

export function Aqueduct() {
  const bays = bay
    .split("\n")
    .map((row) => row.repeat(10))
    .join("\n");
  return (
    <div
      role="img"
      aria-label="A Roman aqueduct leading to a castle"
      className="aqueduct"
    >
      <pre className="ascii">{bays}</pre>
      <pre className="ascii castle">{castle}</pre>
    </div>
  );
}

export function Ship() {
  return (
    <div role="img" aria-label="A medieval ship at sea" className="voyage">
      <pre className="ascii">{sea}</pre>
      <pre className="ascii ship">{ship}</pre>
    </div>
  );
}
