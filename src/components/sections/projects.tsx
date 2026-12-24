import Image from "next/image";
import { projectMedia } from "@/content/project-media";
import { fetchProjects } from "@/lib/supabase/data";
import { TransitionLink } from "@/components/navigation/transition-link";

function LinkArrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
}

export async function ProjectsSection() {
  const allProjects = await fetchProjects();
  const featuredProjects = allProjects
    .filter((project) => project.published && project.featured)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section id="selected-work" className="w-full scroll-mt-24 pt-14 lg:scroll-mt-28 lg:pt-20 relative">
      <div className="px-[5vw] mb-12 relative">
        <span id="projects" className="absolute -top-28 pointer-events-none" aria-hidden="true" />
        <div className="grid grid-cols-12 gap-6 md:gap-[2rem] items-end">
          <div className="col-span-12 md:col-span-9">
            <p data-scene-role="work-cue" className="font-['Inter'] text-[12px] font-semibold text-[#5c5f60] uppercase mb-4 tracking-widest">CHAPTER 03 / SELECTED WORK</p>
            <h2 data-scene-role="work-title" className="font-['Montserrat'] text-[48px] md:text-[80px] font-black text-black uppercase leading-[1] tracking-[-0.02em]">SELECTED WORK</h2>
          </div>
          <div className="col-span-12 md:col-span-3 flex md:justify-end mt-8 md:mt-0">
            <TransitionLink data-scene-role="work-link" href="/work" className="group inline-flex min-h-11 items-center gap-2 py-2 font-['Inter'] text-[12px] font-bold text-black uppercase tracking-widest hover:opacity-70 transition-opacity">
              VIEW ALL WORK
              <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </TransitionLink>
          </div>
        </div>
      </div>

      <div data-work-stack>
        {featuredProjects.map((project, index) => {
          const media = project.media ?? projectMedia[project.slug];
          return (
            <article key={project.slug} className="work-panel" data-work-panel data-zone={index % 2 ? "light" : "dark"}>
              <div className="work-panel__inner">
                <div className="min-w-0">
                  <h3>{project.title}</h3>
                  <p className="work-panel__copy">{project.description}</p>
                  <dl>
                    <dt>Type</dt><dd>{project.category}</dd>
                    <dt>Role</dt><dd>{project.role}</dd>
                    <dt>Tech</dt><dd>{(project.featuredTechnologies ?? project.technologies).join(", ")}</dd>
                    <dt>Status</dt><dd>{project.status}</dd>
                  </dl>
                  <div className="work-panel__links">
                    {project.links?.map((link) => (
                      link.href.startsWith("/") && !link.href.startsWith("//")
                        ? <TransitionLink key={link.href} href={link.href}>{link.label}<LinkArrow /></TransitionLink>
                        : <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<LinkArrow /></a>
                    ))}
                  </div>
                </div>
                {media ? (
                  <div className="work-panel__media">
                    <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes="(min-width: 1024px) 50vw, 90vw" />
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
