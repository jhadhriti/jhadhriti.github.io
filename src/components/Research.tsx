import { siteContent, type SectionId } from '../content/siteContent';
import { isPresent, joinPresent, presentList, presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';
import { OrbitalDiagram } from './illustrations/OrbitalDiagram';

interface ResearchProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Research({ visibleSections }: ResearchProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  if (!visibleSections.research) {
    return null;
  }

  const { research, ui } = siteContent;
  const entries = presentList(
    research.entries,
    (entry) => isPresent(entry.title) || isPresent(entry.summary)
  );
  const interests = presentText(research.interests);

  return (
    <section id="research" className="section" aria-labelledby="research-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section__header section__header--with-mark">
          <div>
            <span className="section__eyebrow">{ui.research.eyebrow}</span>
            <h2 id="research-heading" className="section__title">
              {ui.research.heading}
            </h2>
          </div>
          <OrbitalDiagram className="section__mark section__mark--wide" />
        </div>

        {entries.length > 0 ? (
          <div className="research__list">
            {entries.map((entry) => {
              const title = presentText(entry.title);
              const meta = joinPresent([entry.context, entry.dates]);
              const supervisors = presentList(entry.supervisors);
              const summary = presentText(entry.summary);
              const finding = presentText(entry.finding);

              return (
                <article key={entry.id} className="research__entry">
                  {meta ? <p className="research__meta">{meta}</p> : null}
                  {title ? (
                    <h3 className="research__title">
                      {presentText(entry.link) ? (
                        <a
                          href={presentText(entry.link) ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {title}
                        </a>
                      ) : (
                        title
                      )}
                    </h3>
                  ) : null}
                  {supervisors.length > 0 ? (
                    <p className="research__supervisors">
                      {ui.research.supervisorsLabel}: {supervisors.join(', ')}
                    </p>
                  ) : null}
                  {summary ? <p className="research__summary">{summary}</p> : null}
                  {finding ? (
                    <p className="research__finding">
                      {ui.research.findingLabel}: {finding}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : null}

        {interests ? (
          <div className="research__interests">
            <h3 className="research__interests-label">{ui.research.interestsLabel}</h3>
            <p className="prose">{interests}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

