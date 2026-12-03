import React from 'react';
const problems = [
 {
  problem: 'Отзывы разбросаны по площадкам',
  context: 'Вы открываете карточки товаров и соцсети, копируете отзывы в таблицу. На анализ уже не хватает времени.',
  solution: 'Соберите обратную связь в одном месте',
  result: 'IRISBRAND AI объединяет отзывы и упоминания из согласованных источников. Исходные материалы доступны для проверки.',
 },
 {
  problem: 'За отдельной жалобой не видно общей проблемы',
  context: 'Покупатель недоволен тканью, размером или упаковкой. Сложно понять, это единичный случай или повторяющаяся тема.',
  solution: 'Узнайте, что хвалят и на что жалуются',
  result: 'ИИ выделяет повторяющиеся темы и определяет тональность отзывов, чтобы команда видела сильные и слабые стороны товара.',
 },
 {
  problem: 'Отзывов много, а что менять — непонятно',
  context: 'Маркетинг и производство опираются на разные примеры. Обсуждение начинается заново с каждой новой жалобой.',
  solution: 'Обсуждайте улучшения на основе отзывов',
  result: 'ИИ готовит сводку и связывает темы с исходными материалами. Команда получает основания, чтобы проверить продукт, упаковку или описание товара.',
 },
];
function ReviewLines() {
 return <span className="story-lines"><i /><i /></span>;
}
function StoryVisual({index}) {
 return <div className={'story-visual story-visual-'+index} data-visual aria-label={['Схема сбора отзывов из выбранных источников','Пример группировки отзывов по темам','Пример сводки для проверки продукта'][index]}>
  <span className="story-demo-label">Схема работы</span>
  <div className="story-stage" aria-hidden="true">
   {index === 0 && <>
    <div className="story-inbox"><div className="story-window-heading"><span className="story-window-dot" />Отзывы о товарах<span className="story-live-dot" /></div><div className="story-inbox-body">{['Соцсети','Маркетплейсы','Мессенджеры'].map((source,i)=><div className="story-review" style={{'--i':i}} key={source}><span className="story-review-icon">{['#','☆','↗'][i]}</span><div><strong>{source}</strong><ReviewLines /></div><span className="story-check">✓</span></div>)}</div><div className="story-window-footer">Выбранные источники · единая выборка</div></div>
    <span className="story-floating-note story-note-one">Комментарий<ReviewLines /></span><span className="story-floating-note story-note-two">Отзыв о товаре<ReviewLines /></span>
   </>}
   {index === 1 && <div className="story-analysis"><div className="story-scan-area"><ReviewLines /><ReviewLines /><div className="story-scan-light" /></div><div className="story-theme-list">{[['Качество ткани','Хвалят'],['Размер','Жалуются'],['Упаковка','Ожидают улучшений']].map(([topic,sentiment],i)=><div className={'story-theme story-tone-'+i} style={{'--i':i}} key={topic}><span className="story-theme-dot" /><strong>{topic}</strong><span>{sentiment}</span></div>)}</div><div className="story-window-footer">Пример тем · с опорой на исходные отзывы</div></div>}
   {index === 2 && <div className="story-summary"><div className="story-summary-back" /><div className="story-summary-paper"><div className="story-window-heading"><span className="story-window-dot" />ИИ-сводка для команды<span className="story-ready">✓</span></div><div className="story-summary-content">{[['Наблюдение','Повторяются вопросы к размеру'],['Основание','Отзывы и ссылки на источники'],['Что проверить','Размерную сетку и описание']].map(([label,value],i)=><div className="story-finding" style={{'--i':i}} key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="story-window-footer">Пример вывода для обсуждения</div></div></div>}
  </div>
 </div>;
}
export default function Problems() {
 return <section className="section container compact-section" id="problem" aria-labelledby="problem-title">
  <h2 id="problem-title">Меньше ручной работы.<br />Больше понимания покупателей.</h2>
  <div className="problem-stories">
   {problems.map((item,index) => <article className="problem-story" key={item.problem}>
    <div className="story-copy"><span className="story-problem">{item.problem}</span><h3>{item.solution}</h3><p>{item.context}</p><p className="story-answer">{item.result}</p></div>
    <StoryVisual index={index} />
   </article>)}
  </div>
 </section>;
}
