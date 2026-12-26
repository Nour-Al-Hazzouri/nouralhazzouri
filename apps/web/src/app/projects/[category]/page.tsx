import { notFound } from "next/navigation";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import {
  getAllCategories,
  getFeaturedProjects,
  projects,
} from "@/data/projects";
import type { ProjectCategorySlug } from "@/data/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategories().map((category) => ({
    category: category.slug,
  }));
}

export default async function ProjectsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categories = getAllCategories();
  const isValid = categories.some((item) => item.slug === category);

  if (!isValid) {
    notFound();
  }

  return (
    <ProjectsBrowser
      categories={categories}
      featuredProjects={getFeaturedProjects()}
      allProjects={projects}
      initialCategory={category as ProjectCategorySlug}
    />
  );
}
