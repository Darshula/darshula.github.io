import LinkIndicator from "../components/LinkIndicator";
import ProjectCard from "../components/ProjectCard";
import { StickySectionIdentifier } from "./Navbar";

const projects = ["careerspeak", "librarysystem", "fusionsage", "webplots", "neural_network"];

export default function Projects() {
    return (
        <section
            id="projects"
            className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
        >
            <StickySectionIdentifier sectionName="Projects" />
            <ul className="group/list">
                {projects.map((name) => (
                    <li className="mb-12" key={name}>
                        <ProjectCard name={name} />
                    </li>
                ))}
            </ul>
            <p className="font-medium leading-tight">
                <a
                    href="https://github.com/Darshula"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group"
                >
                    View All Projects on Github
                    <LinkIndicator />
                </a>
            </p>
        </section>
    );
}
