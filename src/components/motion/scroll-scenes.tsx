"use client";

import { useEffect } from "react";
import "./scroll-scenes.css";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const all = (root: ParentNode, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

const HEAVY = 900;
const LIGHT = 100;

/**
 * Scroll-driven scenes, mounted once per page; each scene runs only where its elements exist. Everything is derived from the scroll position,
 * so it runs backwards when scrolling up and stops when the page stops.
 * Without JavaScript or with reduced motion the page stays in its finished state;
 * reduced motion still gets the header and marker colours.
 */
export function ScrollScenes() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>("[data-weight-scene]");
    const contact = document.getElementById("contact");
    const portrait = document.querySelector<HTMLElement>("[data-portrait]");
    const ink = document.querySelector<HTMLElement>("[data-ink]");
    const band = document.querySelector<HTMLElement>("[data-band]");
    const heroLines = hero ? all(hero, "[data-hero-shift]") : [];
    const heroLetters = heroLines.map((line) => all(line, "[data-letter]"));
    const contactLetters = contact ? all(contact, "[data-letter]") : [];
    const words = ink ? all(ink, "[data-ink-word]") : [];
    const records = all(document, "#experience article");
    const panels = all(document, "[data-work-panel]");
    const tracks = band ? all(band, "[data-band-track]") : [];
    const stack = document.querySelector<HTMLElement>("[data-work-stack]");
    const stage = document.querySelector<HTMLElement>("[data-skill-stage]");
    const slides = stage ? all(stage, "[data-skill-slide]") : [];
    const tabs = stage ? all(stage, "[data-skill-tab]") : [];
    const focusTitles = all(document, "[data-focus-weight]");
    const edu = document.querySelector<HTMLElement>("[data-edu-stage]");
    const eduTrack = edu?.querySelector<HTMLElement>("[data-edu-track]");
    const eduItems = edu ? all(edu, "[data-edu-item]") : [];
    const eduYears = edu ? all(edu, "[data-edu-year]") : [];
    const wordmark = document.querySelector<HTMLElement>("[data-wordmark]");
    const wordmarkLetters = wordmark ? all(wordmark, "[data-letter]") : [];
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    records.forEach((record) => { record.dataset.zone = "light"; });
    const zones = all(document, "[data-zone]");
    let raf = 0;
    let lastScroll = scrollY;
    let bandOffset = 0;
    let skew = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    if (!reduced) root.classList.add("scroll-scenes");

    // Weight changes would reflow the word, so every letter keeps the width of its heaviest form.
    const lockWidths = () => {
      const letters = [...heroLetters.flat(), ...contactLetters];
      letters.forEach((letter) => {
        letter.style.width = "";
        letter.style.fontVariationSettings = `"wght" ${HEAVY}`;
      });
      const widths = letters.map((letter) => letter.getBoundingClientRect().width);
      letters.forEach((letter, index) => { letter.style.width = `${widths[index]}px`; });
    };

    const setWeight = (letter: HTMLElement, amount: number) => {
      letter.style.fontVariationSettings = `"wght" ${Math.round(LIGHT + (HEAVY - LIGHT) * clamp(amount))}`;
    };

    const renderChrome = () => {
      // The fixed header and chapter marker sit on whatever is behind them.
      // Later zones cover earlier ones.
      const isDark = (y: number) => zones.findLast((zone) => {
        const rect = zone.getBoundingClientRect();
        return rect.top <= y && rect.bottom > y;
      })?.dataset.zone === "dark";
      root.toggleAttribute("data-header-dark", isDark(40));
      root.toggleAttribute("data-marker-dark", isDark(innerHeight / 2));
    };

    const render = () => {
      raf = 0;
      if (reduced) return renderChrome();
      const viewport = innerHeight;
      const delta = scrollY - lastScroll;
      lastScroll = scrollY;

      // 00: the name thins letter by letter and its lines part; the pointer thins letters it passes.
      const heroRect = hero?.getBoundingClientRect();
      if (heroRect && heroRect.bottom > 0 && heroLines.length) {
        // Done by the time the name reaches the header.
        const nameTop = heroLines[0].parentElement!.getBoundingClientRect().top - heroRect.top;
        const progress = clamp(-heroRect.top / Math.max(120, nameTop - 40));
        heroLines.forEach((line, lineIndex) => {
          line.style.transform = `translate3d(${(progress * (lineIndex ? 14 : -5)).toFixed(2)}vw,0,0)`;
          const letters = heroLetters[lineIndex];
          const boxes = letters.map((letter) => letter.getBoundingClientRect());
          letters.forEach((letter, index) => {
            const box = boxes[index];
            const distance = Math.hypot(pointerX - box.left - box.width / 2, pointerY - box.top - box.height / 2);
            const near = clamp(1 - distance / 240);
            const byScroll = clamp(progress * 2 - (index / letters.length) * 0.8);
            setWeight(letter, 1 - Math.max(byScroll, near * near * (3 - 2 * near)));
          });
        });
      }

      // 01: the portrait opens and the text fills with ink.
      if (portrait) {
        const rect = portrait.getBoundingClientRect();
        const open = clamp((viewport - rect.top) / (viewport * 0.7));
        const drift = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        portrait.style.setProperty("--open", open.toFixed(3));
        portrait.style.setProperty("--drift", Math.max(-1, Math.min(1, drift)).toFixed(3));
      }
      if (ink) {
        const rect = ink.getBoundingClientRect();
        const progress = clamp((viewport * 0.85 - rect.top) / (rect.height + viewport * 0.25));
        words.forEach((word, index) => {
          word.style.opacity = (0.45 + 0.55 * clamp(progress * (words.length + 12) - index)).toFixed(2);
        });
      }

      // 02: the job at reading height turns black.
      const focal = viewport * 0.5;
      records.forEach((record) => {
        const rect = record.getBoundingClientRect();
        const reading = rect.top <= focal && rect.bottom > focal;
        record.toggleAttribute("data-reading", reading);
        record.dataset.zone = reading ? "dark" : "light";
      });

      // 03: each project slides over the previous one, which sinks back.
      panels.forEach((panel, index) => {
        const next = panels[index + 1];
        const covered = next ? clamp(1 - next.getBoundingClientRect().top / viewport) : 0;
        const arrive = clamp(1 - panel.getBoundingClientRect().top / viewport);
        panel.style.setProperty("--covered", covered.toFixed(3));
        panel.style.setProperty("--arrive", arrive.toFixed(3));
      });

      // 04: the stage holds still while the scroll turns through the skill groups.
      if (stage) {
        const travel = Math.max(1, stage.offsetHeight - viewport);
        const total = clamp(-stage.getBoundingClientRect().top / travel);
        const beat = Math.min(slides.length - 1, Math.floor(total * slides.length));
        stage.style.setProperty("--total", total.toFixed(4));
        stage.style.setProperty("--beat", String(beat));
        stage.dataset.zone = beat < slides.length / 2 ? "dark" : "light";
        slides.forEach((slide, index) => {
          slide.toggleAttribute("data-active", index === beat);
          slide.style.setProperty("--p", clamp(total * slides.length - index).toFixed(3));
          if (index === beat) tabs[index].setAttribute("aria-current", "true");
          else tabs[index].removeAttribute("aria-current");
        });
      }

      // The band runs with the scroll and leans with its speed.
      let settling = false;
      if (band) {
        const rect = band.getBoundingClientRect();
        if (rect.top < viewport && rect.bottom > 0) {
          bandOffset += delta;
          const targetSkew = Math.max(-12, Math.min(12, delta * 0.12));
          skew += (targetSkew - skew) * 0.16;
          settling = Math.abs(skew) > 0.05;
          if (!settling) skew = 0;
          tracks.forEach((track, index) => {
            const span = track.scrollWidth / 2;
            const moved = (((bandOffset * 0.6) % span) + span) % span;
            const x = index % 2 ? moved - span : -moved;
            track.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${(index % 2 ? skew : -skew).toFixed(2)}deg)`;
          });
        }
      }

      // 05, 07: a title gains weight as it reaches the middle of the screen.
      focusTitles.forEach((title) => {
        const rect = title.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - viewport / 2) / (viewport * 0.42);
        title.style.fontVariationSettings = `"wght" ${Math.round(900 - 600 * clamp(distance))}`;
      });

      // 06: the scroll moves the years sideways.
      if (edu && eduTrack) {
        const total = clamp(-edu.getBoundingClientRect().top / Math.max(1, edu.offsetHeight - viewport));
        const width = document.documentElement.clientWidth;
        eduTrack.style.transform = `translate3d(${(-total * Math.max(0, eduTrack.scrollWidth - width)).toFixed(1)}px,0,0)`;
        const current = total * (eduItems.length - 1);
        eduYears.forEach((year, index) => setWeight(year, 1 - Math.abs(current - index)));
      }

      // Footer: the name rises out of the edge of the page.
      if (wordmark) {
        const left = root.scrollHeight - viewport - scrollY;
        const progress = clamp(1 - left / Math.max(1, wordmark.offsetHeight * 1.4));
        wordmarkLetters.forEach((letter, index) => {
          const rise = clamp(progress * 1.8 - (index / wordmarkLetters.length) * 0.8);
          letter.style.transform = `translate3d(0,${((1 - rise) * 100).toFixed(1)}%,0)`;
        });
      }

      // 08: the closing line gains the weight the opening lost.
      if (contact) {
        const rect = contact.getBoundingClientRect();
        // The page may run out of scroll before the section reaches the top.
        const left = root.scrollHeight - viewport - scrollY;
        const travelled = viewport - rect.top;
        const progress = clamp(travelled / Math.min(viewport * 0.9, travelled + left));
        contactLetters.forEach((letter, index) => {
          setWeight(letter, progress * 2 - index / contactLetters.length);
        });
      }

      renderChrome();
      if (settling) request();
    };

    const request = () => { if (!raf) raf = requestAnimationFrame(render); };
    const measure = () => {
      if (reduced) return request();
      lockWidths();
      // A lighter title can wrap onto fewer lines; keep the height of the heaviest form.
      focusTitles.forEach((title) => {
        title.style.minHeight = "";
        title.style.fontVariationSettings = `"wght" ${HEAVY}`;
      });
      const heights = focusTitles.map((title) => title.offsetHeight);
      focusTitles.forEach((title, index) => { title.style.minHeight = `${heights[index]}px`; });
      // A panel taller than the screen sticks by its bottom edge, so nothing is cut off.
      panels.forEach((panel) => panel.style.setProperty("--stick", `${Math.min(0, innerHeight - panel.offsetHeight)}px`));
      request();
    };
    // Keyboard focus can land in a panel hidden under the next one: bring that panel back.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (reduced || !target.matches(":focus-visible")) return;
      const index = panels.findIndex((panel) => panel.contains(target));
      if (!stack || index < 0 || !panels[index + 1] || panels[index + 1].getBoundingClientRect().top > innerHeight * 0.6) return;
      const above = panels.slice(0, index).reduce((sum, panel) => sum + panel.offsetHeight, 0);
      // After the browser's own scroll to the focused element.
      requestAnimationFrame(() => scrollTo({ top: scrollY + stack.getBoundingClientRect().top + above, behavior: "instant" }));
    };
    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (hero && hero.getBoundingClientRect().bottom > 0) request();
    };

    const onTab = (event: Event) => {
      const index = tabs.indexOf(event.currentTarget as HTMLElement);
      if (!stage) return;
      const travel = stage.offsetHeight - innerHeight;
      scrollTo({ top: scrollY + stage.getBoundingClientRect().top + (travel * (index + 0.7)) / tabs.length });
    };

    tabs.forEach((tab) => tab.addEventListener("click", onTab));
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", measure, { passive: true });
    if (finePointer) addEventListener("pointermove", onPointer, { passive: true });
    stack?.addEventListener("focusin", onFocus);
    measure();
    document.fonts?.ready.then(measure);

    return () => {
      tabs.forEach((tab) => tab.removeEventListener("click", onTab));
      removeEventListener("scroll", request);
      removeEventListener("resize", measure);
      stack?.removeEventListener("focusin", onFocus);
      removeEventListener("pointermove", onPointer);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove("scroll-scenes");
      root.removeAttribute("data-header-dark");
      root.removeAttribute("data-marker-dark");
    };
  }, []);

  return null;
}
