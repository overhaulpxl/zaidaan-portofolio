import { ArrowUpRight } from "lucide-react";
import { ScrollLetters } from "@/components/motion/scroll-letters";
import { editionYear, siteConfig } from "@/content/site";
import "./footer.css";

export function Footer() {
  const links = [
    { label: "GitHub", href: siteConfig.socials.github, rel: "me noopener noreferrer" },
    { label: "LinkedIn", href: siteConfig.socials.linkedin, rel: "me noopener noreferrer" },
    { label: "Linktree", href: siteConfig.socials.linktree, rel: "me noopener noreferrer" },
    ...(siteConfig.cvUrl ? [{ label: "Download CV", href: siteConfig.cvUrl, rel: "noopener noreferrer" }] : []),
  ];

  return (
    <footer className="mt-auto w-full overflow-x-clip bg-black px-[5vw] text-white" data-zone="dark">
      <nav aria-label="Footer links" className="footer-links">
        {links.map(({ label, href, rel }) => (
          <a key={label} href={href} target="_blank" rel={rel}>
            <span>{label}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </nav>
      <div className="footer-meta">
        <span>© {editionYear} Zaidaan Zalfaa</span>
        <span>{siteConfig.location.label}</span>
        <a href="#top">Back to top</a>
      </div>
      <div className="wordmark" data-wordmark aria-hidden="true"><ScrollLetters text="ZAIDAAN" /></div>
    </footer>
  );
}
