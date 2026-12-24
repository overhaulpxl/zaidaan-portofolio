import type { ToolGroup } from "@/types/portfolio";

export const toolGroups: readonly ToolGroup[] = [
  {
    title: "Development",
    sortOrder: 1,
    tools: [
      { name: "VS Code", iconKey: "visual-studio-code", sortOrder: 1 },
      { name: "GitHub", iconKey: "github", sortOrder: 2 },
      { name: "TypeScript", iconKey: "typescript", sortOrder: 3 },
      { name: "Python", iconKey: "python", sortOrder: 4 },
      { name: "React", iconKey: "react", sortOrder: 5 },
      { name: "Next.js", iconKey: "nextjs", sortOrder: 6 },
      { name: "Node.js", iconKey: "nodejs", sortOrder: 7 },
      { name: "Tailwind CSS", iconKey: "tailwind", sortOrder: 8 },
      { name: "PostgreSQL", iconKey: "postgresql", sortOrder: 9 },
      { name: "Supabase", iconKey: "supabase", sortOrder: 10 },
      { name: "Cloudinary", iconKey: "cloudinary", sortOrder: 11 },
    ],
  },
  {
    title: "Cloud & Networking",
    sortOrder: 2,
    tools: [
      { name: "Docker", iconKey: "docker", sortOrder: 1 },
      { name: "Cloudflare", iconKey: "cloudflare", sortOrder: 2 },
      { name: "Vercel", iconKey: "vercel", sortOrder: 3 },
      { name: "MikroTik", iconKey: "mikrotik", sortOrder: 4 },
      { name: "Winbox", iconKey: "winbox", sortOrder: 5 },
    ],
  },
  {
    title: "Game & 3D",
    sortOrder: 3,
    tools: [
      { name: "Roblox Studio", iconKey: "roblox-studio", sortOrder: 1 },
      { name: "Luau", iconKey: "lua", sortOrder: 2 },
      { name: "Blender", iconKey: "blender", sortOrder: 3 },
      { name: "three.js", iconKey: "threejs", sortOrder: 4 },
    ],
  },
  {
    title: "Creative",
    sortOrder: 4,
    tools: [
      { name: "Adobe After Effects", iconKey: "after-effects", sortOrder: 1 },
      { name: "Adobe Photoshop", iconKey: "photoshop", sortOrder: 2 },
      { name: "Affinity by Canva", iconKey: "affinity", sortOrder: 3 },
      { name: "Canva", iconKey: "canva", sortOrder: 4 },
      { name: "CapCut", iconKey: "capcut", sortOrder: 5 },
    ],
  },
  {
    title: "AI & Automation",
    sortOrder: 5,
    tools: [
      { name: "ChatGPT", iconKey: "chatgpt", sortOrder: 1 },
      { name: "Codex", iconKey: "codex", sortOrder: 2 },
      { name: "Claude", iconKey: "claude", sortOrder: 3 },
      { name: "Gemini", iconKey: "gemini", sortOrder: 4 },
      { name: "Antigravity", iconKey: "antigravity", sortOrder: 5 },
    ],
  },
  {
    title: "Operations",
    sortOrder: 6,
    tools: [
      { name: "Discord", iconKey: "discord", sortOrder: 1 },
      { name: "Telegram", iconKey: "telegram", sortOrder: 2 },
      { name: "WhatsApp", iconKey: "whatsapp", sortOrder: 3 },
      { name: "Microsoft Office", iconKey: "microsoft-office", sortOrder: 4 },
    ],
  },
];
