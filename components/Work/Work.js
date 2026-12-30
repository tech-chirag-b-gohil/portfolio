import { projects } from "@/constants/projects";
import ProjectCarousel from "./ProjectCarousel";
import ProjectCard from "./ProjectCard";
import ProjectPreview from "./ProjectPreview";

export default function Work() {
  return (
    <ProjectCarousel>
      {projects.map(project => (
        <ProjectCard key={project.id} project={project}>
          <ProjectPreview project={project} />
        </ProjectCard>
      ))}
    </ProjectCarousel>
  );
}
