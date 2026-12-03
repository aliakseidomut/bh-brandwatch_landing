import React from 'react';
const problems = [
 {
  problem: 'Важные упоминания теряются между площадками',
  context: 'Пока обсуждения разбросаны по разным источникам, трудно увидеть общую картину.',
  solution: 'Следите за тем, что говорят о бренде',
  result: 'IRISBRAND AI собирает упоминания из согласованных источников в одну выборку с доступом к оригиналам.',
 },
 {
  problem: 'Вы видите отзывы, но не всегда понимаете покупателей',
  context: 'Отдельные комментарии не объясняют, что ценят в товаре и чего от него ждут.',
  solution: 'Узнайте, что важно вашим покупателям',
  result: 'ИИ выделяет темы, похвалу и жалобы. Используйте обратную связь, чтобы выбирать улучшения продукта.',
 },
 {
  problem: 'Пропущенный негатив может повлиять на репутацию',
  context: 'Чем позже команда замечает недовольство, тем сложнее разобраться в ситуации.',
  solution: 'Замечайте негатив и защищайте репутацию',
  result: 'ИИ выделяет негативные отзывы среди собранных упоминаний. Проверяйте контекст и определяйте, где нужен ответ.',
 },
 {
  problem: 'Свои показатели не показывают позицию среди конкурентов',
  context: 'Без сравнения трудно оценить, сколько внимания получает ваш бренд.',
  solution: 'Сравнивайте охваты с конкурентами',
  result: 'Сопоставляйте доступные охваты за один период по согласованным источникам. Метрики и возможность сравнения зависят от данных площадок.',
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
  <h2 id="problem-title">От упоминаний — к пониманию бренда</h2>
  <div className="problem-stories">
   {problems.map((item,index) => <article className="problem-story" id={"benefit-"+["collect","themes","negative","compare"][index]} key={item.problem}>
    <div className="story-copy"><span className="story-problem">{item.problem}</span><h3>{item.solution}</h3><p>{item.context}</p><p className="story-answer">{item.result}</p></div>
    <StoryVisual index={index} />
   </article>)}
  </div>
 </section>;
}
