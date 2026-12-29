import ExternalLink from "../components/ExternalLink";
import LinkIndicator from "../components/LinkIndicator";
import StickySectionIdentifier from "../components/StickySectionIdentifier";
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
        <p className={paragraphSpacingClassName}>
          Hi, I’m Tanmay. I’m a software engineer with a master’s in computer
          science from Indiana University Bloomington. I like building
          applications end to end, from figuring out how someone will use a
          feature to designing the services that make it work.
        </p>
        <p className={paragraphSpacingClassName}>
          For CareerSpeak, I led the team building a job preparation app,
          working on both the React Native interface and the API gateway behind
          it. My internships took me deeper into cloud and data engineering,
          where I built data pipelines and deployed machine learning models on
          AWS. I also enjoy the work that keeps a project easy to ship, like
          setting up automated tests and deployments for LibrarySystem.
        </p>
        <p className={paragraphSpacingClassName}>
          I work part time at IU Dining, where I use inventory and sales data to
          help plan what to restock. Outside work, I contribute to GrimReader,
          an open-source Android app, and run services on my own Linux server.
          When I step away from the keyboard, I like taking my camera out around
          town or into nature.
        </p>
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
