import { ScrollLetters } from "@/components/motion/scroll-letters";
import type { CSSProperties } from "react";
import { skillGroups } from "@/content/skills";
import { SkillDiagram } from "./skill-diagram";
import "./skills.css";

/** Pinned stage driven by scroll-scenes.tsx. Without it the groups are a plain list. */
export function SkillsSection() {
  const orderedGroups = [...skillGroups].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section id="skills" className="w-full pt-14 lg:pt-20">
      <div className="px-[5vw]">
        <div className="pb-10 lg:pb-14">
          <span className="font-['Inter'] text-[12px] font-semibold text-[#5c5f60] block mb-4 uppercase tracking-widest">CHAPTER 04 / SKILLS</span>
          <h2 data-scroll-heading className="font-['Montserrat'] text-[48px] lg:text-[80px] font-black text-black uppercase leading-[1] tracking-[-0.02em]"><ScrollLetters text="SKILLS" /></h2>
        </div>
      </div>

      <div className="skill-stage" data-skill-stage data-zone="dark" style={{ "--count": orderedGroups.length } as CSSProperties}>
        <div className="skill-stage__pin">
          <nav className="skill-stage__tabs" aria-label="Skill groups">
            {orderedGroups.map((group, index) => (
              <button key={group.title} type="button" data-skill-tab aria-label={group.title}>
                <span aria-hidden="true">{index + 1}</span><span className="skill-stage__tab-name" aria-hidden="true">{group.title}</span>
              </button>
            ))}
            <span className="skill-stage__rail" aria-hidden="true" />
          </nav>

          <div className="skill-stage__body">
            <div className="skill-stage__count" aria-hidden="true">
              <div>{orderedGroups.map((group, index) => <span key={group.title}>{index + 1}</span>)}</div>
            </div>
            <div className="skill-stage__deck">
              {orderedGroups.map((group) => (
                <article key={group.title} data-skill-slide style={{ "--n": group.skills.length } as CSSProperties}>
                  <div>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.skills.map((skill, index) => <li key={skill.name} style={{ "--i": index } as CSSProperties}>{skill.name}</li>)}
                    </ul>
                  </div>
                  <SkillDiagram title={group.title} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
