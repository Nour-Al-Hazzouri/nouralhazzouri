import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import {
  getAllCategories,
  getFeaturedProjects,
  projects,
} from "@/data/projects";

export default function ProjectsPage() {
  return (
    <ProjectsBrowser
      categories={getAllCategories()}
      featuredProjects={getFeaturedProjects()}
      allProjects={projects}
    />
  );
}
