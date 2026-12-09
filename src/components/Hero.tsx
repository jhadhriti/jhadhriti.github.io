import { siteContent, type SectionId } from '../content/siteContent';
import { isPresent, presentList, presentText } from '../utils/content';
import { ObservatoryIllustration } from './illustrations/ObservatoryIllustration';

interface HeroProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Hero({ visibleSections }: HeroProps) {
  if (!visibleSections.home) {
    return null;
  }

  const { site, results, ui } = siteContent;
  const name = presentText(site.name);
  const title = presentText(site.title);
  const heroLine = presentText(site.heroLine);
  const cvFile = presentText(site.cvFile);

  const validResults = presentList(
    results,
    (item) => isPresent(item.metric) || isPresent(item.label)
  );

  const showExplore = visibleSections.projects && isPresent(ui.hero.exploreCta);
  const showContact = visibleSections.contact && isPresent(ui.hero.contactCta);
  const showCv = cvFile !== null && isPresent(ui.hero.downloadCvCta);

  return (
    <section id="home" className="section section--hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          {name ? (
            <h1 id="hero-heading" className="hero__name">
              {name}
            </h1>
          ) : null}

          {title ? <p className="hero__title">{title}</p> : null}

          {heroLine ? <p className="hero__line">{heroLine}</p> : null}

          {validResults.length > 0 ? (
            <div className="hero__results" aria-label={ui.hero.resultsLabel}>
              <p className="hero__results-label">{ui.hero.resultsLabel}</p>
              <ul className="hero__results-grid">
                {validResults.map((item) => {
                  const metric = presentText(item.metric);
                  const label = presentText(item.label);
                  return (
                    <li key={`${metric ?? ''}-${label ?? ''}`} className="hero__result-item">
                      {metric ? <p className="hero__result-metric">{metric}</p> : null}
                      {label ? <p className="hero__result-detail">{label}</p> : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          {showExplore || showContact || showCv ? (
            <div className="hero__actions">
              {showExplore ? (
                <a href="#projects" className="btn btn--primary">
                  {ui.hero.exploreCta}
                </a>
              ) : null}
              {showContact ? (
                <a href="#contact" className="btn btn--secondary">
                  {ui.hero.contactCta}
                </a>
              ) : null}
              {showCv ? (
                <a href={cvFile} className="btn btn--ghost" download>
                  {ui.hero.downloadCvCta}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="hero__visual">
          <div className="hero__frame" role="img" aria-label={ui.hero.observatoryLabel}>
            <ObservatoryIllustration className="hero__illustration-svg" />
          </div>
        </div>
      </div>
    </section>
  );
}

