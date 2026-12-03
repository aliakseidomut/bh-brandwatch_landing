import React from 'react';
const sources = [['instagram','Instagram'],['tiktok','TikTok'],['threads','Threads'],['telegram','Telegram'],['wb','Wildberries'],['ozon','Ozon']];
export default function Sources() {
 return <section className="section container compact-section sources-simple" id="sources" aria-labelledby="sources-title">
  <h2 id="sources-title">Источники мониторинга</h2>
  <p className="sources-subtitle">Подберём источники под вас</p>
  <ul className="sources-platforms" aria-label="Базовый список источников">
   {sources.map(([icon,name])=><li key={icon}><span className="platform-symbol"><img src={'assets/sources/'+icon+'.png'} alt="" width="44" height="44" loading="lazy" /></span><span>{name}</span></li>)}
   <li><span className="platform-symbol platform-other" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></svg></span><span>Другие источники</span></li>
  </ul>
 </section>;
}
