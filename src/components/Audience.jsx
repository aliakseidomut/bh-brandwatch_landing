import React from 'react';
const situations = [
 {title:'Вы маркетолог или бренд-менеджер',detail:'Вручную собираете упоминания из соцсетей и СМИ, чтобы показать, как обсуждают бренд после кампании.',target:'collect',icon:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5'},
 {title:'Вы отвечаете за продукт или сервис',detail:'Читаете десятки отзывов, чтобы понять, на что жалуются клиенты и что улучшить в первую очередь.',target:'themes',icon:'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2ZM12 6v3M10.5 7.5h3'},
 {title:'Вы PR-специалист или руководитель поддержки',detail:'Боитесь пропустить жалобу, которую подхватят другие. Нужно вовремя заметить негатив и подключить команду.',target:'negative',icon:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4M12 6v5M12 14h.01'},
 {title:'Вы собственник или руководитель бизнеса',detail:'Хотите знать, за что покупатели хвалят конкурентов и ругают вас, чтобы улучшать предложение на основе отзывов.',target:'compare',icon:'M4 20V10h5v10M15 20V4h5v16M2 20h20'},
];
export default function Audience() {
 return <section className="section container compact-section" id="audience" aria-labelledby="audience-title">
  <div className="audience-panel">
   <div className="audience-intro"><h2 id="audience-title">Узнаёте <br />свои задачи?</h2></div>
   <ul className="audience-situations">
    {situations.map(({title,detail,target,icon}) => <li key={target}><a href={'#benefit-'+target}>
     <span className="audience-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d={icon} /></svg></span>
     <span className="audience-text"><strong>{title}</strong><span>{detail}</span></span>
     <span className="audience-arrow" aria-hidden="true">↗</span>
    </a></li>)}
   </ul>
  </div>
 </section>;
}
