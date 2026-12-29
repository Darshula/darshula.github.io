import { groupedLinkClassName } from "../styles/classNames";
import ExternalLink from "./ExternalLink";
import LinkIndicator from "./LinkIndicator";

type FeaturedLinkProps = {
  href: string;
  label: string;
  className?: string;
};

const featuredLinkTextClassName = "leading-tight font-medium";

export default function FeaturedLink({
  href,
  label,
  className,
}: FeaturedLinkProps) {
  return (
    <p
      className={
        className
          ? `${className} ${featuredLinkTextClassName}`
          : featuredLinkTextClassName
      }
    >
      <ExternalLink href={href} className={groupedLinkClassName}>
        {label}
        <LinkIndicator />
      </ExternalLink>
    </p>
  );
}
