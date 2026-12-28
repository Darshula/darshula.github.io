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
    <section id="experience" className={sectionSpacingClassName}>
      <StickySectionIdentifier sectionName="experience" />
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
