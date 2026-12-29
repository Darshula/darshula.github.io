import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  accessibleLabel?: string;
  title?: string;
  [attribute: `data-${string}`]: string | undefined;
};

const newTabAnnouncement = " (opens in a new tab)";

export default function ExternalLink({
  href,
  children,
  className,
  accessibleLabel,
  title,
  ...dataAttributes
}: ExternalLinkProps) {
  return (
    <a
      {...dataAttributes}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
      aria-label={
        accessibleLabel ? `${accessibleLabel}${newTabAnnouncement}` : undefined
      }
      title={title}
    >
      {children}
      {!accessibleLabel && (
        <span className="sr-only">{newTabAnnouncement}</span>
      )}
    </a>
  );
}
