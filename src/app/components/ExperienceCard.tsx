import { promises as fs } from "fs";
import { join } from "path";

import {
  bodyTextClassName,
  cardContentColumnClassName,
  cardGridClassName,
} from "../styles/classNames";
import CardSurface from "./CardSurface";
import TagList from "./TagList";

type ExperienceData = {
  name: string;
  description: string;
  duration: string;
  tags: string[];
};

type ExperienceCardProps = {
  name: string;
};

export default async function ExperienceCard({ name }: ExperienceCardProps) {
  const filePath = join(process.cwd(), "src/app/data", `${name}.json`);
  const experienceData: ExperienceData = JSON.parse(
    await fs.readFile(filePath, "utf8"),
  );

  return (
    <CardSurface>
      <div className={cardGridClassName}>
        <div className="relative col-span-2">
          <p className="mt-1 text-xs leading-normal font-bold tracking-widest uppercase">
            {experienceData.duration}
          </p>
        </div>
        <div className={cardContentColumnClassName}>
          <h3>{experienceData.name}</h3>
          <p className={bodyTextClassName}>{experienceData.description}</p>
          <TagList tags={experienceData.tags} />
        </div>
      </div>
    </CardSurface>
  );
}
