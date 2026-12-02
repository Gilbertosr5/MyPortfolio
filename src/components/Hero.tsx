import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import photoImg from '../assets/photo.webp';
import { profile, socialLinks } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import { currentExperience } from '../data/career';
import { dailyTechs, studyingTechs, techLabels, type TechId } from '../data/tech';
import { formatMonth, monthsBetween } from '../utils/date';
import { Emphasis } from './Emphasis';
import { TechIcon } from './TechIcon';
import '../styles/Hero.css';

const TechList = ({ techs, variant }: { techs: TechId[]; variant?: 'studying' }) => (
  <ul className={`tech-list ${variant === 'studying' ? 'tech-list-studying' : ''}`}>
    {techs.map(id => (
      <li key={id}>
        <TechIcon id={id} />
        {techLabels[id]}
      </li>
    ))}
  </ul>
);

export const Hero = () => {
  const { t } = useLanguage();
  const { facts } = t.hero;
  const years = Math.floor(monthsBetween(profile.careerStart) / 12);

  const factList = [
    { label: facts.currentRole, value: facts.currentRoleValue, detail: currentExperience.company },
    {
      label: facts.experience,
      value: t.career.formatDuration(years * 12),
      detail: facts.since(formatMonth(profile.careerStart, t.locale)),
    },
    { label: facts.focus, value: facts.focusValue, detail: facts.focusDetail },
    { label: facts.location, value: facts.city, detail: facts.country },
  ];

  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <figure className="hero-photo">
          <img src={photoImg} alt={t.hero.photoAlt} width={1117} height={724} />
          <figcaption>
            <strong>{profile.name}</strong>
            <span>
              <MapPin size={14} /> {t.hero.location}
            </span>
          </figcaption>
        </figure>

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-greeting">{t.hero.greeting}</span>
            {t.hero.role.before}
            <mark>{t.hero.role.highlight}</mark>
            {t.hero.role.after}
          </h1>

          <p className="hero-summary">
            <Emphasis text={t.hero.summary} />
          </p>

          <dl className="hero-facts">
            {factList.map(fact => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.value}
                  <small>{fact.detail}</small>
                </dd>
              </div>
            ))}
          </dl>

          <div className="hero-techs">
            <div>
              <p className="hero-label">{t.hero.dailyLabel}</p>
              <TechList techs={dailyTechs} />
            </div>
            <div>
              <p className="hero-label">{t.hero.studyingLabel}</p>
              <TechList techs={studyingTechs} variant="studying" />
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projetos" className="btn btn-primary hero-cta">
              {t.hero.ctaProjects} <ArrowDown size={16} />
            </a>
            <a href="#contato" className="btn btn-ghost">
              {t.hero.ctaContact}
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
              <Github size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
