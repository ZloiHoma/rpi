export default function Hero({ onLearnMore }) {
  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__eyebrow">ПРОСТРАНСТВО ДЛЯ НОВОГО</span>
        <h1 className="hero__title">
          Дизайн, который <br />
          говорит за себя
        </h1>
        <p className="hero__subtitle">
          Мы соединяем функциональность, выразительный визуальный язык и внимание к деталям.
        </p>
        <button type="button" className="btn-primary hero__btn" onClick={onLearnMore}>
          Узнать больше
        </button>
      </div>

      <div className="hero__visual">
        <div className="artwork-frame">
          <div className="artwork-card">
            <div className="artwork-circle-pink" />
            <div className="artwork-circle-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
