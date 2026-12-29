import LinkIndicator from "../components/LinkIndicator";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
import { aboutSection } from "../sections";
import {
  featuredLinkTextClassName,
  groupedLinkClassName,
  paragraphSpacingClassName,
  sectionSpacingClassName,
} from "../styles/classNames";

export default function About() {
  return (
    <section
      id={aboutSection.id}
      aria-labelledby={aboutSection.headingId}
      className={`${sectionSpacingClassName} relative`}
    >
      <StickySectionIdentifier section={aboutSection} />
      <div>
        <p className={paragraphSpacingClassName}>
          I am a dedicated computer science student with a passion for creating
          dynamic web applications that enhance user engagement and
          accessibility. I thrive on the challenge of transforming complex ideas
          into intuitive digital experiences, ensuring that technology serves as
          a bridge between users and information.
        </p>
        <p className={paragraphSpacingClassName}>
          Recently, I completed my Master of Science degree in Computer Science
          at Indiana University Bloomington, where I focus on applied algorithms
          and software development. My academic projects have allowed me to
          explore various technologies, including building responsive web
          applications and collaborating on innovative solutions that address
          real-world challenges. I take pride in my ability to blend technical
          skills with a user-centered approach to design.
        </p>
        <p className={paragraphSpacingClassName}>
          In my free time, I enjoy experimenting with new programming languages
          and frameworks, constantly seeking to expand my skill set. I also have
          a passion for photography, capturing moments in nature and urban
          settings, which helps me appreciate the beauty of the world around me
          and inspires my creative process in technology.
        </p>
        <p className={`mt-8 ${featuredLinkTextClassName}`}>
          <a
            href="./TanmayKulkarniResume.pdf"
            target="_blank"
            rel="noreferrer noopener"
            className={groupedLinkClassName}
          >
            View Full Résumé
            <LinkIndicator />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
