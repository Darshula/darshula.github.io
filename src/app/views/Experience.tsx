import { StickySectionIdentifier } from "./Navbar";
import ExperienceCard from "../components/ExperienceCard";

export default function Experience() {
    return (
        <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <StickySectionIdentifier sectionName="experience" />
            <ul className="group/list">
                <li className="mb-12"><ExperienceCard name="aicte" /></li>
                <li className="mb-12"><ExperienceCard name="ybifoundation" /></li>
            </ul>
        </section>
    );
};
