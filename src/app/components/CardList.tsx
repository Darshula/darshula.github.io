import type { ReactNode } from "react";

type CardListProps<Entry extends { id: string }> = {
  records: readonly Entry[];
  renderCard: (record: Entry) => ReactNode;
};

export default function CardList<Entry extends { id: string }>({
  records,
  renderCard,
}: CardListProps<Entry>) {
  return (
    <ul className="group/list *:mb-12">
      {records.map((record) => (
        <li key={record.id}>{renderCard(record)}</li>
      ))}
    </ul>
  );
}
