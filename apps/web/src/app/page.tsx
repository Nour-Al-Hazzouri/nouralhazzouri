import Image from "next/image";
import Link from "next/link";
import {
  Section,
  SiteFooter,
  SiteNavigation,
  buttonClasses,
  type SectionItem,
} from "@nour/ui";
import profilePic from "../../../../packages/ui/nour_al_hazzouri_pfp.png";

const LANDING_SECTIONS: readonly SectionItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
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
          className="flex min-h-[72vh] scroll-mt-[1rem] flex-col items-center justify-center py-[3rem] text-center"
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

          <p className="mt-4 mb-0 max-w-[34rem] text-[var(--muted)]">
            LT Software Development student in North Lebanon.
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
          lead="Who am I?"
        >
          <div className="grid max-w-[40rem] gap-4 text-[var(--muted)]">
            <p className="m-0">
              I&apos;m completing my formal IT degree at IPNET Tripoli while
              following a self-taught, project-driven roadmap toward becoming a
              full-stack software engineer. Alongside my studies, I&apos;m
              working through The Odin Project and building real apps to strengthen
              my programming habits and CS foundations.
            </p>
            <p className="m-0">
              My focus spans semantic HTML5, modern CSS, and JavaScript (ES6+),
              progressing into React, Next.js, strict TypeScript, software
              architecture, and system design. I also use AI-assisted and agentic
              engineering tools actively—treating them as collaborators under
              clear specifications, review, and supervision.
            </p>
            <p className="m-0">
              I&apos;m looking for junior developer roles, internships, or
              open-source collaborations where I can contribute and grow with an
              experienced team. Let&apos;s connect at{" "}
              <a
                href="mailto:nour.alhazzouri@tripoli.dev"
                className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
              >
                nour.alhazzouri@tripoli.dev
              </a>
              .
            </p>
          </div>
        </Section>

        <SiteFooter currentSite="web" includeNotes={false} />
      </main>
    </>
  );
}
