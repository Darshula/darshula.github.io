import LinkIndicator from "../components/LinkIndicator";
import ProjectCard from "../components/ProjectCard";
import {
  cardSpacingClassName,
  featuredLinkTextClassName,
  groupedLinkClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";
import { StickySectionIdentifier } from "./Navbar";

const projects = [
  "careerspeak",
  "librarysystem",
  "fusionsage",
  "webplots",
  "neural_network",
];

export default function Projects() {
  return (
    <section id="projects" className={sectionSpacingClassName}>
      <StickySectionIdentifier sectionName="Projects" />
      <ul className={sectionListClassName}>
        {projects.map((name) => (
          <li className={cardSpacingClassName} key={name}>
            <ProjectCard name={name} />
          </li>
        ))}
      </ul>
      <p className={featuredLinkTextClassName}>
        <a
          href="https://github.com/Darshula"
          target="_blank"
          rel="noreferrer noopener"
          className={groupedLinkClassName}
        >
          View All Projects on Github
          <LinkIndicator />
        </a>
      </p>
    </section>
  );
}
