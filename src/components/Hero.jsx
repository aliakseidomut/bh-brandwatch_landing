import React from "react";
import HeroFlow from "./HeroFlow.jsx";
import { useRotatingIndex } from "../hooks.js";
const slogans = [['Узнайте,', 'что о вас говорят клиенты.'], ['Защищайте', 'репутацию бренда.'], ['Измеряйте', 'узнаваемость бренда.'], ['Анализируйте', 'конкурентов.']];
export default function Hero() {
  const active = useRotatingIndex(4, 4200);
  return (
    <div className="hero-band">
      <section className="hero container ambient-host" id="hero">
        <div className="ambient-layer ambient-hero" aria-hidden="true">
          <i className="ambient-field field-one"></i>
          <i className="ambient-field field-two"></i>
          <i className="ambient-field field-three"></i>
        </div>
        <div className="hero-copy">
          <div className="hero-product-lockup">
            <img
              src="assets/irisbrand-mark.svg"
              width="40"
              height="40"
              alt=""
            />
            <h1>IRISBRAND <span className="brand-ai">AI</span></h1>
          </div>
          <p className="hero-product-summary">Платформа для мониторинга и анализа отзывов о бренде в открытых источниках.</p>
          <p className="rotating-headline" aria-live="off"><span className="hero-slogan is-active" key={active}>{slogans[active][0]}<br/><span>{slogans[active][1]}</span></span></p>
          <div className="slogan-progress" aria-hidden="true">
            <i className={active === 0 ? "is-active" : ""}></i>
            <i className={active === 1 ? "is-active" : ""}></i>
            <i className={active === 2 ? "is-active" : ""}></i>
            <i className={active === 3 ? "is-active" : ""}></i>
          </div>
          <div className="hero-actions">
            <a className="button" href="#lead">
              {"Запросить демонстрацию"}
            </a>
          </div>
        </div>

        <HeroFlow />
      </section>
    </div>
  );
}
