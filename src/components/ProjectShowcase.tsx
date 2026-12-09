import { siteContent, type ProjectItem } from '../content/siteContent';
import { joinPresent, presentList, presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';
import { ProjectArtwork, type ProjectArtworkVariant } from './illustrations/ProjectArtwork';

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
}

const ARTWORK_VARIANTS: readonly ProjectArtworkVariant[] = ['grid', 'crosshair', 'orbit'];

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { ui } = siteContent;
  const title = presentText(project.title);
  const category = presentText(project.category);
  const intro = presentText(project.intro);
  const description = presentText(project.description);
  const measuredResults = presentText(project.measuredResults);
  const image = presentText(project.image);
  const link = presentText(project.link);
  const tags = presentList(project.tags);

  const metaDetails = joinPresent([project.role, project.context, project.dates]);
  const isReversed = index % 2 === 1;
  const artworkVariant = ARTWORK_VARIANTS[index % ARTWORK_VARIANTS.length];
  const visual = (
    <div
      className="project-showcase__visual"
      role={image ? undefined : 'img'}
      aria-label={image ? undefined : `${ui.projects.artworkLabelPrefix} ${title ?? ''}`.trim()}
    >
      {image ? (
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={presentText(project.imageAlt) ?? title ?? ''}
          className="project-showcase__image"
          loading="lazy"
          decoding="async"
          width={960}
          height={600}
        />
      ) : (
        <ProjectArtwork variant={artworkVariant} className="project-showcase__artwork" />
      )}
    </div>
  );

  if (!title && !intro && !description) {
    return null;
  }

  return (
    <article
      ref={ref}
      className={`project-showcase reveal${isVisible ? ' is-visible' : ''}${
        isReversed ? ' project-showcase--reversed' : ''
      }`}
    >
      {link ? (
        <a
          className="project-showcase__visual-link"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title ?? 'project'}`}
        >
          {visual}
        </a>
      ) : (
        visual
      )}

      <div className="project-showcase__body">
        {category || metaDetails ? (
          <div className="project-showcase__meta">
            {category ? <span className="project-showcase__category">{category}</span> : null}
            {metaDetails ? <span>{metaDetails}</span> : null}
          </div>
        ) : null}

        {title ? (
          <h3 className="project-showcase__title">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
        ) : null}

        {intro ? <p className="project-showcase__intro">{intro}</p> : null}

        {description ? <p className="project-showcase__description">{description}</p> : null}

        {measuredResults ? (
          <p className="project-showcase__measured">
            {ui.projects.measuredResultsLabel}: {measuredResults}
          </p>
        ) : null}

        {tags.length > 0 ? (
          <ul className="project-showcase__tags">
            {tags.map((tag) => (
              <li key={tag} className="project-showcase__tag">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {link ? (
          <div className="project-showcase__link-wrap">
            <a
              href={link}
              className="btn btn--secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ui.projects.viewProjectLabel}
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}

