import type { CSSProperties } from "react";
import { education } from "@/content/education";
import "./education-timeline.css";

/** The scroll moves the years sideways. Without scroll-scenes.tsx it is a plain list. */
export function EducationTimeline() {
  const items = [...education].sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <div className="edu-stage" data-edu-stage style={{ "--count": items.length } as CSSProperties}>
      <div className="edu-stage__pin">
        <div className="edu-stage__track" data-edu-track>
          {items.map((item) => (
            <article key={item.institution} data-edu-item>
              <p className="edu-stage__year"><span data-edu-year aria-hidden="true">{item.startYear.slice(-4)}</span></p>
              <h3>{item.institution}</h3>
              <p className="edu-stage__program">{item.program}</p>
              <p className="edu-stage__dates">{item.startYear}{item.endYear ? ` to ${item.endYear}` : ""}{item.gradeLabel && item.gradeValue ? `, ${item.gradeLabel} ${item.gradeValue}` : ""}</p>
              {item.description ? <p className="edu-stage__text">{item.description}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
