import type { ReactNode } from "react";

type DecorativeIconProps = {
  className: string;
  children: ReactNode;
  viewBox?: string;
};

export default function DecorativeIcon({
  className,
  children,
  viewBox = "0 0 20 20",
}: DecorativeIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}
