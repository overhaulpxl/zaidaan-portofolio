import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Development",
    sortOrder: 1,
    skills: [
      { name: "Web Development (Next.js & TypeScript)" },
      { name: "Discord Bot Development" },
      { name: "Python Scripting & Automation" },
      { name: "Telegram Bot/Automation" },
      { name: "PostgreSQL & Supabase" },
      { name: "Docker Deployment" },
      { name: "Roblox Game Development (Luau)" },
    ],
  },
  {
    title: "Core Operations",
    sortOrder: 2,
    skills: [
      { name: "Customer Service" },
      { name: "Administrative Support" },
      { name: "Transaction Handling" },
      { name: "Community Operations" },
      { name: "Website & Order Management" },
      { name: "Communication" },
      { name: "Record Keeping" },
    ],
  },
  {
    title: "AI & Workflow",
    sortOrder: 3,
    skills: [
      { name: "Prompt Engineering" },
      { name: "LLM Integration" },
      { name: "AI Workflow Design" },
      { name: "AI-Assisted Development" },
      { name: "Technical Specification Design" },
      { name: "Evaluation & QA" },
    ],
  },
  {
    title: "Creative & 3D",
    sortOrder: 4,
    skills: [
      { name: "3D Video Production" },
      { name: "Motion Graphics" },
      { name: "Video Editing" },
      { name: "Event Photography" },
    ],
  },
  {
    title: "IT & Networking",
    sortOrder: 5,
    skills: [
      { name: "MikroTik & Computer Networking" },
      { name: "PC & Printer Troubleshooting" },
      { name: "Software Installation" },
    ],
  },
  {
    title: "Languages",
    sortOrder: 6,
    skills: [
      { name: "Indonesian" },
      { name: "English" },
      { name: "German (Goethe-Zertifikat B1)" },
    ],
  },
];
