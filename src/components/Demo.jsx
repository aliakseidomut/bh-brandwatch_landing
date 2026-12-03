import React from "react";
import { useState } from "react";
export default function Demo({ business, onBusinessChange, onOpenPolicy }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="demo-section container ambient-host" id="lead">
      <div className="ambient-layer ambient-demo" aria-hidden="true">
        <i className="ambient-field field-one"></i>
        <i className="ambient-field field-two"></i>
        <i className="ambient-ribbon"></i>
        <i className="ambient-ribbon"></i>
        <i className="ambient-ribbon"></i>
      </div>
      <div className="demo-copy">
        <h2>Разберём задачу вашего бренда</h2>
        <p>На демонстрации обсудим:</p>
        <ul className="lead-outcomes"><li>Какие данные нужны вашей команде.</li><li>Что можно увидеть в отзывах.</li><li>Каким будет следующий шаг.</li></ul>
        <p className="lead-contact">Для связи: <a href="mailto:info@belhard.com">info@belhard.com</a><br/><a href="tel:+375292208426">+375 29 220-84-26</a></p>
      </div>
      <form
        className="demo-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (event.currentTarget.reportValidity()) setSubmitted(true);
        }}
        onInput={() => setSubmitted(false)}
      >
        <h3>{"Запросить демонстрацию"}</h3>
        <p>{"Начнём с вашей задачи. Достаточно рабочего email."}</p>
        <label htmlFor="name">
          {"Ваше имя "}
          <span>{"необязательно"}</span>
        </label>
        <input
          id="name"
          name="name"
          autoComplete="given-name"
          placeholder="Как к вам обращаться"
          maxLength="80"
        />
        <label htmlFor="email">
          {"Рабочий email "}
          <span className="required">{"*"}</span>
        </label>
        <input
          id="email"
          name="email"
          autoComplete="email"
          type="email"
          placeholder="you@company.ru"
          required={true}
          maxLength="254"
        />
        <label htmlFor="business">
          {"Ваш бизнес "}
          <span>{"необязательно"}</span>
        </label>
        <select
          id="business"
          name="business"
          value={business}
          onChange={(event) => onBusinessChange(event.target.value)}
        >
          <option value="">{"Выберите сферу"}</option>
          <option>{"Текстиль и товары для дома"}</option>
          <option>{"Корма и товары для животных"}</option>
          <option>{"Другие потребительские товары"}</option>
        </select>
        <button className="button" type="submit">
          {"Запросить демонстрацию"}
        </button>
        <p className="form-privacy">
          {"Данные не отправляются и не сохраняются."}
          <br />
          <button
            type="button"
            className="inline-button"
            data-policy={true}
            onClick={onOpenPolicy}
          >
            {"Политика конфиденциальности"}
          </button>
        </p>
        <div
          id="form-result"
          className="form-result"
          role="status"
          hidden={!submitted}
        >
          {
            "Форма заполнена корректно. Это демонстрационный режим: заявка не отправлена, данные не сохранены. Для связи используйте контакты BelHard ниже."
          }
        </div>
      </form>
    </section>
  );
}
