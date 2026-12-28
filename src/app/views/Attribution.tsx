export default function Attribution() {
  return (
    <footer>
      <p className="text-sm tracking-tight !text-slate-500">
        Visual design inspired by{" "}
        <a
          href="https://brittanychiang.com"
          target="_blank"
          rel="noreferrer noopener"
        >
          Brittany Chiang
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        . Built with{" "}
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noreferrer noopener"
        >
          Next.js
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}and{" "}
        <a
          href="https://tailwindcss.com"
          target="_blank"
          rel="noreferrer noopener"
        >
          Tailwind CSS
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        , deployed on{" "}
        <a
          href="https://vercel.com"
          target="_blank"
          rel="noreferrer noopener"
        >
          Vercel
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {" "}and{" "}
        <a
          href="https://pages.github.com"
          target="_blank"
          rel="noreferrer noopener"
        >
          Github Pages
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        . All text is set in the{" "}
        <a
          href="https://rsms.me/inter/"
          target="_blank"
          rel="noreferrer noopener"
        >
          Inter
          <span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        typeface.
      </p>
    </footer>
  );
}
