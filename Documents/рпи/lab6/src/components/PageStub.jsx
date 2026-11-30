import { SECTIONS_DATA } from "../data/content";

export default function PageStub({ tabId, onBack }) {
  const section = SECTIONS_DATA[tabId] || SECTIONS_DATA.about;

  return (
    <section className="section-view">
      <div className="section-view__header">
        <span className="hero__eyebrow">{section.eyebrow}</span>
        <h1 className="section-view__title">{section.title}</h1>
        <p className="hero__subtitle">{section.subtitle}</p>
      </div>

      <div className="section-view__grid">
        {section.items.map((item, idx) => (
          <div key={idx} className="info-card">
            <span className="info-card__tag">{item.tag}</span>
            <h3 className="info-card__name">{item.name}</h3>
            <p className="info-card__text">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="section-view__footer">
        <button type="button" className="btn-primary" onClick={onBack}>
          ← Вернуться на главную
        </button>
      </div>
    </section>
  );
}
