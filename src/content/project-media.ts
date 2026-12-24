import type { ProjectMedia } from "@/types/portfolio";

/** Local screenshots, used when a project has no media in the database. */
export const projectMedia: Record<string, ProjectMedia> = {
  noirel: { src: "/images/work/noirel.webp", alt: "Home page of noirel.site", width: 1440, height: 900 },
  "noirel-store": { src: "/images/work/noirel-store.webp", alt: "Service list on store.noirel.site", width: 1440, height: 900 },
  "blackroom-protocol": { src: "/images/work/blackroom-protocol.webp", alt: "Main menu of Blackroom Protocol, with a figure standing in a dark hospital ward", width: 1440, height: 617 },
  aeralis: { src: "/images/work/aeralis-site.webp", alt: "Home page of aeralis.site", width: 1440, height: 900 },
  "aeralis-bot": { src: "/images/work/aeralis-bot.webp", alt: "Topic list of the Aeralis bot guides", width: 1440, height: 900 },
  "aeralis-escrow": { src: "/images/work/aeralis-escrow.webp", alt: "Marketplace page of aeralis.site, listing what members trade", width: 1440, height: 900 },
  "aeralis-orbit": { src: "/images/work/aeralis-orbit.webp", alt: "Sign-in screen of Aeralis Orbit above a pixel-art village at night", width: 1440, height: 900 },
  "norden-finance": { src: "/images/work/norden-finance.webp", alt: "Home page of nordenfinance.site", width: 1440, height: 900 },
  norden: { src: "/images/work/norden.webp", alt: "NORDEN logo, a white N on black", width: 1440, height: 900 },
  "way-2-eternal-bot": { src: "/images/work/way-2-eternal-bot.webp", alt: "Way 2 Eternal logo, white on black", width: 1440, height: 900 },
  "mandalawangi-outbound": { src: "/images/work/mandalawangi-outbound.webp", alt: "Mandalawangi Outbound guests rafting on a lake beside a forest", width: 1440, height: 900 },
  "b1-prufung-training": { src: "/images/work/b1-prufung-training.webp", alt: "Module selection screen of B1 Prüfung Training", width: 1440, height: 900 },
  middleman: { src: "/images/work/middleman.webp", alt: "Transaction testimonials page on zaidaan.my.id", width: 1440, height: 900 },
  "mandalawangi-legacy": { src: "/images/work/mandalawangi-legacy.webp", alt: "Home page of the earlier Mandalawangi Outbound website", width: 1440, height: 900 },
};
