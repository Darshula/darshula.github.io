import { tagPillClassName } from "../styles/classNames";

type TagListProps = {
  tags: string[];
};

export default function TagList({ tags }: TagListProps) {
  return (
    <ul
      aria-label="Skills and technologies"
      className="mt-2 flex flex-wrap"
    >
      {tags.map((tag) => (
        <li className="mt-2 mr-1.5" key={tag}>
          <span className={tagPillClassName}>{tag}</span>
        </li>
      ))}
    </ul>
  );
}
