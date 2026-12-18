import { useI18n } from '../i18n';
import { SectionTitle } from './Layout';
export function Experience() {
  const {
    t,
    content: { experience, skills },
  } = useI18n();
  return (
    <section
      id="deneyim"
      tabIndex={-1}
      className="section experience experience-strong"
    >
      <SectionTitle
        number="02"
        label="DENEYİMİM"
        title="Kodun sahadaki karşılığı."
        description="Geliştirdiğim arayüzler, hazırladığım veriler ve birlikte çalıştığım ekipler."
      />
      <div className="experience-grid">
        {experience.map((item, index) => (
          <article
            key={item.company + item.date}
            className={'experience-card ' + (index === 0 ? 'experience-featured' : '')}
          >
            <div className="experience-top">
              <span className="experience-kind">{item.kind}</span>
              <span className="experience-date">{item.date}</span>
            </div>
            <p className="experience-field">{item.field}</p>
            <h3>{item.company}</h3>
            <p className="experience-role">{item.role}</p>
            <ul>
              {item.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="tags">
              {item.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {item.note && <small>{item.note}</small>}
          </article>
        ))}
      </div>
      <details className="experience-skills">
        <summary>
          {t('Çalışma alanları & teknolojiler')}
          <span aria-hidden="true">+</span>
        </summary>
        <div className="skill-grid">
          {skills.map((s) => (
            <article key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <div className="tags">
                {s.items.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="skills-note">
          {t(
            'Bu araçlarla proje deneyimi edindim. C++ ve Python’da orta, Java ve C’de başlangıç seviyesindeyim. Doğal dil işleme, LLM ve RAG yaklaşımları da çalışma ve ilgi alanlarım arasında.',
          )}
        </p>
      </details>
    </section>
  );
}
