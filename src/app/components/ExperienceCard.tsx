import type { ExperienceRecord } from "../data/types";
import CardSurface from "./CardSurface";

type ExperienceCardProps = {
  experience: ExperienceRecord;
};

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <CardSurface
      data={experience}
      heading={experience.name}
      leading={
        <p className="mt-1 text-xs leading-normal font-bold tracking-widest uppercase">
          {experience.duration}
        </p>
      }
    />
  );
}
