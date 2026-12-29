export type ProjectData = {
  readonly name: string;
  readonly description: string;
  readonly imageLink: string;
  readonly link: string;
  readonly demoLink?: string;
  readonly tags: readonly string[];
};

export type ProjectRecord = ProjectData & {
  readonly id: string;
};

export type ExperienceData = {
  readonly name: string;
  readonly description: string;
  readonly duration: string;
  readonly tags: readonly string[];
};

export type ExperienceRecord = ExperienceData & {
  readonly id: string;
};
