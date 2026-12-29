import type { ReactNode } from "react";

import type { PortfolioSection } from "../sections";

type SectionLayoutProps = {
  section: PortfolioSection;
  children: ReactNode;
  className?: string;
};

const sectionSpacingClassName =
  "mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24";

export default function SectionLayout({
  section,
  children,
  className,
}: SectionLayoutProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={section.headingId}
      className={
        className
          ? `${sectionSpacingClassName} ${className}`
          : sectionSpacingClassName
      }
    >
      <div className="sticky top-0 z-100 -mx-6 bg-transparent px-6 py-5 pb-8 max-lg:backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2
          id={section.headingId}
          className="text-sm font-bold tracking-widest text-slate-200 uppercase lg:sr-only"
        >
          {section.label}
        </h2>
      </div>
      {children}
    </section>
  );
}
