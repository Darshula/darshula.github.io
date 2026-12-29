import LinkIndicator from "../components/LinkIndicator";
import ProjectCard from "../components/ProjectCard";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
import { projectRecords } from "../data";
import { projectsSection } from "../sections";
import {
  cardSpacingClassName,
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
          <li className={cardSpacingClassName} key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <p className={featuredLinkTextClassName}>
        <a
          href="https://github.com/Darshula?tab=repositories"
          target="_blank"
          rel="noreferrer noopener"
          className={groupedLinkClassName}
          aria-label="View all projects on GitHub (opens in a new tab)"
        >
          View All Projects on Github
          <LinkIndicator />
        </a>
      </p>
    </section>
  );
}
