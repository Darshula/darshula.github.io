import ExternalLink from "../components/ExternalLink";

export default function Attribution() {
  return (
    <footer>
      <p className="text-sm tracking-tight !text-slate-500">
        Visual design inspired by{" "}
        <ExternalLink href="https://brittanychiang.com">
          Brittany Chiang
        </ExternalLink>
        . Built with{" "}
        <ExternalLink href="https://nextjs.org">Next.js</ExternalLink> and{" "}
        <ExternalLink href="https://tailwindcss.com">Tailwind CSS</ExternalLink>
        , deployed on{" "}
        <ExternalLink href="https://vercel.com">Vercel</ExternalLink> and{" "}
        <ExternalLink href="https://pages.github.com">
          Github Pages
        </ExternalLink>
        . All text is set in the{" "}
        <ExternalLink href="https://rsms.me/inter/">Inter</ExternalLink>{" "}
        typeface.
      </p>
    </footer>
  );
}
