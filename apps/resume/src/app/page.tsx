import {
  Card,
  Section,
  SiteNavigation,
  Tag,
  buttonClasses,
  type SectionItem,
} from "@nour/ui";
import { CopyIdButton } from "../components/CopyIdButton";
import { loadResume } from "../data/loadResume";
import type { AiLevel } from "../data/schema";

const AI_LEVEL_LABELS: Record<Exclude<AiLevel, "none">, string> = {
  partial: "Hand-built with AI help",
  full: "AI-built from my specification",
};

const PORTFOLIO_PROJECT_LINKS: Record<string, string> = {
  "Odin Battleship": "https://nouralhazzouri.com/projects/the-odin-project/#battleship",
  Pharmy: "https://nouralhazzouri.com/projects/internship/#pharmy",
  Majorly: "https://nouralhazzouri.com/projects/personal/#majorly",
};

function formatDateRange(startDate?: string, endDate?: string): string {
  if (!startDate && !endDate) return "";
  if (startDate && (!endDate || endDate === "")) return `${startDate} – Present`;
  if (!startDate) return endDate ?? "";
  return startDate === endDate ? startDate : `${startDate} – ${endDate}`;
}

export default function ResumePage() {
  const resume = loadResume();
  const {
    basics,
    work,
    education,
    skills,
    certificates,
    languages,
    volunteer,
    projects,
    meta,
  } = resume;

  const locationText = [basics.location.city, basics.location.region]
    .filter(Boolean)
    .join(", ");

  const sections: SectionItem[] = [{ id: "top", label: "Top" }];
  if (basics.summary) sections.push({ id: "summary", label: "Summary" });
  if (work.length > 0) sections.push({ id: "experience", label: "Experience" });
  if (education.length > 0)
    sections.push({ id: "education", label: "Education" });
  if (skills.length > 0) sections.push({ id: "skills", label: "Skills" });
  if (certificates.length > 0)
    sections.push({ id: "certificates", label: "Certificates" });
  if (languages.length > 0)
    sections.push({ id: "languages", label: "Languages" });
  if (volunteer.length > 0)
    sections.push({ id: "volunteering", label: "Volunteering" });
  if (projects.length > 0)
    sections.push({ id: "projects", label: "Featured projects" });

  return (
    <>
      <SiteNavigation
        currentSite="resume"
        sections={sections}
        includeNotes={false}
      />

      <main id="main-content" className="page-column pb-16">
        <section
          id="top"
          aria-labelledby="top-heading"
          tabIndex={-1}
          className="scroll-mt-[1rem] border-b border-[var(--line)] pt-14 pb-10 min-[700px]:pt-20"
        >
          <p
            aria-hidden="true"
            className="font-handwriting m-0 mb-2 text-[clamp(1.4rem,4vw,2rem)] leading-none text-[var(--accent)]"
          >
            Hello, I&apos;m
          </p>

          <h1
            id="top-heading"
            className="m-0 text-[clamp(2rem,6vw,3.2rem)] leading-[1.1] font-bold [overflow-wrap:anywhere]"
          >
            {basics.name}
          </h1>

          <p className="mt-3 mb-0 text-[1.05rem] text-[var(--muted)] [overflow-wrap:anywhere]">
            {basics.label}
            {locationText ? ` · ${locationText}` : ""}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className={buttonClasses("primary")}
            >
              Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("secondary")}
            >
              Preview PDF
            </a>
          </div>

          <ul
            aria-label="Contact links"
            className="mt-6 mb-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-[0.95rem]"
          >
            <li>
              <a
                href={`mailto:${basics.email}`}
                className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 [overflow-wrap:anywhere]"
              >
                {basics.email}
              </a>
            </li>
            {basics.profiles.map((profile) => (
              <li key={profile.network}>
                <a
                  href={profile.url}
                  className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                >
                  {profile.network}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://nouralhazzouri.com"
                className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
              >
                Portfolio
              </a>
            </li>
          </ul>
        </section>

        {basics.summary ? (
          <Section id="summary" title="Summary" note="in short">
            <p className="m-0 max-w-[60ch] text-[var(--text)]">
              {basics.summary}
            </p>
          </Section>
        ) : null}

        {work.length > 0 ? (
          <Section id="experience" title="Experience" note="what I've done">
            <ul className="m-0 grid list-none gap-6 p-0">
              {work.map((entry, index) => {
                const dates = formatDateRange(entry.startDate, entry.endDate);
                return (
                  <li key={`${entry.name}-${entry.position}-${index}`}>
                    <Card>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="m-0 text-[1.15rem] font-bold [overflow-wrap:anywhere]">
                          {entry.position}
                        </h3>
                        {entry.aiLevel !== "none" ? (
                          <Tag>{AI_LEVEL_LABELS[entry.aiLevel]}</Tag>
                        ) : null}
                      </div>
                      <p className="mt-1 mb-0 text-[0.95rem] text-[var(--muted)] [overflow-wrap:anywhere]">
                        {[entry.name, entry.location, dates]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {entry.highlights && entry.highlights.length > 0 ? (
                        <ul className="mt-3 mb-0 grid list-disc gap-1.5 pl-5 text-[var(--text)]">
                          {entry.highlights.map((item) => (
                            <li key={item} className="[overflow-wrap:anywhere]">
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </Card>
                  </li>
                );
              })}
            </ul>
          </Section>
        ) : null}

        {education.length > 0 ? (
          <Section id="education" title="Education" note="where I studied">
            <ul className="m-0 grid list-none gap-4 p-0">
              {education.map((entry) => {
                const dates = formatDateRange(entry.startDate, entry.endDate);
                return (
                  <li key={`${entry.institution}-${entry.studyType}`}>
                    <Card>
                      <h3 className="m-0 text-[1.1rem] font-bold [overflow-wrap:anywhere]">
                        {entry.studyType}, {entry.area}
                      </h3>
                      <p className="mt-1 mb-0 text-[0.95rem] text-[var(--muted)] [overflow-wrap:anywhere]">
                        {[entry.institution, dates, entry.score]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </Section>
        ) : null}

        {skills.length > 0 ? (
          <Section id="skills" title="Skills" note="what I use">
            <div className="grid gap-6">
              {skills.map((group) => (
                <div key={group.name}>
                  <h3 className="m-0 mb-2 text-[1.05rem] font-bold [overflow-wrap:anywhere]">
                    {group.name}
                  </h3>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {group.keywords.map((keyword) => (
                      <li key={keyword}>
                        <Tag>{keyword}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {certificates.length > 0 ? (
          <Section id="certificates" title="Certificates" note="verified learning">
            <ul className="m-0 grid list-none gap-4 p-0">
              {certificates.map((cert) => (
                <li key={`${cert.issuer}-${cert.name}`}>
                  <Card>
                    <h3 className="m-0 text-[1.05rem] font-bold [overflow-wrap:anywhere]">
                      {cert.name}
                    </h3>
                    <p className="mt-1 mb-0 text-[0.95rem] text-[var(--muted)] [overflow-wrap:anywhere]">
                      {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                    </p>
                    {cert.credentialId ? (
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.95rem]">
                        <CopyIdButton value={cert.credentialId} />
                        {cert.issuer === "TechTalks" ? (
                          <a
                            href="https://verify.techtalkslb.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                          >
                            Verify on TechTalks
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                    {cert.url ? (
                      <p className="mt-2 mb-0 text-[0.95rem]">
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                        >
                          {cert.issuer === "TechTalks"
                            ? "View announcement"
                            : "Verify"}
                        </a>
                      </p>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {languages.length > 0 ? (
          <Section id="languages" title="Languages" note="what I speak">
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {languages.map((lang) => (
                <li key={lang.language}>
                  <Tag>{lang.language}</Tag>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {volunteer.length > 0 ? (
          <Section id="volunteering" title="Volunteering" note="giving back">
            <ul className="m-0 grid list-none gap-4 p-0">
              {volunteer.map((entry) => {
                const dates = formatDateRange(entry.startDate, entry.endDate);
                return (
                  <li key={`${entry.organization}-${entry.position}`}>
                    <Card>
                      <h3 className="m-0 text-[1.05rem] font-bold [overflow-wrap:anywhere]">
                        {entry.position}
                      </h3>
                      <p className="mt-1 mb-0 text-[0.95rem] text-[var(--muted)] [overflow-wrap:anywhere]">
                        {[entry.organization, dates].filter(Boolean).join(" · ")}
                      </p>
                      {entry.summary ? (
                        <p className="mt-2 mb-0 text-[0.95rem] text-[var(--text)] [overflow-wrap:anywhere]">
                          {entry.summary}
                        </p>
                      ) : null}
                    </Card>
                  </li>
                );
              })}
            </ul>
          </Section>
        ) : null}

        {projects.length > 0 ? (
          <Section id="projects" title="Featured projects" note="selected work">
            <ul className="m-0 grid list-none gap-4 p-0">
              {projects.map((project) => {
                const portfolioUrl =
                  PORTFOLIO_PROJECT_LINKS[project.name] ??
                  "https://nouralhazzouri.com/projects/";
                return (
                  <li key={project.name}>
                    <Card>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="m-0 text-[1.1rem] font-bold [overflow-wrap:anywhere]">
                          {project.name}
                        </h3>
                        {project.aiLevel !== "none" ? (
                          <Tag>{AI_LEVEL_LABELS[project.aiLevel]}</Tag>
                        ) : null}
                      </div>
                      <p className="mt-2 mb-0 text-[var(--muted)] [overflow-wrap:anywhere]">
                        {project.description}
                      </p>
                      <p className="mt-2 mb-0 text-[0.95rem]">
                        <a
                          href={portfolioUrl}
                          className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                        >
                          View on portfolio
                        </a>
                      </p>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </Section>
        ) : null}

        <footer className="mt-12 border-t border-[var(--line)] pt-6 text-[0.9rem] text-[var(--muted)]">
          Last updated: {meta.lastModified}
        </footer>
      </main>
    </>
  );
}
