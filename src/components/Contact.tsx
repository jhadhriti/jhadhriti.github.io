import { siteContent, type SectionId } from '../content/siteContent';
import { presentText } from '../utils/content';
import { useReveal } from '../utils/useReveal';
import { MoonPhaseDivider } from './illustrations/MoonPhaseDivider';

interface ContactProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Contact({ visibleSections }: ContactProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  if (!visibleSections.contact) {
    return null;
  }

  const { contact, ui } = siteContent;
  const email = presentText(contact.email);
  const linkedin = presentText(contact.linkedin);
  const github = presentText(contact.github);
  const prompt = presentText(ui.contact.prompt);

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section__header">
          <span className="section__eyebrow">{ui.contact.eyebrow}</span>
          <h2 id="contact-heading" className="section__title">
            {ui.contact.heading}
          </h2>
        </div>

        <div className="contact__wrap">
          <MoonPhaseDivider className="contact__divider" />
          {prompt ? <p className="contact__prompt">{prompt}</p> : null}

          <div className="contact__links">
            {email ? (
              <a href={`mailto:${email}`} className="contact__link">
                <span className="contact__link-label">{ui.contact.emailLabel}</span>
                <span>{email}</span>
              </a>
            ) : null}

            {linkedin ? (
              <a
                href={linkedin}
                className="contact__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact__link-label">{ui.contact.linkedinLabel}</span>
                <span>{linkedin.replace(/^https?:\/\/(www\.)?/, '')}</span>
              </a>
            ) : null}

            {github ? (
              <a
                href={github}
                className="contact__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact__link-label">{ui.contact.githubLabel}</span>
                <span>{github.replace(/^https?:\/\/(www\.)?/, '')}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

