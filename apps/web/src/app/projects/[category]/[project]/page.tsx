import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb, SiteFooter, SiteNavigation, Tag } from "@nour/ui";
import { AI_LEVEL_LABELS, isAiAssisted } from "@/data/labels";
import {
  getAllCategories,
  getProjectBySlug,
  projects,
} from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    category: project.category,
    project: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ category: string; project: string }>;
}) {
  const { category, project: slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.category !== category) {
    notFound();
  }

  const categoryMeta = getAllCategories().find(
    (item) => item.slug === project.category,
  );
  const categoryLabel = categoryMeta?.fullName ?? project.category;

  return (
    <>
      {/* Open item: hiding SectionRail/IndexPill on detail pages via sections={[]} */}
      <SiteNavigation currentSite="web" sections={[]} includeNotes={false} />

      <main id="main-content" className="page-column pt-[5.5rem] pb-[3rem]">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.name },
          ]}
        />

        <h1 className="m-0 mt-4 text-[clamp(1.8rem,5vw,2.4rem)] leading-[1.15] font-bold">
          {project.name}
        </h1>

        <div className="mt-4 flex flex-wrap gap-2">
          <Tag>{project.stack.slice(0, 3).join(" / ")}</Tag>
          {project.aiLevel ? (
            <Tag highlighted={isAiAssisted(project.aiLevel)}>
              {AI_LEVEL_LABELS[project.aiLevel]}
            </Tag>
          ) : null}
          <Tag>{categoryLabel}</Tag>
          {project.sourceLabel ? <Tag>{project.sourceLabel}</Tag> : null}
        </div>

        <section className="py-[2rem]">
          <dl className="m-0 grid gap-5">
            <div>
              <dt className="font-bold text-[var(--text)]">What it is</dt>
              <dd className="m-0 mt-1 text-[var(--muted)]">
                {project.summary}
              </dd>
            </div>

            {project.featuredReason ? (
              <div>
                <dt className="font-bold text-[var(--text)]">Context</dt>
                <dd className="m-0 mt-1 text-[var(--muted)]">
                  {project.featuredReason}
                </dd>
              </div>
            ) : null}

            {project.highlights && project.highlights.length > 0 ? (
              <div>
                <dt className="font-bold text-[var(--text)]">
                  Highlights &amp; details
                </dt>
                <dd className="m-0 mt-1">
                  <ul className="m-0 grid list-disc gap-1.5 pl-5 text-[var(--muted)]">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}

            <div>
              <dt className="font-bold text-[var(--text)]">My role</dt>
              <dd className="m-0 mt-1 text-[var(--muted)]">{project.role}</dd>
            </div>

            {project.dates ? (
              <div>
                <dt className="font-bold text-[var(--text)]">Dates</dt>
                <dd className="m-0 mt-1 text-[var(--muted)]">
                  {project.dates}
                </dd>
              </div>
            ) : null}

            <div>
              <dt className="font-bold text-[var(--text)]">
                Stack and technologies
              </dt>
              <dd className="m-0 mt-1 text-[var(--muted)]">
                {project.stack.join(", ")}
              </dd>
            </div>

            {project.skills.length > 0 ? (
              <div>
                <dt className="font-bold text-[var(--text)]">Skills</dt>
                <dd className="m-0 mt-1 text-[var(--muted)]">
                  {project.skills.join(", ")}
                </dd>
              </div>
            ) : null}

            <div>
              <dt className="font-bold text-[var(--text)]">Links</dt>
              <dd className="m-0 mt-1 flex flex-col gap-1 text-[var(--muted)]">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="w-fit text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 [overflow-wrap:anywhere]"
                  >
                    Live preview
                  </a>
                ) : project.status ? (
                  <span>{project.status}</span>
                ) : null}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    className="w-fit text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 [overflow-wrap:anywhere]"
                  >
                    Repository
                  </a>
                ) : null}
              </dd>
            </div>

            {project.notes ? (
              <div>
                <dt className="font-bold text-[var(--text)]">Notes</dt>
                <dd className="m-0 mt-1 text-[var(--muted)]">
                  {project.notes}
                </dd>
              </div>
            ) : null}

            {project.groupedRepos && project.groupedRepos.length > 0 ? (
              <div>
                <dt className="mb-2 font-bold text-[var(--text)]">
                  Course exercises ({project.groupedRepos.length})
                </dt>
                <dd className="m-0">
                  <table className="w-full border-collapse text-left text-[0.92rem]">
                    <thead>
                      <tr className="border-b border-[var(--line)] text-[var(--text)]">
                        <th className="py-2 pr-3 font-bold">Project</th>
                        <th className="py-2 pr-3 font-bold">Notes</th>
                        <th className="hidden py-2 font-bold min-[700px]:table-cell">
                          Links
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.groupedRepos.map((repo) => {
                        const shortName = repo.name.replace(/^odin_/, "");
                        return (
                          <tr
                            key={repo.name}
                            className="border-b border-[var(--line)] align-top"
                          >
                            <td className="py-2 pr-3 font-bold text-[var(--text)] [overflow-wrap:anywhere]">
                              {repo.liveUrl ? (
                                <a
                                  href={repo.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                                >
                                  {shortName}
                                </a>
                              ) : (
                                shortName
                              )}
                            </td>
                            <td className="py-2 pr-3 text-[var(--muted)]">
                              {repo.summary ?? "—"}
                            </td>
                            <td className="hidden py-2 min-[700px]:table-cell">
                              <div className="flex flex-col gap-1">
                                <a
                                  href={repo.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                                >
                                  Repo
                                </a>
                                {repo.liveUrl ? (
                                  <a
                                    href={repo.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                                  >
                                    Live
                                  </a>
                                ) : null}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="mt-4 min-[700px]:hidden">
                    <p className="m-0 mb-2 font-bold text-[var(--text)]">
                      Repo Links
                    </p>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[0.92rem]">
                      {project.groupedRepos.map((repo) => (
                        <li key={repo.name}>
                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                          >
                            {repo.name.replace(/^odin_/, "")}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </dd>
              </div>
            ) : null}
          </dl>
        </section>

        <div className="mt-4">
          <Link
            href={`/projects/${project.category}`}
            className="inline-flex min-h-[44px] items-center font-bold text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
          >
            Back to projects
          </Link>
        </div>

        <SiteFooter currentSite="web" includeNotes={false} />
      </main>
    </>
  );
}
