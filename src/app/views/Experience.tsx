import ExperienceCard from "../components/ExperienceCard";
import { StickySectionIdentifier } from "./Navbar";

const experiences = ["aicte", "ybifoundation"];

export default function Experience() {
    return (
        <section
            id="experience"
            className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
        >
            <StickySectionIdentifier sectionName="experience" />
            <ul className="group/list">
                {experiences.map((name) => (
                    <li className="mb-12" key={name}>
                        <ExperienceCard name={name} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
