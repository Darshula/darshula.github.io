import type { ReactNode } from "react";

import { cardSpacingClassName } from "../styles/classNames";

type CardSurfaceProps = {
  children: ReactNode;
  className?: string;
};

const cardSurfaceClassName = `group relative ${cardSpacingClassName} transition-opacity before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:rounded before:opacity-10 group-hover/list:opacity-50 hover:!opacity-100 hover:before:bg-slate-400`;

export default function CardSurface({ children, className }: CardSurfaceProps) {
  const surfaceClassName = className
    ? `${cardSurfaceClassName} ${className}`
    : cardSurfaceClassName;

  return (
    <div className={surfaceClassName}>
      <div className="relative p-4">{children}</div>
    </div>
  );
}
