export const aboutSection = {
  id: "about",
  label: "About",
  headingId: "about-heading",
} as const;

export const projectsSection = {
  id: "projects",
  label: "Projects",
  headingId: "projects-heading",
} as const;

export const experienceSection = {
  id: "experience",
  label: "Experience",
  headingId: "experience-heading",
} as const;

export const navigationSections = [
  aboutSection,
  projectsSection,
  experienceSection,
] as const;

export type PortfolioSection = (typeof navigationSections)[number];
export type SectionId = PortfolioSection["id"];
