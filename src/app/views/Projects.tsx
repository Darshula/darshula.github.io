import CardList from "../components/CardList";
import FeaturedLink from "../components/FeaturedLink";
import ProjectCard from "../components/ProjectCard";
import SectionLayout from "../components/SectionLayout";
import { projectRecords } from "../data";
import profile from "../data/profile.json";
import { projectsSection } from "../sections";

export default function Projects() {
  return (
    <SectionLayout section={projectsSection}>
      <CardList
        records={projectRecords}
        renderCard={(project) => <ProjectCard project={project} />}
      />
      <FeaturedLink {...profile.projectsLink} />
    </SectionLayout>
  );
}
