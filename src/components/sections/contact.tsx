"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { ScrollLetters } from "@/components/motion/scroll-letters";
import "./contact.css";

const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
const everySecond = (tick: () => void) => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
};

function LocalTime() {
  const time = useSyncExternalStore(everySecond, () => clock.format(new Date()), () => "");
  return <p>{time ? <>It is <strong>{time}</strong> in {siteConfig.location.locality}, Indonesia</> : siteConfig.location.label}</p>;
}

export function ContactSection({
  whatsappVisible = true,
  contactEmail = siteConfig.contact.email,
  availability,
}: {
  whatsappVisible?: boolean;
  contactEmail?: string;
  availability: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  return (
    <section id="contact" className="w-full" data-zone="dark">
      <div className="contact-track" data-contact-track>
        <div className="contact-pin">
          <div className="contact-sheet">
            <h2 data-contact-title>
              <span><ScrollLetters text="LET'S" /></span>{" "}
              <span><ScrollLetters text="WORK" /></span>{" "}
              <span><ScrollLetters text="TOGETHER" /></span>
            </h2>
            <div className="contact-facts">
              <p><strong>{availability}</strong><br />{profile.opportunityNote}</p>
              <LocalTime />
            </div>
          </div>
        </div>
      </div>

      <div className="contact-actions">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="contact-email"
          data-copied={copied || undefined}
          style={{ "--chars": contactEmail.length } as CSSProperties}
        >
          <strong data-scroll-heading><ScrollLetters text={contactEmail} /></strong>
          <span aria-live="polite">
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? "Copied to clipboard" : "Copy address"}
          </span>
        </button>
        <div className="contact-links">
          <a href={`mailto:${contactEmail}`}>Write an email <ArrowUpRight aria-hidden="true" /></a>
          {whatsappVisible ? (
            <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Message on WhatsApp <ArrowUpRight aria-hidden="true" /></a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
