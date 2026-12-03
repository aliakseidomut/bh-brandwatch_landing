import React from "react";

export default function Related() {
  return (
    <section className="section" id="related" aria-labelledby="related-title">
      <div className="container">
        <div className="end-section-heading">
          <h2 id="related-title">{"Другие продукты БЕЛХАРД"}</h2>

          <a href="https://belhard.com/ai/">{"Все продукты"}</a>
        </div>

        <ul className="related-products">
          <li>
            <a href="https://belhard.com/ai/competitor-monitoring/">
              <h3>{"Анализ рынка"}</h3>
              <p>
                {
                  "Следите за изменениями на рынке и действиями конкурентов. Используйте информацию для принятия бизнес-решений."
                }
              </p>
            </a>
          </li>

          <li>
            <a href="https://belhard.com/ai/content-factory/">
              <h3>{"Фабрика контента"}</h3>
              <p>
                {
                  "Создавайте контент для коммуникаций бренда. Превращайте темы и идеи в материалы для ваших каналов."
                }
              </p>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
