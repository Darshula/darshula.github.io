import ExternalLink from "../components/ExternalLink";
import LinkIndicator from "../components/LinkIndicator";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
import about from "../data/about.json";
import { aboutSection } from "../sections";
import {
  featuredLinkTextClassName,
  groupedLinkClassName,
  sectionSpacingClassName,
} from "../styles/classNames";

const paragraphSpacingClassName = "mb-4";

export default function About() {
  return (
    <section
      id={aboutSection.id}
      aria-labelledby={aboutSection.headingId}
      className={`${sectionSpacingClassName} relative`}
    >
      <StickySectionIdentifier section={aboutSection} />
      <div>
        {about.paragraphs.map((paragraph, index) => (
          <p className={paragraphSpacingClassName} key={index}>
            {paragraph}
          </p>
        ))}
        <p className={`mt-8 ${featuredLinkTextClassName}`}>
          <ExternalLink
            href="./TanmayKulkarniResume.pdf"
            className={groupedLinkClassName}
          >
            View Full Résumé
            <LinkIndicator />
          </ExternalLink>
        </p>
      </div>
    </section>
  );
}
