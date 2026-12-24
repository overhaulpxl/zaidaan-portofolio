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
    const contactLetters = contact ? all(contact, "[data-contact-title] [data-letter]") : [];
    const contactTrack = contact?.querySelector<HTMLElement>("[data-contact-track]");
    const words = ink ? all(ink, "[data-ink-word]") : [];
    const records = all(document, "#experience article");
    const panels = all(document, "[data-work-panel]");
    const tracks = band ? all(band, "[data-band-track]") : [];
    const stack = document.querySelector<HTMLElement>("[data-work-stack]");
    const stage = document.querySelector<HTMLElement>("[data-skill-stage]");
    const slides = stage ? all(stage, "[data-skill-slide]") : [];
    const tabs = stage ? all(stage, "[data-skill-tab]") : [];
    const headings = all(document, "[data-scroll-heading]").map((heading) => ({ heading, letters: all(heading, "[data-letter]") }));
    const nearRows = document.getElementsByClassName("near-row") as HTMLCollectionOf<HTMLElement>;
    const tools = all(document, "[data-tool]");
    const toolIcons = all(document, "[data-tool-icon]");
    let shownTool = -1;
    const showTool = (current: number) => {
      if (current === shownTool) return;
      shownTool = current;
      toolIcons.forEach((icon, index) => {
        icon.toggleAttribute("data-active", index === current);
        icon.toggleAttribute("data-passed", index < current);
      });
    };
    const focusTitles = all(document, "[data-focus-weight]");
    const edu = document.querySelector<HTMLElement>("[data-edu-stage]");
    const eduTrack = edu?.querySelector<HTMLElement>("[data-edu-track]");
    const eduItems = edu ? all(edu, "[data-edu-item]") : [];
    const eduYears = edu ? all(edu, "[data-edu-year]") : [];
    const wordmark = document.querySelector<HTMLElement>("[data-wordmark]");
    const wordmarkLetters = wordmark ? all(wordmark, "[data-letter]") : [];
    const certs = all(document, "[data-cert]");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    records.forEach((record) => { record.dataset.zone = "light"; });
    if (contact && !reduced) contact.dataset.zone = "light";
    const zones = all(document, "[data-zone]");
    let raf = 0;
    let lastScroll = scrollY;
    let bandOffset = 0;
    let skew = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    // A single wave runs through the name when the page opens and on every return to the top.
    const WAVE = 2400;
    let waveStart = -WAVE;
    let waveArmed = false;

    if (!reduced) root.classList.add("scroll-scenes");

    // Weight changes would reflow the word, so every letter keeps the width of its heaviest form.
    const lockWidths = () => {
      const letters = [...heroLetters.flat(), ...contactLetters, ...headings.flatMap(({ letters: title }) => title), ...wordmarkLetters];
      letters.forEach((letter) => {
        weights.delete(letter);
        letter.style.width = "";
        letter.style.fontVariationSettings = `"wght" ${HEAVY}`;
      });
      const widths = letters.map((letter) => letter.getBoundingClientRect().width);
      letters.forEach((letter, index) => { letter.style.width = `${widths[index]}px`; });
    };

    const weights = new WeakMap<HTMLElement, number>();
    const setWeight = (letter: HTMLElement, amount: number) => {
      const weight = Math.round(LIGHT + (HEAVY - LIGHT) * clamp(amount));
      if (weights.get(letter) === weight) return;
      weights.set(letter, weight);
      letter.style.fontVariationSettings = `"wght" ${weight}`;
    };

    // Every box is measured once, before anything is written, so a frame costs one layout.
    const watched = [...new Set([hero, wordmark, portrait, ink, band, stage, edu, contact, contactTrack ?? null, ...records, ...panels, ...tools, ...certs, ...focusTitles, ...headings.map(({ heading }) => heading), ...zones])]
      .filter((element) => element !== null);
    let boxes = new Map<Element, DOMRect>();
    const readBoxes = () => { boxes = new Map([...watched, ...nearRows].map((element) => [element, element.getBoundingClientRect()])); };
    const boxOf = (element: Element) => boxes.get(element) ?? element.getBoundingClientRect();

    // Letters under the pointer thin out, in every large title.
    const smooth = (near: number) => near * near * (3 - 2 * near);
    const pointerThin = (letters: HTMLElement[], area: DOMRect) => {
      if (pointerX < area.left - 200 || pointerX > area.right + 200 || pointerY < area.top - 200 || pointerY > area.bottom + 200) return null;
      return letters.map((letter) => {
        const box = letter.getBoundingClientRect();
        return smooth(clamp(1 - Math.hypot(pointerX - box.left - box.width / 2, pointerY - box.top - box.height / 2) / 200));
      });
    };

    const renderChrome = () => {
      // The fixed header and chapter marker sit on whatever is behind them.
      // Later zones cover earlier ones.
      const isDark = (y: number) => zones.findLast((zone) => {
        const rect = boxOf(zone);
        return rect.top <= y && rect.bottom > y;
      })?.dataset.zone === "dark";
      root.toggleAttribute("data-header-dark", isDark(40));
      root.toggleAttribute("data-marker-dark", isDark(innerHeight / 2));
    };

    const render = () => {
      raf = 0;
      readBoxes();
      if (reduced) return renderChrome();
      const viewport = innerHeight;
      const left = root.scrollHeight - viewport - scrollY;
      const wordmarkHeight = wordmark?.offsetHeight ?? 0;
      const trackOverflow = eduTrack ? Math.max(0, eduTrack.scrollWidth - root.clientWidth) : 0;
      const delta = scrollY - lastScroll;
      lastScroll = scrollY;

      // 00: the name thins letter by letter and its lines part; the pointer thins letters it passes.
      const heroRect = hero ? boxOf(hero) : undefined;
      if (scrollY > viewport) waveArmed = true;
      if (heroRect && heroRect.bottom > 0 && heroLines.length) {
        // Done by the time the name reaches the header.
        const nameTop = heroLines[0].parentElement!.getBoundingClientRect().top + scrollY;
        const progress = clamp(scrollY / Math.max(200, nameTop - 40));
        if (waveArmed && scrollY < 4) startWave();
        const wave = (performance.now() - waveStart) / WAVE;
        const letterCount = heroLetters.flat().length;
        let position = 0;
        heroLines.forEach((line, lineIndex) => {
          line.style.transform = `translate3d(${(progress * (lineIndex ? 14 : -5)).toFixed(2)}vw,0,0)`;
          const letters = heroLetters[lineIndex];
          const letterBoxes = letters.map((letter) => letter.getBoundingClientRect());
          letters.forEach((letter, index) => {
            const box = letterBoxes[index];
            const distance = Math.hypot(pointerX - box.left - box.width / 2, pointerY - box.top - box.height / 2);
            const near = clamp(1 - distance / 240);
            const byScroll = clamp(progress * 2 - (index / letters.length) * 0.8);
            const byWave = wave < 1 ? smooth(clamp(1 - Math.abs(wave * 1.6 - 0.3 - position / letterCount) / 0.3)) : 0;
            position += 1;
            setWeight(letter, 1 - Math.max(byScroll, byWave, smooth(near)));
          });
        });
        if (wave < 1) request();
      }

      // 01: the portrait opens and the text fills with ink.
      if (portrait) {
        const rect = boxOf(portrait);
        const open = clamp((viewport - rect.top) / (viewport * 0.7));
        const drift = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        portrait.style.setProperty("--open", open.toFixed(3));
        portrait.style.setProperty("--drift", Math.max(-1, Math.min(1, drift)).toFixed(3));
      }
      if (ink) {
        const rect = boxOf(ink);
        const progress = clamp((viewport * 0.85 - rect.top) / (rect.height + viewport * 0.25));
        words.forEach((word, index) => {
          word.style.opacity = (0.45 + 0.55 * clamp(progress * (words.length + 12) - index)).toFixed(2);
        });
      }

      // 02: the job at reading height turns black.
      const focal = viewport * 0.5;
      records.forEach((record) => {
        const rect = boxOf(record);
        const reading = rect.top <= focal && rect.bottom > focal;
        record.toggleAttribute("data-reading", reading);
        record.dataset.zone = reading ? "dark" : "light";
        if (reading) record.style.setProperty("--read", ((focal - rect.top) / rect.height).toFixed(3));
      });

      // 03: each project slides over the previous one, which sinks back.
      panels.forEach((panel, index) => {
        const next = panels[index + 1];
        const covered = next ? clamp(1 - boxOf(next).top / viewport) : 0;
        const arrive = clamp(1 - boxOf(panel).top / viewport);
        panel.style.setProperty("--covered", covered.toFixed(3));
        panel.style.setProperty("--arrive", arrive.toFixed(3));
      });

      // 04: the stage holds still while the scroll turns through the skill groups.
      if (stage) {
        const travel = Math.max(1, boxOf(stage).height - viewport);
        const total = clamp(-boxOf(stage).top / travel);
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
        const rect = boxOf(band);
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

      // Section titles gain weight letter by letter on their way in.
      headings.forEach(({ heading, letters }) => {
        const rect = boxOf(heading);
        if (rect.top > viewport * 1.2 || rect.bottom < -viewport) return;
        const progress = clamp((viewport - rect.top) / (viewport * 0.55));
        const thin = pointerThin(letters, rect);
        letters.forEach((letter, index) => setWeight(letter, Math.min(progress * 2 - index / letters.length, 1 - (thin?.[index] ?? 0))));
      });

      // Reviews: the one at reading height steps forward.
      for (const row of nearRows) {
        const rect = boxOf(row);
        const distance = Math.abs(rect.top + rect.height / 2 - viewport / 2) / (viewport * 0.3);
        row.style.setProperty("--near", clamp(1 - distance).toFixed(3));
      }

      // 07: every certificate swings in and lands on the previous one, which sinks a little.
      certs.forEach((cert, index) => {
        const rect = boxOf(cert);
        const next = certs[index + 1];
        const covered = next ? clamp((rect.bottom - boxOf(next).top) / rect.height) : 0;
        cert.style.setProperty("--land", clamp((viewport - rect.top) / (viewport * 0.72)).toFixed(3));
        cert.style.setProperty("--covered", covered.toFixed(3));
      });

      // 01, 02, 05, 07: a title gains weight as it reaches the middle of the screen.
      focusTitles.forEach((title) => {
        const rect = boxOf(title);
        const distance = Math.abs(rect.top + rect.height / 2 - viewport / 2) / (viewport * 0.42);
        // From 900 down to 300.
        setWeight(title, 1 - 0.75 * clamp(distance));
      });

      // 05: the tool at reading height is heavy and its icon fills the frame.
      let nearest = 0;
      let nearestDistance = Infinity;
      tools.forEach((tool, index) => {
        const rect = boxOf(tool);
        const distance = Math.abs(rect.top + rect.height / 2 - viewport / 2);
        if (distance < nearestDistance) [nearest, nearestDistance] = [index, distance];
        const near = clamp(1 - distance / (viewport * 0.26));
        if (near > 0 || tool.style.getPropertyValue("--near") !== "0.000") tool.style.setProperty("--near", near.toFixed(3));
        setWeight(tool, 0.1 + 0.9 * near);
      });
      if (tools.length) showTool(nearest);

      // 06: the scroll moves the years sideways.
      if (edu && eduTrack) {
        const total = clamp(-boxOf(edu).top / Math.max(1, boxOf(edu).height - viewport));
        eduTrack.style.transform = `translate3d(${(-total * trackOverflow).toFixed(1)}px,0,0)`;
        const current = total * (eduItems.length - 1);
        eduYears.forEach((year, index) => setWeight(year, 1 - Math.abs(current - index)));
      }

      // Footer: the name rises out of the edge of the page.
      if (wordmark) {
        const progress = clamp(1 - left / Math.max(1, wordmarkHeight * 1.4));
        const thin = pointerThin(wordmarkLetters, boxOf(wordmark));
        wordmarkLetters.forEach((letter, index) => {
          const rise = clamp(progress * 1.8 - (index / wordmarkLetters.length) * 0.8);
          letter.style.transform = `translate3d(0,${((1 - rise) * 100).toFixed(1)}%,0)`;
          setWeight(letter, 1 - (thin?.[index] ?? 0));
        });
      }

      // 08: the window opens before the section arrives, then the letters gather into the line.
      if (contact && contactTrack && boxOf(contactTrack).top < viewport * 1.5 && boxOf(contactTrack).bottom > 0) {
        const rect = boxOf(contactTrack);
        const open = smooth(clamp((viewport - rect.top) / (viewport - 110)));
        contact.style.setProperty("--open", open.toFixed(4));
        contact.dataset.zone = open > 0.97 ? "dark" : "light";
        const gathered = clamp((viewport * 0.6 - rect.top) / (viewport * 0.6 + (rect.height - viewport) * 0.7));
        const thin = pointerThin(contactLetters, rect);
        contactLetters.forEach((letter, index) => {
          const own = smooth(clamp(gathered * 1.5 - ((index * 5) % contactLetters.length) / contactLetters.length * 0.5));
          const loose = 1 - own;
          letter.style.transform = `translate3d(${(Math.sin(index * 1.9) * 7 * loose).toFixed(2)}vw,${(Math.sin(index * 2.4 + 1) * 15 * loose).toFixed(2)}svh,0) rotate(${(Math.sin(index * 1.7) * 40 * loose).toFixed(1)}deg)`;
          setWeight(letter, Math.min(own, 1 - (thin?.[index] ?? 0)));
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
        weights.delete(title);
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
      request();
    };

    const onToolHover = (event: PointerEvent) => {
      const index = tools.indexOf((event.target as HTMLElement).closest<HTMLElement>("[data-tool]")!);
      if (index >= 0) showTool(index);
    };

    const onTab = (event: Event) => {
      const index = tabs.indexOf(event.currentTarget as HTMLElement);
      if (!stage) return;
      const travel = stage.offsetHeight - innerHeight;
      scrollTo({ top: scrollY + stage.getBoundingClientRect().top + (travel * (index + 0.7)) / tabs.length });
    };

    const startWave = () => {
      waveArmed = false;
      waveStart = performance.now();
      request();
    };
    const intro = new MutationObserver(() => {
      if (!root.classList.contains("intro-complete")) return;
      intro.disconnect();
      startWave();
    });
    if (root.classList.contains("intro-complete")) startWave();
    else intro.observe(root, { attributes: true, attributeFilter: ["class"] });

    tabs.forEach((tab) => tab.addEventListener("click", onTab));
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", measure, { passive: true });
    if (finePointer) addEventListener("pointermove", onPointer, { passive: true });
    const toolSection = document.getElementById("tools");
    if (finePointer && !reduced) toolSection?.addEventListener("pointerover", onToolHover);
    stack?.addEventListener("focusin", onFocus);
    measure();
    document.fonts?.ready.then(() => {
      measure();
      // The scenes make the page taller, so a link such as /#contact has to be followed again.
      const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (location.hash && entry?.type === "navigate") document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    });

    return () => {
      intro.disconnect();
      tabs.forEach((tab) => tab.removeEventListener("click", onTab));
      removeEventListener("scroll", request);
      removeEventListener("resize", measure);
      toolSection?.removeEventListener("pointerover", onToolHover);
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
