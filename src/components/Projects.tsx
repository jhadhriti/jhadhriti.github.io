import { siteContent, type SectionId } from '../content/siteContent';
import { isPresent, presentList, presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';
import { ProjectShowcase } from './ProjectShowcase';

interface ProjectsProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Projects({ visibleSections }: ProjectsProps) {
  const { ref: moreWorkRef, isVisible: moreWorkVisible } = useReveal<HTMLDivElement>();

  if (!visibleSections.projects) {
    return null;
  }

  const { projects, moreWork, ui } = siteContent;
  const visibleProjects = presentList(
    projects,
    (project) =>
      isPresent(project.title) || isPresent(project.intro) || isPresent(project.description)
  );
  const visibleMoreWork = presentList(
    moreWork,
    (item) => isPresent(item.title) || isPresent(item.description)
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

        {visibleMoreWork.length > 0 ? (
          <div
            ref={moreWorkRef}
            className={`more-work reveal${moreWorkVisible ? ' is-visible' : ''}`}
          >
            <h3 className="more-work__heading">{ui.projects.moreWorkHeading}</h3>
            <ul className="more-work__list">
              {visibleMoreWork.map((item) => {
                const title = presentText(item.title);
                const context = presentText(item.context);
                const description = presentText(item.description);

                return (
                  <li key={item.id} className="more-work__item">
                    <div className="more-work__header">
                      {title ? <h4 className="more-work__title">{title}</h4> : null}
                      {context ? <span className="more-work__context">{context}</span> : null}
                    </div>
                    {description ? (
                      <p className="more-work__description">{description}</p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

