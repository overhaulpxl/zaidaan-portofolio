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
  // Earlier work: archive only.
  {
    slug: "norden-finance",
    title: "NORDEN Finance",
    category: "Website",
    filters: ["Websites"],
    status: "Completed · Live",
    description:
      "A full-stack personal finance platform with wallet management, budgeting, analytics, automation, and Gemini-powered transaction capture and receipt extraction.",
    role: "Product Development, Full-Stack Engineering & AI Integration",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini API"],
    featuredTechnologies: ["Next.js", "TypeScript", "PostgreSQL"],
    links: [
      {
        label: "Visit Website",
        href: "https://nordenfinance.site",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    slug: "norden",
    title: "NORDEN",
    category: "Discord Bot",
    filters: ["Bots", "Automation", "Community Systems"],
    status: "In Development",
    description:
      "A Discord bot designed to support structured digital transactions, identity verification, payment coordination, and reputation workflows.",
    role: "Product Development & Full-Stack Engineering",
    technologies: ["Python", "discord.py", "PostgreSQL", "Redis"],
    featuredTechnologies: ["Python", "discord.py", "PostgreSQL"],
    links: [
      {
        label: "View Repository",
        href: "https://github.com/overhaulpxl/norden",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 6,
  },
  {
    slug: "way-2-eternal-bot",
    title: "Way 2 Eternal Bot",
    category: "Discord Bot",
    filters: ["Bots", "Automation", "Community Systems"],
    status: "Active Development",
    description:
      "A Discord community bot combining AI-powered interactions, RPG and economy systems, community utilities, and structured transaction workflows.",
    role: "Bot Development & System Maintenance",
    technologies: ["Python", "discord.py", "aiosqlite", "Gemini API"],
    featured: false,
    published: true,
    sortOrder: 7,
  },
  {
    slug: "mandalawangi-outbound",
    title: "Mandalawangi Outbound",
    category: "Website",
    filters: ["Websites"],
    status: "Completed · Live",
    description:
      "Developed the Mandalawangi Outbound website to serve as the company’s information platform.",
    role: "Website Development",
    technologies: ["Next.js", "Tailwind CSS"],
    links: [
      {
        label: "Visit Website",
        href: "https://mandalawangioutbound.com",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 8,
  },
  {
    slug: "b1-prufung-training",
    title: "B1 Prüfung Training",
    category: "Website",
    filters: ["Websites"],
    status: "Completed · Live",
    description:
      "A web-based training platform for B1 German exam preparation.",
    role: "Website Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [
      {
        label: "Visit Website",
        href: "https://b1-prufung-web.vercel.app/",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 9,
  },
  {
    slug: "middleman",
    title: "Middleman",
    category: "Service",
    filters: ["Services", "Community Systems"],
    status: "Active Service",
    description:
      "Structured buyer–seller transaction coordination with clear records, responsive communication, and dispute support. Completed 2,400+ transactions.",
    role: "Middleman / transaction handling",
    technologies: ["Discord", "Spreadsheets"],
    links: [
      {
        label: "View Testimonials",
        href: "/middleman",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 10,
  },
  {
    slug: "mandalawangi-legacy",
    title: "Mandalawangi Outbound — Legacy Website",
    category: "Website",
    filters: ["Websites"],
    status: "Archived",
    description:
      "Earlier legacy website for Mandalawangi Outbound.",
    role: "Website Development",
    technologies: ["Next.js", "Tailwind CSS"],
    links: [
      {
        label: "Visit Website",
        href: "https://mapobm.vercel.app/",
      }
    ],
    featured: false,
    published: true,
    sortOrder: 11,
  },
];
