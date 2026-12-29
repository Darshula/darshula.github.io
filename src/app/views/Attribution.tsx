import ExternalLink from "../components/ExternalLink";
import attribution from "../data/attribution.json";

export default function Attribution() {
  return (
    <footer>
      <p className="text-sm tracking-tight !text-slate-500">
        {attribution.map(({ text, href }) =>
          href ? (
            <ExternalLink href={href} key={href}>
              {text}
            </ExternalLink>
          ) : (
            text
          ),
        )}
      </p>
    </footer>
  );
}
