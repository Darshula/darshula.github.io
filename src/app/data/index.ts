import type {
  ExperienceData,
  ExperienceRecord,
  ProjectData,
  ProjectRecord,
} from "./types";

const filenameCollator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

const experienceModules = import.meta.glob<ExperienceData>(
  "./experience/*.json",
  { eager: true, import: "default" },
);
const projectModules = import.meta.glob<ProjectData>("./projects/*.json", {
  eager: true,
  import: "default",
});

export const experienceRecords: readonly ExperienceRecord[] =
  orderedRecords(experienceModules);
export const projectRecords: readonly ProjectRecord[] =
  orderedRecords(projectModules);

function orderedRecords<T extends object>(
  modules: Record<string, T>,
): (T & { readonly id: string })[] {
  return Object.entries(modules)
    .sort(([leftPath], [rightPath]) =>
      filenameCollator.compare(leftPath, rightPath),
    )
    .map(([path, data]) => ({
      ...data,
      id: path.slice(path.lastIndexOf("/") + 1, -".json".length),
    }));
}

export type {
  ExperienceData,
  ExperienceRecord,
  ProjectData,
  ProjectRecord,
} from "./types";
