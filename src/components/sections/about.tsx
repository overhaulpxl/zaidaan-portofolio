"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { ScrollLetters, ScrollWords } from "@/components/motion/scroll-letters";
import { profile } from "@/content/profile";

const FACTS = [
  ["2,400+", "buyer-seller transactions completed as a middleman"],
  ["3.80", "GPA out of 4.00 at SMKN 1 Pacet"],
  ["B1", "German, Goethe-Zertifikat"],
] as const;

export function AboutSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="about" className="w-full px-[5vw] py-14 lg:py-28 relative overflow-x-clip">
      <div className="grid min-w-0 max-w-full grid-cols-1 gap-6 md:gap-[2rem] items-center lg:items-start lg:grid-cols-[minmax(0,37fr)_minmax(0,63fr)]">
        <div className="lg:hidden mb-8">
          <span className="font-['Inter'] text-[12px] font-semibold text-[#5c5f60] tracking-widest uppercase">CHAPTER 01</span>
          <div className="h-px w-full bg-black mt-2 mb-4" />
          <p data-scroll-heading className="font-['Montserrat'] text-[clamp(44px,13vw,120px)] font-black uppercase leading-[1] tracking-[-0.03em] text-black"><ScrollLetters text="IDENTITY" /></p>
        </div>

        <div data-portrait className="aspect-[3/4] min-w-0 w-full max-w-full flex justify-center lg:justify-end items-center relative mb-10 lg:mb-0 lg:sticky lg:top-28 lg:max-h-[calc(100svh-9rem)]">
          <div className="relative h-full w-full overflow-hidden border border-black bg-[#e8e8e8]">
            {portraitError ? (
              <div className="flex h-full w-full items-center justify-center p-8">
                <span className="font-['Inter'] text-[14px] font-semibold text-[#5c5f60] tracking-widest uppercase">PORTRAIT PENDING</span>
              </div>
            ) : (
              <Image
                src="/images/zaidaan-portrait.jpg"
                alt="Portrait of Zaidaan Zalfaa"
                fill
                sizes="(min-width: 1024px) 37vw, 90vw"
                className="object-cover"
                style={{ objectPosition: "50% 52%" }}
                onError={() => setPortraitError(true)}
              />
            )}
          </div>
        </div>

        <div className="min-w-0 w-full max-w-full lg:pl-6 flex flex-col justify-center">
          <div className="hidden lg:flex items-center gap-4 mb-6">
            <span className="font-['Inter'] text-[12px] font-semibold text-[#5c5f60] tracking-widest uppercase">CHAPTER 01</span>
            <div className="h-px w-16 bg-black" />
            <span className="font-['Inter'] text-[12px] font-semibold text-black tracking-widest uppercase">IDENTITY</span>
          </div>

          <h2 data-scroll-heading className="font-['Montserrat'] text-[clamp(38px,12vw,48px)] lg:text-[clamp(56px,4.5vw,68px)] font-black text-black uppercase leading-[1] mb-8 lg:mb-12 max-w-3xl">
            <span className="lg:block"><ScrollWords text="WHO IS" /></span>{" "}
            <span className="lg:block lg:whitespace-nowrap"><ScrollLetters text="ZAIDAAN" />{" "}<ScrollLetters text="ZALFAA?" /></span>
          </h2>

          <div data-ink className="w-full min-w-0 max-w-3xl mb-14 lg:mb-20">
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="max-w-full break-words font-['Inter'] text-[20px] lg:text-[clamp(22px,1.95vw,30px)] font-medium text-black leading-[1.5] mb-8 last:mb-0">
                {paragraph.split(" ").map((word, index) => <Fragment key={index}><span data-ink-word>{word}</span>{" "}</Fragment>)}
              </p>
            ))}
          </div>

          <dl className="mb-14 lg:mb-20 max-w-3xl border-t border-black">
            {FACTS.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1 border-b border-black py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <dt className="font-['Inter'] text-[15px] leading-snug text-[#4c4546] sm:max-w-[16rem]">{label}</dt>
                <dd data-focus-weight className="whitespace-nowrap font-['Montserrat'] text-[clamp(48px,6.6vw,104px)] font-black leading-none tracking-[-0.04em] text-black">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex w-full min-w-0 max-w-full flex-col sm:flex-row flex-wrap gap-4 lg:gap-6 items-start lg:items-center">
            <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-black text-white font-['Inter'] text-[14px] font-semibold uppercase tracking-widest hover:bg-[#1b1b1b] transition-colors">CONTACT ME</a>
            <a href="#experience" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-black text-black font-['Inter'] text-[14px] font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">VIEW EXPERIENCE</a>
            <a href="/api/download/cv" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-black text-black font-['Inter'] text-[14px] font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">DOWNLOAD CV</a>
            <a href="https://drive.google.com/drive/folders/1F6XRRyOsgl5-kmycSjma-6JlX7TionkH?usp=drive_link" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 py-2 font-['Inter'] text-[12px] font-bold text-black uppercase tracking-widest hover:opacity-65 transition-opacity">
              CERTIFICATES
              <svg className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
