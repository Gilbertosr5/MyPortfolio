import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { experiences } from '../data/career';
import { stackGroups, techLabels, techUsage, type TechId, type TechUsage } from '../data/tech';
import { toneVars } from '../data/tones';
import type { Translation } from '../i18n/translations';
import '../styles/Skills.css';

const DEFAULT_TECH: TechId = 'react';

const toneOfTech = (id: TechId) => stackGroups.find(group => group.techs.includes(id))?.tone ?? 'accent';

const describeUsage = (usage: TechUsage, t: Translation) => {
  if (usage.type === 'repo') return { label: usage.name, kind: t.skills.repo };
  const job = experiences.find(exp => exp.id === usage.id);
  return { label: `${t.career.roles[usage.id].position} · ${job?.company ?? ''}`, kind: t.skills.job };
};

const UsagePanel = ({ tech }: { tech: TechId }) => {
  const { t } = useLanguage();
  const usages = techUsage[tech] ?? [];

  return (
    <div className="stack-usage" style={toneVars(toneOfTech(tech))} aria-live="polite">
      <div key={tech} className="fade-in">
        <small>{t.skills.usedIn}</small>
        <h3>{techLabels[tech]}</h3>
        <p>{usages.length ? t.skills.count(usages.length) : t.skills.noUsage}</p>
        {usages.length > 0 && (
          <ul>
            {usages.map(usage => {
              const { label, kind } = describeUsage(usage, t);
              return (
                <li key={label}>
                  {label}
                  <span>{kind}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export const Skills = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<TechId>(DEFAULT_TECH);

  return (
    <section className="section stack" id="stack">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </header>

        <div className="stack-grid">
          <div className="stack-groups">
            {stackGroups.map(group => (
              <div key={group.id} className="stack-group" style={toneVars(group.tone)}>
                <h3>{t.skills.groups[group.id]}</h3>
                <div className="stack-chips">
                  {group.techs.map(id => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected === id}
                      onClick={() => setSelected(id)}
                    >
                      {techLabels[id]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <UsagePanel tech={selected} />
        </div>
      </div>
    </section>
  );
};
