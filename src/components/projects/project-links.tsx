import type { ProjectLink } from "@/types/portfolio";
import { TransitionLink } from "@/components/navigation/transition-link";

function LinkArrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
}

export function ProjectLinks({ links }: { links?: readonly ProjectLink[] }) {
  if (!links?.length) return null;
  return (
    <div className="work-panel__links">
      {links.map((link) => (
        link.href.startsWith("/") && !link.href.startsWith("//")
          ? <TransitionLink key={link.href} href={link.href}>{link.label}<LinkArrow /></TransitionLink>
          : <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<LinkArrow /></a>
      ))}
    </div>
  );
}
