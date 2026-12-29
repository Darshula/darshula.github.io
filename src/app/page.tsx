import GradientBack from "./components/GradientBack";
import labels from "./data/labels.json";
import { contentId } from "./sections";
import About from "./views/About";
import Attribution from "./views/Attribution";
import Experience from "./views/Experience";
import Navbar from "./views/Navbar";
import Projects from "./views/Projects";

export default function Home() {
  return (
    <div>
      <GradientBack className="bg-slate-900" />
      <a
        href={`#${contentId}`}
        className="absolute top-0 left-0 z-110 -translate-x-full rounded bg-slate-900 px-4 py-3 text-sm font-bold tracking-widest uppercase focus-visible:translate-x-0"
      >
        {labels.navigation.skipToContent}
      </a>
      <div className="inset-0 mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:flex lg:justify-between lg:gap-4 lg:py-0">
        <Navbar />
        <Content />
      </div>
    </div>
  );
}

function Content() {
  return (
    <main id={contentId} tabIndex={-1} className="pt-24 lg:w-[52%] lg:py-24">
      <About />
      <Projects />
      <Experience />
      <Attribution />
    </main>
  );
}
