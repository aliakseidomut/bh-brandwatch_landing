import React from "react";

export default function Company() {
  return (
    <section
      className="section company"
      id="company"
      aria-labelledby="company-title"
    >
      <div className="container">
        <div className="end-section-heading">
          <h2 id="company-title">{"Больше 30 лет внедрений"}</h2>

          <a href="https://belhard.com/company/">{"О компании"}</a>
        </div>

        <p className="company-context">
          {
            "Опыт группы компаний BelHard. Эти сведения относятся к компании, а не к результатам внедрения IRISBRAND AI."
          }
        </p>

        <dl className="company-facts">
          <div>
            <dt>{"1994"}</dt>
            <dd>{"год основания BelHard"}</dd>
          </div>

          <div>
            <dt>{"2000+"}</dt>
            <dd>{"проектов"}</dd>
          </div>

          <div>
            <dt>{"ISO 9000"}</dt>
            <dd>{"сертификация системы качества"}</dd>
          </div>

          <div>
            <dt>{"19"}</dt>
            <dd>{"курсов по ИИ в Академии BelHard"}</dd>
          </div>
        </dl>

        <ul className="company-awards" aria-label="Награды BelHard">
          <li>
            <a
              className="award-card"
              href="https://belhard.com/news/belarus-industrial-forum-2026/"
            >
              <span className="award-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#icon-award"></use>
                </svg>
              </span>

              <span className="award-year">{"2026"}</span>

              <h3>{"Лучшее ИИ-решение для производства"}</h3>

              <p>{"Диплом Белорусского промышленного форума"}</p>
            </a>
          </li>

          <li>
            <div className="award-card">
              <span className="award-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#icon-award"></use>
                </svg>
              </span>

              <span className="award-year">{"2025"}</span>

              <h3>{"Премия Национальной академии наук Беларуси"}</h3>

              <p>{"За разработку языковой модели BelHard LLM"}</p>
            </div>
          </li>

          <li>
            <a
              className="award-card"
              href="https://belhard.com/news/bisi-gratitude/"
            >
              <span className="award-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#icon-award"></use>
                </svg>
              </span>

              <span className="award-year">{"2026"}</span>

              <h3>{"Благодарность БИСИ"}</h3>

              <p>
                {
                  "Белорусский институт стратегических исследований отметил проект повышения квалификации"
                }
              </p>
            </a>
          </li>
        </ul>

      </div>
    </section>
  );
}
