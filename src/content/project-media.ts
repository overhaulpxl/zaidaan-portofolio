import type { ProjectMedia } from "@/types/portfolio";

/** Local screenshots, used when a project has no media in the database. */
export const projectMedia: Record<string, ProjectMedia> = {
  noirel: { src: "/images/work/noirel.webp", alt: "Home page of noirel.site", width: 1440, height: 900 },
  "noirel-store": { src: "/images/work/noirel-store.webp", alt: "Service list on store.noirel.site", width: 1440, height: 900 },
  "blackroom-protocol": { src: "/images/work/blackroom-protocol.webp", alt: "Main menu of Blackroom Protocol, with a figure standing in a dark hospital ward", width: 1440, height: 617 },
  aeralis: { src: "/images/work/aeralis.webp", alt: "Home page of aeralis.site", width: 1440, height: 900 },
};
