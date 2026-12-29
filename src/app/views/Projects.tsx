import LinkIndicator from "../components/LinkIndicator";
import ProjectCard from "../components/ProjectCard";
import { projectRecords } from "../data";
import {
  cardSpacingClassName,
  featuredLinkTextClassName,
  groupedLinkClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";
import { StickySectionIdentifier } from "./Navbar";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={sectionSpacingClassName}
    >
      <StickySectionIdentifier
        sectionName="Projects"
        headingId="projects-heading"
      />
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
