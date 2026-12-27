import { promises as fs } from "fs";
import { join } from "path";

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
    const experienceData: ExperienceData = JSON.parse(await fs.readFile(filePath, "utf8"));

    return (
        <CardSurface>
            <div className="grid grid-cols-8 gap-8 md:gap-4">
                <div className="relative col-span-2">
                    <p className="mt-1 text-xs font-bold uppercase leading-normal tracking-widest">
                        {experienceData.duration}
                    </p>
                </div>
                <div className="col-span-6">
                    <h3>{experienceData.name}</h3>
                    <p className="text-sm leading-normal">{experienceData.description}</p>
                    <TagList tags={experienceData.tags} />
                </div>
            </div>
        </CardSurface>
    );
}
