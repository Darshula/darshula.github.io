import { promises as fs } from "fs";
import { join } from "path";
import Image from "next/image";

import CardSurface from "./CardSurface";
import LinkIndicator from "./LinkIndicator";
import TagList from "./TagList";

type ProjectData = {
    name: string;
    description: string;
    imageLink: string;
    link: string;
    tags: string[];
};

type ProjectCardProps = {
    name: string;
};

export default async function ProjectCard({ name }: ProjectCardProps) {
    const filePath = join(process.cwd(), "src/app/data", `${name}.json`);
    const projectData: ProjectData = JSON.parse(await fs.readFile(filePath, "utf8"));

    return (
        <CardSurface>
            <a
                className="block"
                href={projectData.link}
                target="_blank"
                rel="noreferrer noopener"
            >
                <div className="grid grid-cols-8 gap-8 md:gap-4">
                    <div className="relative col-span-2 mt-1 h-fit">
                        <Image
                            className="rounded-sm border-2 border-solid border-slate-900 group-hover:border-slate-600"
                            src={projectData.imageLink}
                            alt={projectData.name}
                            width={1280}
                            height={1280}
                        />
                    </div>
                    <div className="col-span-6">
                        <h3>
                            {projectData.name}
                            <LinkIndicator />
                        </h3>
                        <p className="text-sm leading-normal">{projectData.description}</p>
                        <TagList tags={projectData.tags} />
                    </div>
                </div>
            </a>
        </CardSurface>
    );
}
