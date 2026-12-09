import { siteContent, type SectionId } from '../content/siteContent';
import { isPresent, presentList, presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';

interface SkillsProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Skills({ visibleSections }: SkillsProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  if (!visibleSections.skills) {
    return null;
  }

  const { skills, ui } = siteContent;
  const groups = presentList(
    skills,
    (group) => isPresent(group.category) && presentList(group.items).length > 0
  );

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section__header">
          <span className="section__eyebrow">{ui.skills.eyebrow}</span>
          <h2 id="skills-heading" className="section__title">
            {ui.skills.heading}
          </h2>
        </div>

        <div className="skills__grid">
          {groups.map((group) => {
            const category = presentText(group.category);
            const items = presentList(group.items);
            if (!category || items.length === 0) {
              return null;
            }

            return (
              <div key={category} className="skills__group">
                <h3 className="skills__category">{category}</h3>
                <ul className="skills__items">
                  {items.map((item) => (
                    <li key={item} className="skills__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

