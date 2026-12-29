import ExternalLink from "../components/ExternalLink";
import LinkIndicator from "../components/LinkIndicator";
import ProjectCard from "../components/ProjectCard";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
import { projectRecords } from "../data";
import { projectsSection } from "../sections";
import {
  featuredLinkTextClassName,
  groupedLinkClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";

export default function Projects() {
  return (
    <section
      id={projectsSection.id}
      aria-labelledby={projectsSection.headingId}
      className={sectionSpacingClassName}
    >
      <StickySectionIdentifier section={projectsSection} />
      <ul className={sectionListClassName}>
        {projectRecords.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <p className={featuredLinkTextClassName}>
        <ExternalLink
          href="https://github.com/Darshula?tab=repositories"

          className={groupedLinkClassName}
          accessibleLabel="View all projects on GitHub"
        >
          View All Projects on Github
          <LinkIndicator />
        </ExternalLink>
      </p>
    </section>
  );
}
