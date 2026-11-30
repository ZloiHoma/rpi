import { useState } from "react";
import { FEATURE_CARDS } from "../data/content";

export default function FeatureCards() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="features">
      <div className="features__grid">
        {FEATURE_CARDS.map((card) => {
          const isOpen = selected === card.number;
          return (
            <div
              key={card.number}
              className={`feature-card ${isOpen ? "feature-card--active" : ""}`}
              onClick={() => setSelected(isOpen ? null : card.number)}
            >
              <div className="feature-card__header">
                <span className="feature-card__num">{card.number}</span>
                <span className="feature-card__title">{card.title}</span>
              </div>
              {isOpen && <p className="feature-card__desc">{card.description}</p>}
            </div>
          );
        })}
      </div>

      <div className="variant-badge">
        ВАРИАНТ <strong>03</strong> / 30
      </div>
    </section>
  );
}
