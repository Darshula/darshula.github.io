import CardList from "../components/CardList";
import ExperienceCard from "../components/ExperienceCard";
import SectionLayout from "../components/SectionLayout";
import { experienceRecords } from "../data";
import { experienceSection } from "../sections";

export default function Experience() {
  return (
    <SectionLayout section={experienceSection}>
      <CardList
        records={experienceRecords}
        renderCard={(experience) => <ExperienceCard experience={experience} />}
      />
    </SectionLayout>
  );
}
