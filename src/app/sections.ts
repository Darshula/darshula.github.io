import labels from "./data/labels.json";

export const contentId = "content";
export const aboutSection = createSection("about");
export const projectsSection = createSection("projects");
export const experienceSection = createSection("experience");

export const navigationSections = [
  aboutSection,
  projectsSection,
  experienceSection,
] as const;

export type PortfolioSection = (typeof navigationSections)[number];
export type SectionId = PortfolioSection["id"];

function createSection<Id extends keyof typeof labels.sections>(id: Id) {
  return {
    id,
    label: labels.sections[id],
    headingId: `${id}-heading`,
  } as const;
}
