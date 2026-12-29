import labels from "../data/labels.json";

type TagListProps = {
  tags: readonly string[];
};

export default function TagList({ tags }: TagListProps) {
  return (
    <ul
      aria-label={labels.skillsAndTechnologies}
      className="mt-4 flex flex-wrap items-start gap-x-1.5 gap-y-2"
    >
      {tags.map((tag) => (
        <li
          className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs leading-5 font-medium text-teal-300"
          key={tag}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
