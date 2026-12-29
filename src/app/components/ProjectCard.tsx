import Image from "next/image";

import type { ProjectRecord } from "../data";
import {
  bodyTextClassName,
  cardContentColumnClassName,
  cardGridClassName,
} from "../styles/classNames";
import CardSurface from "./CardSurface";
import LinkIndicator from "./LinkIndicator";
import TagList from "./TagList";

type ProjectCardProps = {
  project: ProjectRecord;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <CardSurface>
      <div className={cardGridClassName}>
        <div className="relative col-span-2 mt-1 h-fit">
          <Image
            className="rounded-sm border-2 border-solid border-slate-900 group-hover:border-slate-600"
            src={project.imageLink}
            alt=""
            width={1280}
            height={1280}
          />
        </div>
        <div className={cardContentColumnClassName}>
          <h3>
            <a
              className="group"
              href={project.link}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} repository (opens in a new tab)`}
            >
              {project.name}
              <LinkIndicator />
            </a>
          </h3>
          <p className={bodyTextClassName}>{project.description}</p>
          <TagList tags={project.tags} />
        </div>
      </div>
    </CardSurface>
  );
}
