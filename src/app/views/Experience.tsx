import ExperienceCard from "../components/ExperienceCard";
import { experienceRecords } from "../data";
import {
  cardSpacingClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";
import { StickySectionIdentifier } from "./Navbar";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={sectionSpacingClassName}
    >
      <StickySectionIdentifier
        sectionName="Experience"
        headingId="experience-heading"
      />
      <ul className={sectionListClassName}>
        {experienceRecords.map((experience) => (
          <li className={cardSpacingClassName} key={experience.id}>
            <ExperienceCard experience={experience} />
          </li>
        ))}
      </ul>
    </section>
  );
}
