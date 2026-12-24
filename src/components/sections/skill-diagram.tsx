import type { ReactNode } from "react";

const DRAW = { className: "draw", pathLength: 1 };

const NET = [
  [60, [90, 160, 230]],
  [160, [55, 125, 195, 265]],
  [260, [120, 200]],
] as const;

const DEVICES = [0, 72, 144, 216, 288].map((angle) => {
  const radians = ((angle - 90) * Math.PI) / 180;
  return [Math.round(160 + 112 * Math.cos(radians)), Math.round(160 + 112 * Math.sin(radians))];
});

const diagrams: Record<string, ReactNode> = {
  // Brackets part as the lines of code are written between them.
  Development: (
    <>
      <polyline className="part-left" points="92,82 34,160 92,238" strokeWidth="6" />
      <polyline className="part-right" points="228,82 286,160 228,238" strokeWidth="6" />
      {[[116, 104, 196], [132, 132, 178], [132, 160, 204], [148, 188, 190], [116, 216, 164]].map(([x, y, end]) => (
        <line key={y} {...DRAW} x1={x} x2={end} y1={y} y2={y} strokeWidth="4" />
      ))}
    </>
  ),
  // A deal passes from one side to the other through the middle.
  "Core Operations": (
    <>
      <line x1="66" x2="254" y1="160" y2="160" strokeDasharray="4 7" />
      <circle cx="42" cy="160" r="24" />
      <circle cx="278" cy="160" r="24" />
      <rect className="turn" x="122" y="122" width="76" height="76" fill="var(--stage)" strokeWidth="3" />
      <circle className="travel" cx="66" cy="160" r="9" fill="currentColor" stroke="none" />
    </>
  ),
  "AI & Workflow": (
    <>
      {NET.slice(0, -1).flatMap(([x, ys], layer) => ys.flatMap((y) => NET[layer + 1][1].map((nextY) => (
        <line key={`${x}-${y}-${nextY}`} {...DRAW} x1={x} y1={y} x2={NET[layer + 1][0]} y2={nextY} strokeWidth="1.2" />
      ))))}
      {NET.flatMap(([x, ys]) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="var(--stage)" strokeWidth="3" />))}
    </>
  ),
  "IT & Networking": (
    <>
      <circle className="spin" cx="160" cy="160" r="112" strokeDasharray="3 9" />
      {DEVICES.map(([x, y]) => <line key={`${x}-${y}`} {...DRAW} x1="160" y1="160" x2={x} y2={y} />)}
      {DEVICES.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 15} y={y - 11} width="30" height="22" fill="var(--stage)" strokeWidth="2.5" />)}
      <rect x="128" y="142" width="64" height="36" fill="currentColor" stroke="none" />
    </>
  ),
  // Three languages closing in on a shared middle.
  Languages: (
    <>
      {["ID", "EN", "DE"].map((code, index) => (
        <g key={code} className={`meet meet-${index}`}>
          <circle cx="160" cy="160" r="74" />
          <text x="160" y="160" fill="currentColor" stroke="none" textAnchor="middle" dominantBaseline="central">{code}</text>
        </g>
      ))}
    </>
  ),
};

export function SkillDiagram({ title }: { title: string }) {
  if (title === "Creative & 3D") {
    return <div className="skill-diagram skill-cube" aria-hidden="true"><div>{[0, 1, 2, 3, 4, 5].map((face) => <i key={face} />)}</div></div>;
  }
  if (!diagrams[title]) return null;
  return <svg className="skill-diagram" viewBox="0 0 320 320" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{diagrams[title]}</svg>;
}
