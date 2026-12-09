import { siteContent, type SectionId } from '../content/siteContent';
import { presentList, presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';
import { ConstellationMark } from './illustrations/ConstellationMark';

interface AboutProps {
  visibleSections: Record<SectionId, boolean>;
}

export function About({ visibleSections }: AboutProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  if (!visibleSections.about) {
    return null;
  }

  const { about, ui } = siteContent;
  const education = presentText(about.education);
  const intro = presentText(about.intro);
  const photo = presentText(about.photo);
  const coursework = presentList(about.coursework);
  const leadership = presentList(about.leadership);

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section__header section__header--with-mark">
          <div>
            <span className="section__eyebrow">{ui.about.eyebrow}</span>
            <h2 id="about-heading" className="section__title">
              {ui.about.heading}
            </h2>
          </div>
          <ConstellationMark className="section__mark" />
        </div>

        <div className="about__grid">
          <div className="about__col">
            {photo ? (
              <figure className="about__photo-figure">
                <img
                  src={`${import.meta.env.BASE_URL}${photo}`}
                  alt={ui.about.photoAlt}
                  className="about__photo"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={800}
                />
              </figure>
            ) : null}

            {intro ? (
              <div>
                <h3 className="about__block-label">{ui.about.overviewLabel}</h3>
                <p className="prose">{intro}</p>
              </div>
            ) : null}

            {education ? (
              <div>
                <h3 className="about__block-label">{ui.about.educationLabel}</h3>
                <p className="prose">{education}</p>
              </div>
            ) : null}
          </div>

          <div className="about__col">
            {coursework.length > 0 ? (
              <div>
                <h3 className="about__block-label">{ui.about.courseworkLabel}</h3>
                <ul className="about__coursework-list">
                  {coursework.map((course) => (
                    <li key={course} className="about__course-tag">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {leadership.length > 0 ? (
              <div>
                <h3 className="about__block-label">{ui.about.leadershipLabel}</h3>
                <ul className="about__leadership-list">
                  {leadership.map((item) => (
                    <li key={item} className="about__leadership-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

