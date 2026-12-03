import React from 'react';
const questions = [
 ['Можно ли сравнить бренд с конкурентами?', 'Зависит от доступных данных. Обсудим объекты сравнения и готовность этой функции на демонстрации.'],
 ['Можно ли подключить свои системы?', 'Зависит от нужной интеграции. Список готовых подключений пока не опубликован; возможность обмена данными нужно уточнить.'],
 ['Сколько времени занимает запуск?', 'Зависит от источников и объёма работ. Срок согласуем после разбора задачи; фиксированного срока пока нет.'],
];
export default function Faq() {
 return <section className="section faq compact-section" id="faq" aria-labelledby="faq-title"><div className="container faq-grid"><h2 id="faq-title">Что ещё важно перед стартом</h2><div className="faq-list">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>;
}
