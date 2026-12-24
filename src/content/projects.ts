import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "noirel",
    title: "NOIRÉL",
    category: "Website",
    filters: ["Websites"],
    status: "Completed · Live",
    description:
      "The website of NOIRÉL, an independent technology and creative collective. Made with Carlos (aoisaki01).",
    role: "Backend Development & Landing Page Refinement",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    links: [
      { label: "Visit Website", href: "https://noirel.site" },
    ],
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    slug: "noirel-store",
    title: "NOIRÉL Store",
    category: "Website",
    filters: ["Websites"],
    status: "Completed · Live",
    description:
      "A shop for Discord server setups, custom bots and music bots.",
    role: "Website Development",
    technologies: ["Next.js", "TypeScript"],
    links: [
      { label: "Visit Website", href: "https://store.noirel.site" },
    ],
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    slug: "blackroom-protocol",
    title: "Blackroom Protocol",
    category: "Roblox Game",
    filters: ["Games"],
    status: "Active Development",
    description:
      "A first-person co-op horror game on Roblox for up to four players. Restore power, move the patient and reach extraction. Currently in alpha.",
    role: "Game Development",
    technologies: ["Luau", "Roblox Studio", "Blender"],
    links: [
      { label: "Play on Roblox", href: "https://www.roblox.com/games/72770170224779" },
    ],
    featured: true,
    published: true,
    sortOrder: 3,
  },
  {
    slug: "aeralis",
    title: "Aeralis",
    category: "Website & Discord Bot",
    filters: ["Websites", "Bots", "Community Systems"],
    status: "Active Development",
    description:
      "The website and Discord bot of the Aeralis community, with Aeralis Orbit, a browser version of the community game.",
    role: "Website & Bot Development",
    technologies: ["Python", "discord.py", "Next.js", "TypeScript"],
    links: [
      { label: "Visit Website", href: "https://aeralis.site" },
      { label: "Play Orbit", href: "https://play.aeralis.site" },
    ],
    featured: true,
    published: true,
    sortOrder: 4,
  },
];
