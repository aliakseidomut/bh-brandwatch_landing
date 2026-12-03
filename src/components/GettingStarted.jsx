import React from 'react';
export default function GettingStarted() {
 return <section className="section container compact-section" id="start" aria-labelledby="start-title">
  <div className="section-heading"><h2 id="start-title">Начнём с задачи вашего бренда</h2></div>
  <ol className="structure-grid start-steps">
   <li><span className="step-number">01</span><h3>Опишите задачу</h3><p>Подготовьте название бренда, товары или линейки продукции и вопросы к отзывам.</p></li>
   <li><span className="step-number">02</span><h3>Обсудим данные</h3><p>Выберем источники и проверим возможность их подключения.</p></li>
   <li><span className="step-number">03</span><h3>Определим следующий шаг</h3><p>Обсудим доступные функции, объём работ и условия запуска.</p></li>
  </ol>
  <div className="start-price"><p><strong>Стоимость обсуждается индивидуально.</strong> Для расчёта нужны источники, объём данных и задачи команды. Тарифы пока не опубликованы.</p><a className="button" href="#lead">Запросить демонстрацию</a></div>
 </section>;
}
