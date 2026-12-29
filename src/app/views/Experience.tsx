import ExperienceCard from "../components/ExperienceCard";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
import { experienceRecords } from "../data";
import { experienceSection } from "../sections";
import {
  cardSpacingClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";

export default function Experience() {
  return (
    <section
      id={experienceSection.id}
      aria-labelledby={experienceSection.headingId}
      className={sectionSpacingClassName}
    >
      <StickySectionIdentifier section={experienceSection} />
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
