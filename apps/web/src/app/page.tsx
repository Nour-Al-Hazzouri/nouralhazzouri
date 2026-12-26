import Image from "next/image";
import Link from "next/link";
import {
  Card,
  Section,
  SITES,
  SiteNavigation,
  buttonClasses,
  type SectionItem,
} from "@nour/ui";
import profilePic from "../../../../packages/ui/nour_al_hazzouri_pfp.png";

const LANDING_SECTIONS: readonly SectionItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "site", label: "About this site" },
];

export default function HomePage() {
  return (
    <>
      <SiteNavigation
        currentSite="web"
        sections={LANDING_SECTIONS}
        includeNotes={false}
      />

      <main id="main-content" className="page-column">
        <section
          id="home"
          aria-labelledby="home-heading"
          tabIndex={-1}
          className="flex min-h-screen scroll-mt-[1rem] flex-col items-center justify-center py-[5rem] text-center"
        >
          <div className="mb-8 flex max-w-full flex-col-reverse items-center justify-center gap-3 min-[700px]:flex-row min-[700px]:gap-5">
            <Image
              src={profilePic}
              alt="Portrait of Nour Al Hazzouri"
              priority
              className="h-36 w-36 shrink-0 rounded-full border border-[var(--line)] object-cover min-[700px]:h-44 min-[700px]:w-44"
            />

            <div className="flex flex-col items-center min-[700px]:items-start">
              <p className="font-handwriting m-0 -rotate-7 text-[clamp(1.6rem,5vw,2.4rem)] leading-none text-[var(--accent)]">
                This is me!
              </p>

              {/* Arrow pointing down on narrow screens (< 700px) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 48 44"
                fill="none"
                className="mt-1 h-10 w-12 text-[var(--accent)] min-[700px]:hidden"
              >
                <path
                  d="M24 4 C22 18, 25 28, 24 38"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M16 31 L24 39 L32 31"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Arrow pointing left on wide screens (>= 700px) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 64 36"
                fill="none"
                className="mt-1 hidden h-9 w-16 text-[var(--accent)] min-[700px]:block"
              >
                <path
                  d="M58 8 C42 22, 26 24, 6 20"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14 13 L5 20 L13 28"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <h1
            id="home-heading"
            className="m-0 text-[clamp(2.2rem,6vw,3.4rem)] leading-[1.1] font-bold"
          >
            Nour Al Hazzouri
          </h1>

          {/* Placeholder copy — replace with final hero line */}
          <p className="mt-4 mb-0 max-w-[34rem] text-[var(--muted)]">
            [Placeholder] Full-stack web development student in North Lebanon.
          </p>

          <div className="mt-8">
            <Link href="/projects" className={buttonClasses("primary")}>
              See my projects
            </Link>
          </div>
        </section>

        <Section
          id="about"
          title="About me"
          note="a quick intro"
          lead="[Placeholder] Short introduction about Nour will go here."
        >
          <p className="m-0 max-w-[34rem] text-[var(--muted)]">
            [Placeholder] Replace this section with final copy covering
            background, focus in web development, and how projects are built.
          </p>
        </Section>

        <Section
          id="site"
          title="About this site"
          note="how it's organized"
          lead="My personal ecosystem is split into focused sites sharing the same navigation."
        >
          <ul className="m-0 grid list-none gap-4 p-0">
            {SITES.filter((site) => site.id !== "notes").map((site) => {
              const isCurrent = site.id === "web";
              const hostname = new URL(site.href).host;

              return (
                <li key={site.id}>
                  <Card>
                    <h3 className="m-0 text-[1.15rem] font-bold [overflow-wrap:anywhere]">
                      {isCurrent ? (
                        <span className="text-[var(--text)]">{hostname}</span>
                      ) : (
                        <a
                          href={site.href}
                          className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                        >
                          {hostname}
                          <span className="sr-only">
                            {" "}
                            (opens a different site)
                          </span>
                        </a>
                      )}
                    </h3>
                    <p className="mt-2 mb-0 text-[var(--muted)]">
                      {site.label}
                    </p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Section>
      </main>
    </>
  );
}
