import { siteContent, type SectionId } from '../content/siteContent';
import { isPresent, presentList } from '../utils/content';
import { ProjectShowcase } from './ProjectShowcase';

interface ProjectsProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Projects({ visibleSections }: ProjectsProps) {
  if (!visibleSections.projects) {
    return null;
  }

  const { projects, ui } = siteContent;
  const visibleProjects = presentList(
    projects,
    (project) =>
      isPresent(project.title) || isPresent(project.intro) || isPresent(project.description)
  );
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">{ui.projects.eyebrow}</span>
          <h2 id="projects-heading" className="section__title">
            {ui.projects.heading}
          </h2>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="projects__list">
            {visibleProjects.map((project, index) => (
              <ProjectShowcase key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : null}

      </div>
    </section>
  );
}

