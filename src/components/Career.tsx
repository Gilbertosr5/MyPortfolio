import { useState, type KeyboardEvent } from 'react';
import { profile } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import { currentExperience, experiences, type Experience } from '../data/career';
import { toneVars } from '../data/tones';
import { formatMonth, monthsBetween, yearsSince } from '../utils/date';
import '../styles/Career.css';

const ExperienceDetail = ({ experience }: { experience: Experience }) => {
  const { t } = useLanguage();
  const role = t.career.roles[experience.id];
  const isCurrent = experience.end === null;
  const period = `${formatMonth(experience.start, t.locale)} – ${
    experience.end ? formatMonth(experience.end, t.locale) : t.career.present
  }`;

  return (
    <article
      id="career-detail"
      role="tabpanel"
      className="career-card fade-in"
      style={toneVars(experience.tone)}
    >
      <div>
        <h3>{role.position}</h3>
        <p className="career-company">
          {experience.company}
          {isCurrent && <strong> · {t.career.current}</strong>}
        </p>
        <p className="career-description">{role.description}</p>
      </div>

      <dl className="career-meta">
        <div>
          <dt>{t.career.period}</dt>
          <dd>{period}</dd>
        </div>
        <div>
          <dt>{t.career.duration}</dt>
          <dd>{t.career.formatDuration(monthsBetween(experience.start, experience.end))}</dd>
        </div>
        <div>
          <dt>{t.career.tools}</dt>
          <dd className="career-tags">
            {role.tags.map(tag => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </article>
  );
};

export const Career = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(currentExperience.id);
  const active = experiences.find(exp => exp.id === activeId) ?? currentExperience;

  // Setas do teclado navegam entre os cargos (padrão de tabs acessíveis)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const index = experiences.findIndex(exp => exp.id === activeId);
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const next = experiences[(index + step + experiences.length) % experiences.length];
    setActiveId(next.id);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus();
  };

  return (
    <section className="section section-tinted career" id="experiencia">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">{t.career.title}</h2>
          <p className="section-subtitle">{t.career.subtitle}</p>
        </header>

        <div className="career-timeline">
          <div className="career-bar" role="tablist" aria-label={t.career.timelineLabel} onKeyDown={onKeyDown}>
            {experiences.map(exp => {
              const selected = exp.id === activeId;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  data-id={exp.id}
                  aria-selected={selected}
                  aria-controls="career-detail"
                  tabIndex={selected ? 0 : -1}
                  className="career-segment"
                  style={{ ...toneVars(exp.tone), flexGrow: monthsBetween(exp.start, exp.end) }}
                  onClick={() => setActiveId(exp.id)}
                >
                  <span>{t.career.roles[exp.id].position}</span>
                </button>
              );
            })}
          </div>
          <div className="career-axis" aria-hidden="true">
            {yearsSince(profile.careerStart).map(year => (
              <span key={year}>{year}</span>
            ))}
          </div>
        </div>

        <ExperienceDetail key={active.id} experience={active} />
      </div>
    </section>
  );
};
