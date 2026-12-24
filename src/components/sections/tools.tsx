import { ScrollWords } from "@/components/motion/scroll-letters";
import "./tools.css";
import { toolGroups } from "@/content/tools";
import type { ToolIconKey } from "@/types/portfolio";

/** The official logos; tools.css turns them black and white. */
function ToolLogo({ icon }: { icon: ToolIconKey }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/images/tools/${icon}.${icon === "winbox" ? "png" : "svg"}`} alt="" width={128} height={128} decoding="async" />;
}

export function ToolsSection() {
  const orderedGroups = [...toolGroups].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section id="tools" className="w-full px-[5vw] py-14 lg:py-24 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
      <div>
        <div className="lg:sticky lg:top-28">
          <p className="font-['Inter'] text-[12px] font-semibold text-[#5c5f60] mb-4 uppercase tracking-widest">CHAPTER 05 / TOOLS</p>
          <h2 data-scroll-heading className="font-['Montserrat'] text-[clamp(44px,5.4vw,80px)] font-black text-black tracking-[-0.03em] uppercase leading-[1]">
            <ScrollWords text="TOOLS & PROGRAMS" />
          </h2>
          <div className="tool-stage" aria-hidden="true">
            {orderedGroups.flatMap((group) => group.tools).map((tool) => (
              <span key={tool.name} data-tool-icon={tool.name}><ToolLogo icon={tool.iconKey} /></span>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:mr-[3vw]">
        {orderedGroups.map((group) => (
          <div key={group.title} className="tool-group">
            <h3>{group.title}</h3>
            <ul>
              {group.tools.map((tool) => (
                <li key={tool.name} data-tool={tool.name}>
                  <span className="tool-inline"><ToolLogo icon={tool.iconKey} /></span>
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
