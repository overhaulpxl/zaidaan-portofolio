"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project, ProjectFilterType } from "@/types/portfolio";
import { projectMedia } from "@/content/project-media";
import { ProjectLinks } from "./project-links";
import "./work-archive.css";

const CATEGORIES: readonly ProjectFilterType[] = [
  "All",
  "Bots",
  "Websites",
  "Games",
  "Services",
  "Automation",
  "Community Systems",
];

const mediaOf = (project: Project) => project.media ?? projectMedia[project.slug];

export function WorkArchiveClient({ initialProjects }: { initialProjects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterType>("All");
  const [readingSlug, setReadingSlug] = useState(initialProjects[0]?.slug);
  const listRef = useRef<HTMLDivElement>(null);

  const categories = CATEGORIES.filter(
    (category) => category === "All" || initialProjects.some((project) => project.filters?.includes(category)),
  );
  const projects = activeCategory === "All"
    ? initialProjects
    : initialProjects.filter((project) => project.filters?.includes(activeCategory));
  const reading = projects.find((project) => project.slug === readingSlug) ?? projects[0];

  // The row crossing the middle of the screen is the one being read.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.find((candidate) => candidate.isIntersecting);
      const slug = (entry?.target as HTMLElement | undefined)?.dataset.slug;
      if (slug) setReadingSlug(slug);
    }, { rootMargin: "-50% 0px -50% 0px" });
    listRef.current?.querySelectorAll("article").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <>
      <div className="work-filter" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      <div className="work-index">
        <div ref={listRef}>
          {projects.map((project) => {
            const media = mediaOf(project);
            return (
              <article key={project.slug} className="near-row" data-slug={project.slug} data-reading={project === reading || undefined} onFocus={() => setReadingSlug(project.slug)}>
                {media ? <Image className="work-index__inline" src={media.src} alt={media.alt} width={media.width} height={media.height} sizes="90vw" /> : null}
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <dl>
                  <dt>Type</dt><dd>{project.category}</dd>
                  <dt>Role</dt><dd>{project.role}</dd>
                  <dt>Tech</dt><dd>{project.technologies.join(", ")}</dd>
                  <dt>Status</dt><dd>{project.status}</dd>
                </dl>
                <ProjectLinks links={project.links} />
              </article>
            );
          })}
        </div>

        <div className="work-index__frame" aria-hidden="true">
          <div>
            {initialProjects.map((project) => {
              const media = mediaOf(project);
              return media ? <Image key={project.slug} data-shown={project === reading || undefined} src={media.src} alt="" fill sizes="50vw" /> : null;
            })}
          </div>
        </div>
      </div>
    </>
  );
}
