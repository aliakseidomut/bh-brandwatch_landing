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
            <dd>{"курсов по ИИ"}</dd>
          </div>
        </dl>

      </div>
    </section>
  );
}
