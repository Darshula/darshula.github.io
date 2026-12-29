import type { ReactNode } from "react";

import { cardSpacingClassName } from "../styles/classNames";
import DynamicBackground from "./DynamicBackground";

type CardSurfaceProps = {
  children: ReactNode;
};

const cardSurfaceClassName = `group relative ${cardSpacingClassName} transition-opacity group-hover/list:opacity-50 hover:!opacity-100`;

export default function CardSurface({ children }: CardSurfaceProps) {
  return (
    <div className={cardSurfaceClassName}>
      <DynamicBackground />
      <div className="relative p-4">{children}</div>
    </div>
  );
}
