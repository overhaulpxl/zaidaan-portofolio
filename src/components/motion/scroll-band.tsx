import { toolGroups } from "@/content/tools";

const TOOLS = toolGroups.flatMap((group) => group.tools.map((tool) => tool.name)).slice(0, 16);
const WORK = ["Web apps", "Discord bots", "Automation", "3D video", "Roblox game"];

/** Two rows of oversized type that travel with the scroll. Decorative: the same words are in the sections around it. */
export function ScrollBand() {
  const rows = [TOOLS, [...WORK, ...WORK]];
  return (
    <div className="scroll-band" data-band data-zone="dark" aria-hidden="true">
      {rows.map((words, row) => (
        <div key={row} className="scroll-band__track" data-band-track>
          {[...words, ...words].map((word, index) => <span key={index}>{word}</span>)}
        </div>
      ))}
    </div>
  );
}
