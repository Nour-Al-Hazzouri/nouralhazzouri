"use client";

import Link from "next/link";
import { useEffect, useId, useState, type MouseEvent } from "react";
import {
  Button,
  Card,
  Chip,
  ExpandableRow,
  Section,
  SiteFooter,
  SiteNavigation,
  Tag,
  type SectionItem,
} from "@nour/ui";
import { AI_LEVEL_LABELS, isAiAssisted } from "@/data/labels";
import type {
  Category,
  ProjectCategorySlug,
  ProjectEntry,
} from "@/data/schema";

const PROJECTS_SECTIONS: readonly SectionItem[] = [
  { id: "featured", label: "Featured" },
  { id: "all-projects", label: "All projects" },
];

export interface ProjectsBrowserProps {
  categories: readonly Category[];
  featuredProjects: readonly ProjectEntry[];
  allProjects: readonly ProjectEntry[];
  initialCategory?: ProjectCategorySlug;
}

function getCategoryFromPath(
  pathname: string,
  categories: readonly Category[],
): ProjectCategorySlug | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = match[1];
  return categories.some((category) => category.slug === slug)
    ? (slug as ProjectCategorySlug)
    : null;
}

export function ProjectsBrowser({
  categories,
  featuredProjects,
  allProjects,
  initialCategory,
}: ProjectsBrowserProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategorySlug | null>(initialCategory ?? null);
  const browserPanelId = useId();
  const isOpen = selectedCategory !== null;

  useEffect(() => {
    function handlePopState() {
      setSelectedCategory(
        getCategoryFromPath(window.location.pathname, categories),
      );
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [categories]);

  function selectCategory(slug: ProjectCategorySlug) {
    setSelectedCategory(slug);
    const nextUrl = `/projects/${slug}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState(null, "", nextUrl);
    }
  }

  function toggleBrowser() {
    if (isOpen) {
      setSelectedCategory(null);
      if (window.location.pathname !== "/projects") {
        window.history.pushState(null, "", "/projects");
      }
      return;
    }

    const firstSlug = categories[0]?.slug;
    if (firstSlug) {
      selectCategory(firstSlug);
    }
  }

  function handleChipClick(
    event: MouseEvent<HTMLAnchorElement>,
    slug: ProjectCategorySlug,
  ) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    selectCategory(slug);
  }

  const activeCategoryMeta = categories.find(
    (category) => category.slug === selectedCategory,
  );
  const visibleProjects = selectedCategory
    ? allProjects.filter((project) => project.category === selectedCategory)
    : [];
  const categoryNameBySlug = new Map(
    categories.map((category) => [category.slug, category.fullName]),
  );

  return (
    <>
      <SiteNavigation
        currentSite="web"
        sections={PROJECTS_SECTIONS}
        includeNotes={false}
      />

      <main id="main-content" className="page-column pt-[5.5rem]">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
        >
          Back to home
        </Link>

        <h1 className="m-0 mt-2 text-[clamp(1.8rem,5vw,2.4rem)] leading-[1.15] font-bold">
          Projects
        </h1>

        <Section
          id="featured"
          title="Featured"
          note="selected work"
          lead="Three projects that best show what I've built and how I work."
          compact
        >
          <ul className="m-0 grid list-none gap-4 p-0">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <Card variant="large">
                  <h3 className="m-0 text-[1.4rem] leading-[1.2] font-bold">
                    <Link
                      href={`/projects/${project.category}/${project.slug}`}
                      className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-2 mb-0 text-[var(--muted)]">
                    {project.summary}
                  </p>
                  {project.featuredReason ? (
                    <p className="mt-2 mb-0 text-[0.95rem] text-[var(--text)]">
                      {project.featuredReason}
                    </p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Tag>{project.stack.slice(0, 3).join(" / ")}</Tag>
                    {project.aiLevel ? (
                      <Tag highlighted={isAiAssisted(project.aiLevel)}>
                        {AI_LEVEL_LABELS[project.aiLevel]}
                      </Tag>
                    ) : null}
                    <Tag>{categoryNameBySlug.get(project.category)}</Tag>
                    {project.sourceLabel ? (
                      <Tag>{project.sourceLabel}</Tag>
                    ) : null}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="all-projects"
          title="All projects"
          lead="Browse every curated entry by context."
          compact
        >
          <Button
            variant={isOpen ? "secondary" : "primary"}
            aria-expanded={isOpen}
            aria-controls={browserPanelId}
            onClick={toggleBrowser}
          >
            {isOpen
              ? "Hide all projects"
              : `Show all projects (${allProjects.length})`}
          </Button>

          <div id={browserPanelId} hidden={!isOpen} className="mt-6">
            <nav aria-label="Project categories">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {categories.map((category) => {
                  const isCurrent = category.slug === selectedCategory;
                  return (
                    <li key={category.slug}>
                      <Chip
                        href={`/projects/${category.slug}`}
                        current={isCurrent}
                        onClick={(event) =>
                          handleChipClick(event, category.slug)
                        }
                      >
                        {category.shortLabel}
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {activeCategoryMeta ? (
              <p role="status" className="mt-4 mb-0 text-[var(--muted)]">
                Showing {activeCategoryMeta.fullName}: {visibleProjects.length}{" "}
                {visibleProjects.length === 1 ? "project" : "projects"}
              </p>
            ) : null}

            <div className="mt-4 flex flex-col gap-3">
              {visibleProjects.map((project) => {
                const subtitleParts = [
                  project.stack.slice(0, 3).join(", "),
                  project.aiLevel ? AI_LEVEL_LABELS[project.aiLevel] : null,
                  project.sourceLabel ?? null,
                ].filter(Boolean);

                return (
                  <ExpandableRow
                    key={project.slug}
                    title={project.name}
                    subtitle={subtitleParts.join(" · ")}
                  >
                    <dl className="m-0 grid gap-3">
                      <div>
                        <dt className="font-bold text-[var(--text)]">
                          What it is
                        </dt>
                        <dd className="m-0 text-[var(--muted)]">
                          {project.summary}
                        </dd>
                      </div>

                      {project.skills.length > 0 ? (
                        <div>
                          <dt className="font-bold text-[var(--text)]">
                            Skills
                          </dt>
                          <dd className="m-0 text-[var(--muted)]">
                            {project.skills.join(", ")}
                          </dd>
                        </div>
                      ) : null}

                      <div>
                        <dt className="font-bold text-[var(--text)]">Stack</dt>
                        <dd className="m-0 text-[var(--muted)]">
                          {project.stack.join(", ")}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-bold text-[var(--text)]">Links</dt>
                        <dd className="m-0 flex flex-col gap-1 text-[var(--muted)]">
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

                      {project.groupedRepos &&
                      project.groupedRepos.length > 0 ? (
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
                                  const shortName = repo.name.replace(
                                    /^odin_/,
                                    "",
                                  );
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

                    <div className="mt-4">
                      <Link
                        href={`/projects/${project.category}/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center font-bold text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                      >
                        Open project page
                      </Link>
                    </div>
                  </ExpandableRow>
                );
              })}
            </div>
          </div>
        </Section>

        <SiteFooter currentSite="web" includeNotes={false} />
      </main>
    </>
  );
}
