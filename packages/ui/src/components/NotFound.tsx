import { buttonClasses } from "./Button";

export interface NotFoundProps {
  title?: string;
  note?: string;
  message?: string;
  href?: string;
  linkLabel?: string;
}

export function NotFound({
  title = "Page not found",
  note = "oops, wrong turn",
  message = "The page you are looking for does not exist or may have moved.",
  href = "/",
  linkLabel = "Back to home",
}: NotFoundProps) {
  return (
    <main
      id="main-content"
      className="page-column flex min-h-screen flex-col items-center justify-center py-16 text-center"
    >
      <p
        aria-hidden="true"
        className="font-handwriting m-0 -rotate-3 text-[clamp(1.6rem,5vw,2.4rem)] leading-none text-[var(--accent)]"
      >
        {note}
      </p>

      <p
        aria-hidden="true"
        className="m-0 mt-3 text-[clamp(4rem,16vw,7rem)] leading-none font-bold tracking-tight text-[var(--text)]"
      >
        404
      </p>

      <svg
        aria-hidden="true"
        viewBox="0 0 180 14"
        fill="none"
        className="mt-1 mb-6 h-3.5 w-36 text-[var(--accent)]"
      >
        <path
          d="M3 9 C42 3, 92 12, 136 5 C154 3, 168 6, 177 8"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <h1 className="m-0 text-[clamp(1.5rem,5vw,2rem)] leading-tight font-bold [overflow-wrap:anywhere]">
        {title}
      </h1>

      <p className="mt-3 mb-0 max-w-[36ch] text-[var(--muted)] [overflow-wrap:anywhere]">
        {message}
      </p>

      <div className="mt-8">
        <a href={href} className={buttonClasses("primary")}>
          {linkLabel}
        </a>
      </div>
    </main>
  );
}
