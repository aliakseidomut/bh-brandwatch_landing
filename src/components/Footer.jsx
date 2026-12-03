import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <svg
              className="belhard-logo"
              width="112"
              height="40"
              viewBox="0 0 112 40"
              role="img"
              aria-label="BelHard"
            >
              <use href="#belhard-logo"></use>
            </svg>

            <p>
              {
                "Группа компаний BelHard: разработка ПО, системная интеграция, собственные продукты, ИИ-трансформация предприятий и образование — с 1994 года."
              }
            </p>
          </div>

          <nav aria-labelledby="footer-sections">
            <h2 id="footer-sections">{"Разделы"}</h2>

            <ul className="footer-list">
              <li>
                <a href="https://belhard.com/ai/">{"ИИ-трансформация"}</a>
              </li>

              <li>
                <a href="https://belhard.com/services/">{"Услуги"}</a>
              </li>

              <li>
                <a href="https://belhard.com/solutions/">{"Решения"}</a>
              </li>

              <li>
                <a href="https://belhard.com/education/">{"Образование"}</a>
              </li>

              <li>
                <a href="https://belhard.com/company/">{"Компания"}</a>
              </li>

              <li>
                <a href="https://belhard.com/news/">{"Новости"}</a>
              </li>

              <li>
                <a href="https://belhard.com/cases/">{"Кейсы"}</a>
              </li>

              <li>
                <a href="https://belhard.com/contacts/">{"Контакты"}</a>
              </li>

              <li>
                <a href="https://belhard.com/legal/privacy/">
                  {"Политика обработки персональных данных"}
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2>{"Контакты"}</h2>

            <ul className="footer-list">
              <li>
                <a href="tel:+375292208426">{"+375 29 220-84-26"}</a>
              </li>

              <li>
                <a href="mailto:info@belhard.com">{"info@belhard.com"}</a>
              </li>

              <li>
                <a href="mailto:job@belhard.com">{"job@belhard.com"}</a>
              </li>

              <li>
                <a
                  href="https://www.instagram.com/belhardgroup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"Instagram"}
                </a>
              </li>

              <li>
                <a
                  href="https://belhard.academy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"belhard.academy"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2>{"Реквизиты"}</h2>

            <address>
              <span>{"ОАО «Белхард Девелопмент»"}</span>

              <span>{"220113, г. Минск"}</span>
            </address>
          </div>
        </div>

      <div className="footer-bottom">
          <p>{"© 1994–2026 ОАО «Белхард Девелопмент»"}</p>
        </div>
      </div>
    </footer>
  );
}
