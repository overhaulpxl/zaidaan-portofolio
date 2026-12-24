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
    category: "Website & Discord Bots",
    filters: ["Websites", "Bots", "Community Systems"],
    status: "Active Development",
    description:
      "The website, two Discord bots and browser game of the Aeralis community, formerly Way 2 Eternal. The site was redesigned in December 2026, in English and Indonesian.",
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
  // Archive only.
  {
    slug: "aeralis-bot",
    title: "Aeralis Bot",
    category: "Discord Bot",
    filters: ["Bots", "Automation", "Community Systems"],
    status: "Active Development",
    description:
      "The community bot of the Aeralis server: the Astral Quest RPG, an in-game economy, giveaways and moderation, with a web dashboard for staff.",
    role: "Bot & Dashboard Development",
    technologies: ["Python", "discord.py", "PostgreSQL", "Next.js"],
    featuredTechnologies: ["Python", "discord.py", "PostgreSQL"],
    links: [
      { label: "Read the Docs", href: "https://aeralis.site/docs" },
    ],
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    slug: "aeralis-escrow",
    title: "Aeralis Escrow",
    category: "Discord Bot",
    filters: ["Bots", "Automation", "Community Systems"],
    status: "Active Development",
    description:
      "A middleman bot for trading game accounts and items on Discord. Every deal runs in a private channel, and both sides can leave a verified vouch.",
    role: "Bot & Dashboard Development",
    technologies: ["TypeScript", "discord.js", "PostgreSQL", "Next.js"],
    featuredTechnologies: ["TypeScript", "discord.js", "PostgreSQL"],
    links: [
      { label: "How It Works", href: "https://aeralis.site/marketplace" },
    ],
    featured: false,
    published: true,
    sortOrder: 6,
  },
  {
    slug: "aeralis-orbit",
    title: "Aeralis Orbit",
    category: "Browser Game",
    filters: ["Games", "Websites"],
    status: "Active Development",
    description:
      "The Aeralis game in the browser, with the same hero and the same balance as in Discord.",
    role: "Game & Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Play Orbit", href: "https://play.aeralis.site" },
    ],
    featured: false,
    published: true,
    sortOrder: 7,
  },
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
    sortOrder: 8,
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
    sortOrder: 9,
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
    sortOrder: 10,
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
    sortOrder: 11,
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
    sortOrder: 12,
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
    sortOrder: 13,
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
    sortOrder: 14,
  },
];
