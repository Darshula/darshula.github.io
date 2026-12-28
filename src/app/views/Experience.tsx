import ExperienceCard from "../components/ExperienceCard";
import {
  cardSpacingClassName,
  sectionListClassName,
  sectionSpacingClassName,
} from "../styles/classNames";
import { StickySectionIdentifier } from "./Navbar";

const experiences = ["aicte", "ybifoundation"];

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
        {experiences.map((name) => (
          <li className={cardSpacingClassName} key={name}>
            <ExperienceCard name={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}
