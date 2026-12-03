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
  problem: 'Негатив легко пропустить в потоке отзывов',
  context: 'Пока команда вручную проверяет площадки, жалобы остаются без внимания. Важно замечать недовольство покупателей и разбирать его причины.',
  solution: 'Вовремя замечайте негатив',
  result: 'IRISBRAND AI выделяет негативные отзывы в собранных материалах и помогает увидеть повторяющиеся жалобы. Открывайте первоисточник, проверяйте контекст и решайте, где нужен ответ.',
 },
 {
  problem: 'Собственные показатели не дают картины рынка',
  context: 'Важно понимать, как заметен ваш бренд на фоне конкурентов и какие публикации привлекают больше внимания.',
  solution: 'Сравнивайте охваты с конкурентами',
  result: 'Сопоставляйте доступные показатели охвата за один период и по согласованным источникам. Возможность сравнения зависит от данных площадок; список конкурентов и метрики определим до запуска.',
 },
];
function ReviewLines() {
 return <span className="story-lines"><i /><i /></span>;
}
function StoryVisual({index}) {
 return <div className={'story-visual story-visual-'+index} data-visual aria-label={['Схема сбора отзывов из выбранных источников','Пример группировки отзывов по темам','Пример выделения негативных отзывов','Иллюстрация сравнения охватов брендов'][index]}>
  <span className="story-demo-label">Схема работы</span>
  <div className="story-stage" aria-hidden="true">
   {index === 0 && <>
    <div className="story-inbox"><div className="story-window-heading"><span className="story-window-dot" />Отзывы о товарах<span className="story-live-dot" /></div><div className="story-inbox-body">{['Соцсети','Маркетплейсы','Мессенджеры'].map((source,i)=><div className="story-review" style={{'--i':i}} key={source}><span className="story-review-icon">{['#','☆','↗'][i]}</span><div><strong>{source}</strong><ReviewLines /></div><span className="story-check">✓</span></div>)}</div><div className="story-window-footer">Выбранные источники · единая выборка</div></div>
    <span className="story-floating-note story-note-one">Комментарий<ReviewLines /></span><span className="story-floating-note story-note-two">Отзыв о товаре<ReviewLines /></span>
   </>}
   {index === 1 && <div className="story-analysis"><div className="story-scan-area"><ReviewLines /><ReviewLines /><div className="story-scan-light" /></div><div className="story-theme-list">{[['Качество ткани','Хвалят'],['Размер','Жалуются'],['Упаковка','Ожидают улучшений']].map(([topic,sentiment],i)=><div className={'story-theme story-tone-'+i} style={{'--i':i}} key={topic}><span className="story-theme-dot" /><strong>{topic}</strong><span>{sentiment}</span></div>)}</div><div className="story-window-footer">Пример тем · с опорой на исходные отзывы</div></div>}
   {index === 2 && <div className="story-negative-feed">
    <div className="story-window-heading"><span className="story-window-dot" />Отзывы, требующие внимания</div>
    <div className="story-negative-items">{[['Упаковка','Товар пришёл в повреждённой упаковке'],['Размер','Размер отличается от описания'],['Качество','После стирки ткань потеряла форму']].map(([topic,text],i)=><div className="story-negative-item" style={{'--i':i}} key={topic}><div className="story-negative-meta"><span>{topic}</span><span className="story-negative-badge">Негатив</span></div><p>{text}</p><span className="story-original">Исходный отзыв ↗</span></div>)}</div>
    <div className="story-window-footer">Примеры отзывов · выбранные источники</div>
   </div>}

   {index === 3 && <div className="story-comparison">
    <div className="story-window-heading"><span className="story-window-dot" />Сравнение охватов</div>
    <div className="story-comparison-body"><span className="story-comparison-period">Один период · одинаковые источники</span>
     {[['Ваш бренд','78%'],['Конкурент А','58%'],['Конкурент Б','42%']].map(([label,width],i)=><div className="story-comparison-row" key={label} style={{'--i':i,'--bar-width':width}}><span>{label}</span><div className="story-comparison-track"><i /></div></div>)}
    </div>
    <div className="story-window-footer">Условный пример · не реальные показатели</div>
   </div>}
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
