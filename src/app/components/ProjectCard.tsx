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
  "hover:[&:not(:has([data-project-demo-link]:hover))]:[--project-link-hover:1]";
const projectTitleClassName =
  "text-[color:color-mix(in_oklab,var(--color-teal-300)_calc(var(--project-link-hover,0)*100%),var(--color-slate-200))]! hover:text-teal-300!";
const projectArrowClassName =
  "translate-x-[calc(var(--project-link-hover,0)*var(--spacing))] translate-y-[calc(1px_-_var(--project-link-hover,0)*(1px_+_var(--spacing)))]";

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
              className={`${groupedLinkClassName} ${projectTitleClassName}`}
              href={project.link}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} repository (opens in a new tab)`}
            >
              {project.name}
              <LinkIndicator restingPositionClassName={projectArrowClassName} />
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
