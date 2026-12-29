import FeaturedLink from "../components/FeaturedLink";
import SectionLayout from "../components/SectionLayout";
import about from "../data/about.json";
import profile from "../data/profile.json";
import { aboutSection } from "../sections";

const paragraphSpacingClassName = "mb-4";

export default function About() {
  return (
    <SectionLayout section={aboutSection} className="relative">
      <div>
        {about.paragraphs.map((paragraph, index) => (
          <p className={paragraphSpacingClassName} key={index}>
            {paragraph}
          </p>
        ))}
        <FeaturedLink {...profile.resumeLink} className="mt-8" />
      </div>
    </SectionLayout>
  );
}
