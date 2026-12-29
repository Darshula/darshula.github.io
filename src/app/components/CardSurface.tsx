import type { ReactNode } from "react";

import type { CardData } from "../data/types";
import TagList from "./TagList";

type CardSurfaceProps = {
  data: CardData;
  heading: ReactNode;
  leading: ReactNode;
  leadingClassName?: string;
  children?: ReactNode;
  className?: string;
};

const cardSurfaceClassName =
  "group relative transition-opacity before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:rounded before:opacity-10 group-hover/list:opacity-50 hover:!opacity-100 hover:before:bg-slate-400";
const leadingColumnClassName = "relative col-span-2";

export default function CardSurface({
  data,
  heading,
  leading,
  leadingClassName,
  children,
  className,
}: CardSurfaceProps) {
  return (
    <div
      className={
        className
          ? `${cardSurfaceClassName} ${className}`
          : cardSurfaceClassName
      }
    >
      <div className="relative p-4">
        <div className="grid grid-cols-8 gap-8 md:gap-4">
          <div
            className={
              leadingClassName
                ? `${leadingColumnClassName} ${leadingClassName}`
                : leadingColumnClassName
            }
          >
            {leading}
          </div>
          <div className="col-span-6">
            <h3>{heading}</h3>
            <p className="text-sm leading-normal">{data.description}</p>
            {children}
            <TagList tags={data.tags} />
          </div>
        </div>
      </div>
    </div>
  );
}
