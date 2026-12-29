"use client";

import { useEffect, useState } from "react";

import { navigationSections } from "../sections";
import type { SectionId } from "../sections";

type NavigationLinkProps = {
  id: SectionId;
  label: string;
  isActive: boolean;
};

const navigationLinkClassName = "group flex items-center py-3 uppercase";
const navigationIndicatorClassName =
  "mr-4 h-px w-8 bg-slate-600 transition-[width,background-color] group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200";
const navigationLabelClassName =
  "text-xs font-bold tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200";

export default function SectionNavigation() {
  const [currentSection, setCurrentSection] = useState<SectionId>(
    navigationSections[0].id,
  );

  useEffect(() => {
    const sections = navigationSections.map(({ id }) => ({
      id,
      element: document.getElementById(id),
    }));
    let animationFrame: number | null = null;

    const updateCurrentSection = () => {
      const activationLine = window.innerHeight * 0.4;
      let activeSection: SectionId = navigationSections[0].id;

      for (const { id, element } of sections) {
        if (!element || element.getBoundingClientRect().top > activationLine) {
          break;
        }
        activeSection = id;
      }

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

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <nav
      aria-label="Section navigation"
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
        className={`${navigationIndicatorClassName} ${isActive ? "w-16 !bg-slate-200" : ""}`}
      />
      <span
        className={`${navigationLabelClassName} ${isActive ? "!text-slate-200" : ""}`}
      >
        {label}
      </span>
    </a>
  );
}
