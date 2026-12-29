"use client";

import { useEffect, useRef, useState } from "react";

import labels from "../data/labels.json";
import { contentId, navigationSections } from "../sections";
import type { SectionId } from "../sections";

type NavigationLinkProps = {
  id: SectionId;
  label: string;
  isActive: boolean;
};

const initialSectionId = navigationSections[0].id;
const navigationLinkClassName = "group flex items-center py-3 pr-8 uppercase";
const navigationIndicatorClassName =
  "mr-4 h-px w-8 shrink-0 origin-left bg-slate-600 transition-[scale,background-color] group-hover:scale-x-200 group-hover:bg-slate-200 group-focus-visible:scale-x-200 group-focus-visible:bg-slate-200";
const navigationLabelClassName =
  "text-xs font-bold tracking-widest text-slate-500 transition-[translate] group-hover:translate-x-8 group-hover:text-slate-200 group-focus-visible:translate-x-8 group-focus-visible:text-slate-200";

export default function SectionNavigation() {
  const [currentSection, setCurrentSection] =
    useState<SectionId>(initialSectionId);
  const lastActiveSection = useRef<SectionId>(initialSectionId);

  useEffect(() => {
    const sections = navigationSections.map(({ id }) => ({
      id,
      element: document.getElementById(id),
    }));
    let animationFrame: number | null = null;

    const updateCurrentSection = () => {
      const activationLine = window.innerHeight * 0.4;
      let activeSection: SectionId = initialSectionId;

      for (const { id, element } of sections) {
        if (!element || element.getBoundingClientRect().top > activationLine) {
          break;
        }
        activeSection = id;
      }

      if (activeSection === lastActiveSection.current) {
        return;
      }

      lastActiveSection.current = activeSection;
      setCurrentSection(activeSection);
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateCurrentSection();
      });
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    const content = document.getElementById(contentId);
    if (content) {
      resizeObserver.observe(content);
    }
    for (const { element } of sections) {
      if (element) {
        resizeObserver.observe(element);
      }
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <nav
      aria-label={labels.navigation.sections}
      className="nav sr-only focus-within:not-sr-only lg:not-sr-only lg:block"
    >
      <ul className="mt-24 w-max">
        {navigationSections.map(({ id, label }) => (
          <li key={id}>
            <NavigationLink
              id={id}
              label={label}
              isActive={currentSection === id}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function NavigationLink({ id, label, isActive }: NavigationLinkProps) {
  return (
    <a
      aria-current={isActive ? "location" : undefined}
      className={navigationLinkClassName}
      href={`#${id}`}
    >
      <span
        aria-hidden="true"
        className={`${navigationIndicatorClassName} ${isActive ? "scale-x-200 !bg-slate-200" : ""}`}
      />
      <span
        className={`${navigationLabelClassName} ${isActive ? "translate-x-8 !text-slate-200" : ""}`}
      >
        {label}
      </span>
    </a>
  );
}
