import React from "react";

const sources = [
  {label: "Соцсети", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0"},
  {label: "Маркетплейсы", icon: "M5 8h14l2 13H3L5 8ZM8 8V6a4 4 0 0 1 8 0v2"},
  {label: "Мессенджеры", icon: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5ZM8 11h8"},
];
const paths = [
  "M93 112V132Q93 150 113 150H250Q280 150 280 180",
  "M280 112V180",
  "M467 112V132Q467 150 447 150H310Q280 150 280 180",
];

const widePaths = [
  "M240 55H285Q305 55 305 75V119Q305 139 325 139H360",
  "M240 139H360",
  "M240 223H285Q305 223 305 203V159Q305 139 325 139H360",
];

function FlowWires({ layout, viewBox, paths, outputPath }) {
  return (
        <svg className={`flow-wires flow-wires-${layout}`} viewBox={viewBox} preserveAspectRatio="none" fill="none">
          {paths.map((d, index) => <React.Fragment key={d}>
            <path className="flow-wire" d={d} />
            <path className={`flow-beam flow-beam-${index}`} pathLength="100" d={d} />
            <g className="flow-message" style={{offsetPath: `path('${d}')`, "--packet-delay": `${index * .22}s`}}>
              <rect x="-11" y="-8" width="22" height="16" rx="5" />
              <path d="M-6-2H6M-6 2H2" />
            </g>
            <g className="flow-message flow-message-follow" style={{offsetPath: `path('${d}')`, "--packet-delay": `${index * .22 + .8}s`}}>
              <rect x="-11" y="-8" width="22" height="16" rx="5" />
              <path d="M-6-2H6M-6 2H2" />
            </g>
          </React.Fragment>)}
          <path className="flow-wire" d={outputPath} />
          <path className="flow-beam flow-beam-output" pathLength="100" d={outputPath} />
        </svg>
  );
}

export default function HeroFlow() {
  return (
    <figure className="hero-cycle" data-visual aria-label="Схема: согласованные источники, ИИ-анализ отзывов, сводка для команды">
      <div className="flow-scene" aria-hidden="true">
        <div className="flow-grid" />
        <div className="flow-sources">
          {sources.map(({label, icon}, index) => (
            <div className="flow-source-card" key={label} style={{"--source-index": index}}>
              <div className="flow-source-symbol">
                <svg viewBox="0 0 24 24"><path d={icon} /></svg>
              </div>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <FlowWires layout="vertical" viewBox="0 0 560 460" paths={paths} outputPath="M280 258V328" />
        <FlowWires layout="wide" viewBox="0 0 1000 280" paths={widePaths} outputPath="M640 139H690" />

        <div className="flow-core-wrap">
          <div className="flow-core">
            <img className="flow-brand-mark" src="assets/irisbrand-mark.svg" width="44" height="44" alt="" />
            <div><strong>IRISBRAND AI</strong></div>
            <div className="flow-processing"><i /><i /><i /></div>
            <div className="flow-scan" />
          </div>
        </div>

        <div className="flow-topics">
          <span className="flow-topic flow-topic-positive"><i />Похвала</span>
          <span className="flow-topic flow-topic-negative"><i />Жалобы</span>
          <span className="flow-topic flow-topic-neutral"><i />Ожидания</span>
        </div>

        <div className="flow-report-stack">
          <div className="flow-report-sheet flow-report-back" />
          <div className="flow-report-sheet flow-report-middle" />
          <div className="flow-report">
            <div className="flow-report-heading"><span className="flow-document-icon"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6" /></svg></span><strong>Сводка для команды</strong><span className="flow-ready"><svg viewBox="0 0 16 16"><path d="m4 8 3 3 5-6" /></svg></span></div>
            <div className="flow-report-row"><span className="flow-row-mark" /><span>Повторяющиеся темы</span><i className="flow-row-line" /></div>
            <div className="flow-report-row"><span className="flow-row-mark" /><span>Вопросы для проверки</span><i className="flow-row-line" /></div>
          </div>
        </div>
      </div>
      <figcaption className="flow-timeline" aria-hidden="true">
        <span><i />Сбор отзывов</span><span><i />ИИ-анализ</span><span><i />Сводка</span>
      </figcaption>
    </figure>
  );
}
