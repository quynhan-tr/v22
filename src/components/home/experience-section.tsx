import { QuynhFlower } from "@/components/flower/quynh-flower";
import { portfolio } from "@/content/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="about"
      className="about section"
      aria-labelledby="about-title"
    >
      <div className="section-aside">
        <p className="eyebrow" data-reveal>
          01 — Experience
        </p>
        <div id="flower-landing" className="flower-landing" aria-hidden="true">
          <QuynhFlower />
        </div>
      </div>

      <div className="experience-intro" data-reveal>
        <h2 id="about-title">
          My journey so far
        </h2>
        <p>
          {portfolio.experienceIntro.map((segment) =>
            "italic" in segment && segment.italic ? (
              <em key={segment.text}>{segment.text}</em>
            ) : (
              segment.text
            ),
          )}
        </p>
        <p className="handwritten experience-signoff">
          A few stops along the way...
        </p>
      </div>

      <div className="experience-history">
        <ul className="experience-list">
          {portfolio.experiences.map((experience, index) => (
            <li
              className="experience-entry"
              key={experience.company}
              data-reveal
              style={{ "--reveal-index": index } as React.CSSProperties}
            >
              <div className="company-mark" aria-hidden="true">
                <span
                  className="company-logo"
                  style={{
                    maskImage: `url("${experience.logo}")`,
                    WebkitMaskImage: `url("${experience.logo}")`,
                    scale: experience.logoScale,
                  }}
                />
              </div>
              <div className="experience-details">
                <div className="company-heading">
                  <h3>
                    {experience.company}
                    <span className="experience-team">
                      <span className="experience-separator" aria-hidden="true">
                        |
                      </span>
                      {experience.team}
                    </span>
                  </h3>
                </div>
                <p className="experience-position">
                  {experience.position}
                  <span className="experience-separator" aria-hidden="true">
                    ·
                  </span>
                  {experience.term}
                </p>
                {experience.technologies.length > 0 && (
                  <div className="technology-reveal">
                    <ul
                      className="technology-list"
                      aria-label={`Technologies used at ${experience.company}`}
                    >
                      {experience.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
