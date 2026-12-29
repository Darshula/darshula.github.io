export type CardData = {
  readonly name: string;
  readonly description: string;
  readonly tags: readonly string[];
};

export type ProjectData = CardData & {
  readonly imageLink: string;
  readonly link: string;
  readonly demoLink?: string;
};

export type ProjectRecord = ProjectData & {
  readonly id: string;
};

export type ExperienceData = CardData & {
  readonly duration: string;
};

export type ExperienceRecord = ExperienceData & {
  readonly id: string;
};
