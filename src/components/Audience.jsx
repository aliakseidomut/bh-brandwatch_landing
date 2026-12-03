import React from 'react';
const situations = [
 ['Отзывы приходится собирать вручную', 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5'],
 ['Нужно понять причины жалоб', 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM15 15l6 6M10 7v4M10 14h.01'],
 ['Важно сравнить мнения о товарах', 'M4 4h6v16H4zM14 4h6v16h-6zM6 8h2M6 12h2M16 8h2M16 12h2M16 16h2'],
 ['Пора решить, что улучшить в продукте', 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2ZM12 6v3M10.5 7.5h3'],
];
export default function Audience() {
 return <section className="section container compact-section" id="audience" aria-labelledby="audience-title">
  <div className="audience-panel">
  <h2 id="audience-title">Для вас, <br />если…</h2>
  <ul className="audience-situations">
   {situations.map(([title, path]) => <li key={title}>
    <span className="audience-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d={path} /></svg></span>
    <span>{title}</span>
   </li>)}
  </ul>
  </div>
 </section>;
}
