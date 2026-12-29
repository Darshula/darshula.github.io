import type { ProjectRecord } from "../data";
import {
  bodyTextClassName,
  cardContentColumnClassName,
  cardGridClassName,
  groupedLinkClassName,
} from "../styles/classNames";
import CardSurface from "./CardSurface";
import ChainLinkIcon from "./ChainLinkIcon";
import LinkIndicator from "./LinkIndicator";
import TagList from "./TagList";

type ProjectCardProps = {
  project: ProjectRecord;
};

const thumbnailWidth = 384;

const projectHoverClassName =
  "hover:[&:not(:has([data-project-demo-link]:hover))_[data-project-title]]:text-teal-300! hover:[&:not(:has([data-project-demo-link]:hover))_[data-project-title]>svg]:translate-x-1 hover:[&:not(:has([data-project-demo-link]:hover))_[data-project-title]>svg]:-translate-y-1";

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <CardSurface className={projectHoverClassName}>
      <div className={cardGridClassName}>
        <div className="relative col-span-2 mt-1 h-fit">
          <img
            className="aspect-[auto_16/9] h-auto max-w-full rounded-sm border-2 border-solid border-slate-900 group-hover:border-slate-600"
            src={project.imageLink}
            alt=""
            width={thumbnailWidth}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={cardContentColumnClassName}>
          <h3>
            <a
              className={groupedLinkClassName}
              data-project-title=""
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
          {project.demoLink && (
            <p className="mt-4 text-sm leading-tight font-medium">
              <a
                className="inline-flex items-center gap-2"
                data-project-demo-link=""
                href={project.demoLink}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.name} live demo (opens in a new tab)`}
              >
                <ChainLinkIcon />
                Live Demo
              </a>
            </p>
          )}
          <TagList tags={project.tags} />
        </div>
      </div>
    </CardSurface>
  );
}
