"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TransitionLink } from "@/components/navigation/transition-link";
import type { ChapterDetail } from "@/components/navigation/chapter-indicator";
import { siteConfig } from "@/content/site";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import "./header.css";

const CHAPTER_LINKS = [
  { id: "about", label: "About", note: "Who I am" },
  { id: "experience", label: "Experience", note: "Where I have worked" },
  { id: "selected-work", label: "Work", note: "Selected projects" },
  { id: "skills", label: "Skills", note: "What I can do" },
  { id: "tools", label: "Tools", note: "Programs I use" },
  { id: "education", label: "Education", note: "Where I studied" },
  { id: "credentials", label: "Credentials", note: "Certificates and organizations" },
  { id: "contact", label: "Contact", note: "Send me an email" },
].map((link) => ({ ...link, href: `/#${link.id}` }));

const MENU_LINKS = [
  ...CHAPTER_LINKS,
  { id: "/middleman", href: "/middleman", label: "Middleman", note: "Reviews and proof" },
  { id: "/work", href: "/work", label: "Project archive", note: "Every project" },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#000000" />
      <polygon points="13,13 29,13 13,43.4" fill="#ffffff" />
      <polygon points="33.5,13 38.5,13 18.5,51 13.5,51" fill="#ffffff" />
      <polygon points="41.5,13 46.5,13 26.5,51 21.5,51" fill="#ffffff" />
      <polygon points="51,20.6 51,51 35,51" fill="#ffffff" />
    </svg>
  );
}

function Brand() {
  return (
    <>
      <LogoMark />
      <span className="sr-only">ZAIDAAN</span>
      <span aria-hidden="true">
        {[..."ZAIDAAN"].map((letter, index) => <span key={index} data-brand-letter style={{ "--i": index } as CSSProperties}>{letter}</span>)}
      </span>
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const [chapter, setChapter] = useState("");
  // Pages other than home are their own place.
  const current = pathname === "/" ? chapter : pathname;
  const currentLabel = MENU_LINKS.find((link) => link.id === current)?.label;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const closeMenu = useCallback(() => { setMobileMenuOpen(false); document.body.style.overflow = ""; }, []);
  const openMenu = useCallback(() => { setMobileMenuOpen(true); document.body.style.overflow = "hidden"; }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPortalRoot(document.body);
  }, []);
  useEffect(() => {
    const update = (event: Event) => setChapter((event as CustomEvent<ChapterDetail>).detail.id);
    window.addEventListener("chapterchange", update);
    return () => window.removeEventListener("chapterchange", update);
  }, []);
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => { if (event.key === "Escape") closeMenu(); };
    if (mobileMenuOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen, closeMenu]);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleScroll = () => closeMenu();
    window.addEventListener("scroll", handleScroll, { passive: true, once: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen, closeMenu]);

  // The menu covers the page, so nothing behind it should take focus.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const page = [...document.querySelectorAll<HTMLElement>("[data-route-shell] > *")];
    page.forEach((element) => { element.inert = true; });
    document.querySelector<HTMLElement>("[data-menu-close]")?.focus();
    return () => {
      page.forEach((element) => { element.inert = false; });
      opener?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  // Rows gain weight as the pointer comes near.
  const weighRows = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    event.currentTarget.querySelectorAll("a").forEach((row) => {
      const rect = row.getBoundingClientRect();
      const distance = Math.abs(event.clientY - rect.top - rect.height / 2) / (rect.height * 3.5);
      row.style.setProperty("--w", String(Math.round(900 - 700 * Math.min(1, distance))));
    });
  };
  const restRows = (event: PointerEvent<HTMLElement>) => event.currentTarget.querySelectorAll("a").forEach((row) => row.style.removeProperty("--w"));

  const menu = (
    <motion.div className="site-menu" role="dialog" aria-modal="true" aria-label="Menu"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.76, 0, 0.24, 1] }}>
      <div className="site-menu__bar">
        <TransitionLink href="/" onClick={handleLogoClick} className="site-brand"><Brand /></TransitionLink>
        <button type="button" data-menu-close onClick={closeMenu} className="site-toggle site-toggle--close" aria-label="Close menu">Close<i aria-hidden="true" /></button>
      </div>
      <nav aria-label="Main" onPointerMove={weighRows} onPointerLeave={restRows}>
        {MENU_LINKS.map((link, index) => (
          <TransitionLink key={link.id} href={link.href} onClick={closeMenu} aria-current={link.id === current ? "true" : undefined} style={{ "--i": index } as CSSProperties}>
            <strong>{link.label}</strong>
            <em>{link.id === current ? "You are here" : link.note}</em>
          </TransitionLink>
        ))}
      </nav>
      <div className="site-menu__foot">
        <a href="/cv">Download CV</a>
        <a href={siteConfig.socials.github} target="_blank" rel="me noopener noreferrer">GitHub</a>
        <a href={siteConfig.socials.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
      </div>
    </motion.div>
  );

  return <>
    <header className="site-header">
      <TransitionLink href="/" onClick={handleLogoClick} className="site-brand"><Brand /></TransitionLink>
      <div className="site-chapter" aria-hidden="true">
        <AnimatePresence initial={false}>
          {currentLabel ? (
            <motion.span key={currentLabel} initial={{ y: reduceMotion ? 0 : "110%" }} animate={{ y: 0 }} exit={{ y: reduceMotion ? 0 : "-110%", opacity: reduceMotion ? 0 : 1 }} transition={{ duration: reduceMotion ? 0.01 : 0.4, ease: [0.16, 1, 0.3, 1] }}>
              {currentLabel}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      <nav aria-label="Chapters" className="site-links">
        {CHAPTER_LINKS.map((link) => (
          <TransitionLink key={link.id} href={link.href} data-label={link.label} aria-current={link.id === current ? "true" : undefined}><span>{link.label}</span></TransitionLink>
        ))}
      </nav>
      <button type="button" onClick={openMenu} className="site-toggle" aria-label="Open menu" aria-haspopup="dialog">Menu<i aria-hidden="true" /></button>
      <span className="site-progress" aria-hidden="true" />
    </header>
    {portalRoot ? createPortal(<AnimatePresence>{mobileMenuOpen ? menu : null}</AnimatePresence>, portalRoot) : null}
  </>;
}
