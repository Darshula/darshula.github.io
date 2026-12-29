import type { ExperienceRecord } from "../data/types";
import {
  bodyTextClassName,
  cardContentColumnClassName,
  cardGridClassName,
} from "../styles/classNames";
import CardSurface from "./CardSurface";
import TagList from "./TagList";

type ExperienceCardProps = {
  experience: ExperienceRecord;
};

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <CardSurface>
      <div className={cardGridClassName}>
        <div className="relative col-span-2">
          <p className="mt-1 text-xs leading-normal font-bold tracking-widest uppercase">
            {experience.duration}
          </p>
        </div>
        <div className={cardContentColumnClassName}>
          <h3>{experience.name}</h3>
          <p className={bodyTextClassName}>{experience.description}</p>
          <TagList tags={experience.tags} />
        </div>
      </div>
    </CardSurface>
  );
}
