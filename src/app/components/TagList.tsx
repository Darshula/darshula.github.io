type TagListProps = {
  tags: string[];
};

const tagClassName =
  "flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300";

export default function TagList({ tags }: TagListProps) {
  return (
    <ul className="mt-2 flex flex-wrap">
      {tags.map((tag) => (
        <li className="mt-2 mr-1.5" key={tag}>
          <span className={tagClassName}>{tag}</span>
        </li>
      ))}
    </ul>
  );
}
