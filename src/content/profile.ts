import { siteConfig } from "@/content/site";
import type { ProfilePhoto } from "@/types/portfolio";

export const profile = {
  name: siteConfig.name,
  headline: "Building web apps, Discord bots, automation and 3D video.",
  roles: "CUSTOMER SERVICE · OPERATIONS · DIGITAL SUPPORT",
  availability: "OPEN TO OPPORTUNITIES",
  introduction: "I’m Zaidaan Zalfaa, a Computer and Network Engineering graduate from SMKN 1 Pacet and an Information Systems undergraduate at Universitas Terbuka, with hands-on experience in customer service, online transaction handling, order and website management, community operations, event facilitation, automation, and basic IT support.",
  opportunityNote: "Open to on-site, remote, and project-based opportunities.",
  opportunityModes: ["On-site", "Remote", "Project-based"],
  location: siteConfig.location.label,
  profilePhoto: null as ProfilePhoto | null,
  stats: [
    { label: "Buyer–Seller Transactions", value: "1,000+" },
    { label: "Academic GPA", value: "3.80 / 4.00" },
    { label: "Goethe-Zertifikat", value: "B1" },
    { label: "MikroTik Training Activity Score", value: "88" },
  ],
  about: [
    "I’m a developer from Cianjur, West Java, and the founder of NOIRÉL, an independent technology and creative collective. I trained in Computer and Network Engineering at SMKN 1 Pacet (GPA 3.80/4.00) and now study Information Systems at Universitas Terbuka.",
    "I build web apps, Discord bots and automation, mostly in TypeScript and Python. I also make a Roblox game and two 3D video series.",
    "I also work in community operations, with experience in customer service and order management. I have completed 2,400+ buyer-seller transactions as a middleman."
  ],
  aiWorkflow: "I use modern tools, including AI-assisted workflows, to support research, development, documentation, and quality review.",
  aboutEvidence: "Through community middleman operations, I have completed 1,000+ buyer-seller transactions.",
  capabilityTags: [
    "Customer Service",
    "Community Operations",
    "Transaction Handling",
    "Event Facilitation",
    "Website Management",
    "IT Support"
  ],
};